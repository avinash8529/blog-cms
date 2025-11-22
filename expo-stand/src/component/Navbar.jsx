import { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from '../context/ThemeContext';
// import { Sun, Moon } from "lucide-react"; // optional icons

const Navbar = () => {

    const { theme, changeTheme } = useContext(ThemeContext);

    return (
        <nav className="w-full bg-white dark:bg-gray-900 shadow-sm shadow-amber-50 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

                {/* Logo */}
                <Link className="text-2xl font-bold dark:text-white" to="/">
                    Avinash<span className="text-blue-600">CMS</span>
                </Link>

                {/* Links */}
                <div className="flex items-center space-x-6">
                    <Link className="text-gray-800 dark:text-gray-300 hover:text-blue-600" to="/">
                        Home
                    </Link>
                    <Link className="text-gray-800 dark:text-gray-300 hover:text-blue-600" to="/blog/publishedblog">
                        Blog
                    </Link>
                    <Link className="text-gray-800 dark:text-gray-300 hover:text-blue-600" to="/about">
                        About
                    </Link>
                    <Link className="text-gray-800 dark:text-gray-300 hover:text-blue-600" to="/contact">
                        Contact
                    </Link>

                    {/* Theme Toggle */}
                    <button
                        onClick={changeTheme}
                        className="p-2 rounded-md bg-gray-100 dark:bg-gray-700"
                    >
                        {theme === "light" ? "☀️" : "🌙"}
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar
