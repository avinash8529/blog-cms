import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import service from "../services/service"; // your API service
import { LoaderContext } from "../context/LoaderProvider";
import SmallSpinner from "../component/Loader";
import { toast } from "react-toastify";

export default function SingleBlog() {
    const { slug } = useParams();
    const { loading, showLoader, hideLoader } = useContext(LoaderContext);

    const [blog, setBlog] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");
    const [replyTo, setReplyTo] = useState(null); // track reply parent

    const user = JSON.parse(localStorage.getItem("user")); // logged in user

    // fetch blog
    useEffect(() => {
        const fetchBlog = async () => {
            showLoader();
            try {
                const result = await service.getBySlug(`/slug/${slug}`);
                setBlog(result);
            } catch (err) {
                console.error(err);
                toast.error("Failed to fetch blog");
            } finally {
                hideLoader();
            }
        };
        fetchBlog();
    }, [slug]);

    // fetch comments for the blog
    useEffect(() => {
        if (!blog) return;

        const fetchComments = async () => {
            showLoader();
            try {
                const result = await service.getAll(`/Comment/blog/${blog.id}`); // API should filter by blogId
                setComments(result);
            } catch (err) {
                console.error(err);
                toast.error("Failed to fetch comments");
            } finally {
                hideLoader();
            }
        };

        fetchComments();
    }, [blog]);

    const handleCommentSubmit = async () => {
        if (!newComment.trim()) return;

        const payload = {
            content: newComment,
            blogId: blog.id,
            parentCommentId: replyTo,
            authorId: user.userId,
            createdAt: new Date(),
        };

        showLoader();
        try {
            await service.create("/Comment/create", payload);
            toast.success("Comment posted!");
            setNewComment("");
            setReplyTo(null);
            // reload comments
            const result = await service.getAll(`/Comment/blog/${blog.id}`);
            setComments(result);
        } catch (err) {
            console.error(err);
            toast.error("Failed to post comment");
        } finally {
            hideLoader();
        }
    };

    const renderComments = (parentId = null, level = 0) => {
        return comments
            .filter(c => c.parentCommentId === parentId)
            .map(c => (
                <div
                    key={c.id}
                    className={`p-4 rounded-lg border my-2 ${level > 0 ? "ml-8" : ""} bg-gray-50 dark:bg-gray-800`}
                >
                    <p className="text-gray-700 dark:text-gray-200">{c.content}</p>
                    <p className="text-xs text-gray-400 mt-1">
                        By User {c.authorId} on {new Date(c.createdAt).toLocaleString()}
                    </p>
                    <button
                        className="text-blue-500 text-xs mt-1 hover:underline"
                        onClick={() => setReplyTo(c.id)}
                    >
                        Reply
                    </button>

                    {renderComments(c.id, level + 1)}
                </div>
            ));
    };

    if (loading || !blog) {
        return (
            <div className="flex justify-center mt-10">
                <SmallSpinner size={8} />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold">{blog.title}</h1>
            <p className="text-gray-500 mt-2">{new Date(blog.createdAt).toDateString()}</p>

            {blog.thumbnail && (
                <img
                    src={blog.thumbnail}
                    className="rounded-lg w-full my-6 h-80 object-cover"
                    alt={blog.title}
                />
            )}

            <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {/* Comments Section */}
            <div className="mt-12">
                <h2 className="text-2xl font-semibold mb-4">Comments</h2>

                {/* Comment Input */}
                <div className="flex flex-col mb-4">
                    {replyTo && (
                        <p className="text-sm text-gray-500 mb-1">
                            Replying to comment #{replyTo}{" "}
                            <button
                                className="text-red-500 ml-2"
                                onClick={() => setReplyTo(null)}
                            >
                                Cancel
                            </button>
                        </p>
                    )}
                    <textarea
                        className="border rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                        rows={3}
                        placeholder="Write your comment..."
                        value={newComment}
                        onChange={e => setNewComment(e.target.value)}
                    />
                    <button
                        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        onClick={handleCommentSubmit}
                    >
                        {loading ? <SmallSpinner size={5} /> : "Post Comment"}
                    </button>
                </div>

                {/* Comments List */}
                <div>{renderComments()}</div>
            </div>
        </div>
    );
}
