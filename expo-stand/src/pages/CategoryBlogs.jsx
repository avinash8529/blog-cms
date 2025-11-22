import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

export default function CategoryBlogs() {
    const { categorySlug } = useParams();

    // Sample Data (will replace with API later)
    const blogs = [
        {
            id: 1,
            title: "Best React Tips for 2025",
            slug: "best-react-tips-2025",
            category: "react",
            excerpt: "Learn modern React tricks and advanced concepts...",
            image: "https://picsum.photos/400/250?random=1"
        },
        {
            id: 2,
            title: "Understanding ASP.NET Core Middleware",
            slug: "aspnet-core-middleware",
            category: "aspnet",
            excerpt: "A deep dive into the ASP.NET Core middleware pipeline...",
            image: "https://picsum.photos/400/250?random=2"
        }
    ];

    // Filter Blogs
    const filtered = blogs.filter(b => b.category === categorySlug);

    return (
        <div className="max-w-6xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-6 capitalize">
                Category: {categorySlug}
            </h1>

            {filtered.length === 0 ? (
                <p className="text-gray-500">No blogs found in this category.</p>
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
