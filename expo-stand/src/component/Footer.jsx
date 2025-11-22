import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="w-full bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-300 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Column 1 */}
                <div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        Avinash<span className="text-blue-600">CMS</span>
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400">
                        A simple blog and pages CMS built by Avinash.
                    </p>
                </div>

                {/* Column 2 */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Quick Links
                    </h3>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/" className="hover:text-blue-500 dark:hover:text-blue-400">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/blog/bloglist" className="hover:text-blue-500 dark:hover:text-blue-400">
                                Blogs
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="hover:text-blue-500 dark:hover:text-blue-400">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact" className="hover:text-blue-500 dark:hover:text-blue-400">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Column 3 */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Contact
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">Email: Avinash@gmail.com</p>
                    <p className="text-gray-500 dark:text-gray-400">Phone: +91 8529XXXXX</p>
                </div>

            </div>

            <div className="text-center py-4 bg-gray-100 text-gray-600 dark:bg-gray-900 dark:text-gray-400 transition-colors duration-300">
                &copy; {new Date().getFullYear()} Avinash. All Rights Reserved.
            </div>
        </footer>
    );
}
