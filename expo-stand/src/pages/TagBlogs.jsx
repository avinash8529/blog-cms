import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

export default function TagBlogs() {
    const { tagSlug } = useParams();

    // Sample data
    const blogs = [
        {
            id: 1,
            title: "Mastering React Hooks",
            slug: "mastering-react-hooks",
            tags: ["react", "hooks"],
            excerpt: "Complete guide to useState, useEffect, and more...",
            image: "https://picsum.photos/400/250?random=3"
        },
        {
            id: 2,
            title: "Node Performance Optimization",
            slug: "node-performance",
            tags: ["node", "performance"],
            excerpt: "Improve Node.js app speed and memory usage...",
            image: "https://picsum.photos/400/250?random=4"
        }
    ];

    // Filter by tag
    const filtered = blogs.filter(b => b.tags.includes(tagSlug));

    return (
        <div className="max-w-6xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-6 capitalize">
                Tag: {tagSlug}
            </h1>

            {filtered.length === 0 ? (
                <p className="text-gray-500">No blogs found for this tag.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {filtered.map(blog => (
                        <div key={blog.id}
                            className="bg-white dark:bg-gray-900 shadow rounded-lg overflow-hidden"
                        >
                            <img src={blog.image} className="w-full h-48 object-cover" />

                            <div className="p-4">
                                <h2 className="text-xl font-semibold dark:text-white">{blog.title}</h2>
                                <p className="text-gray-600 dark:text-gray-400 mt-2">{blog.excerpt}</p>

                                <Link
                                    className="text-blue-500 dark:text-blue-400 mt-3 inline-block"
                                    to={`/blog/${blog.slug}`}
                                >
                                    Read More →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
