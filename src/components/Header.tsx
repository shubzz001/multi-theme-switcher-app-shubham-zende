import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Palette } from 'lucide-react';

const Header = () => {
    const { theme, setTheme } = useTheme();

    return (
        <header
            className="w-full fixed top-0 left-0 z-50 shadow-md transition-colors duration-300"
            style={{
                backgroundColor: 'var(--header-bg)',
                color: 'var(--header-text)',
            }}
        >

            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                <div
                    className="flex-shrink-0 text-xl font-bold"
                    style={{ color: 'var(--header-text)' }}
                >
                    Multi-Theme App
                </div>

                <nav className="flex space-x-6">
                    <Link
                        to="/"
                        className="font-medium transition-colors duration-200"
                        style={{ color: 'var(--nav-text)' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--nav-hover)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--nav-text)')}
                    >
                        Home
                    </Link>

                    <Link
                        to="/about"
                        className="font-medium transition-colors duration-200"
                        style={{ color: 'var(--nav-text)' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--nav-hover)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--nav-text)')}         >
                        About
                    </Link>
                    <Link
                        to="/contact"
                        className="font-medium transition-colors duration-200"
                        style={{ color: 'var(--nav-text)' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--nav-hover)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--nav-text)')}     >
                        Contact
                    </Link>
                </nav>

                <div className="flex items-center space-x-2 p-2 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-lg">
                    <button
                        onClick={() => setTheme('light')}
                        className={`flex items-center justify-center p-2 rounded-full bg-white text-gray-800 hover:bg-gray-200 transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-gray-400 ${theme === 'light' ? 'ring-2 ring-indigo-500' : ''
                            }`}
                        aria-label="Switch to light theme"
                    >
                        <Sun size={20} />
                    </button>
                    <button
                        onClick={() => setTheme('dark')}
                        className={`flex items-center justify-center p-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-gray-500 ${theme === 'dark' ? 'ring-2 ring-indigo-500' : ''
                            }`}
                        aria-label="Switch to dark theme"
                    >
                        <Moon size={20} />
                    </button>
                    <button
                        onClick={() => setTheme('indigo')}
                        className={`flex items-center justify-center p-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-400 ${theme === 'indigo' ? 'ring-2 ring-indigo-500' : ''
                            }`}
                        aria-label="Switch to indigo theme"
                    >
                        <Palette size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
