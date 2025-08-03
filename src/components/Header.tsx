import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Palette, ChevronDown } from 'lucide-react';
import logo from '../assets/logo.png';


const Header = () => {
    const { theme, setTheme } = useTheme();
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const themes = [
        { name: 'Light', value: 'light', icon: <Sun size={16} className="mr-2" /> },
        { name: 'Dark', value: 'dark', icon: <Moon size={16} className="mr-2" /> },
        { name: 'Indigo', value: 'indigo', icon: <Palette size={16} className="mr-2" /> },
    ];

    return (
        <header
            className="w-full fixed top-0 left-0 z-50 shadow-md transition-colors duration-300"
            style={{
                backgroundColor: 'var(--header-bg)',
                color: 'var(--header-text)',
            }}
        >
            <div className="max-w-7xl mx-auto px-3 py-2 flex items-center justify-between">
                <div className="text-xl font-bold flex items-center gap-2" style={{ color: 'var(--header-text)' }}>
                    <img src={logo} alt="Logo" className="h-10 w-10" />
                </div>

                <nav className="flex space-x-6">
                    {['Home', 'About', 'Contact'].map((page) => (
                        <Link
                            key={page}
                            to={`/${page === 'Home' ? '' : page.toLowerCase()}`}
                            className="font-medium transition-colors duration-200"
                            style={{ color: 'var(--nav-text)' }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--nav-hover)')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--nav-text)')}
                        >
                            {page}
                        </Link>
                    ))}
                </nav>

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setOpen(!open)}
                        className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 text-sm text-gray-900 dark:text-white rounded-lg px-3 py-2 shadow-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                        {themes.find((t) => t.value === theme)?.icon}
                        {themes.find((t) => t.value === theme)?.name}
                        <ChevronDown size={16} />
                    </button>

                    {open && (
                        <div
                            className={`absolute right-0 mt-2 w-40 bg-gray-700 text-white border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-50`}
                        >
                            {themes.map((t) => (
                                <button
                                    key={t.value}
                                    onClick={() => {
                                        setTheme(t.value as 'light' | 'dark' | 'indigo');
                                        setOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-2 flex items-center hover:bg-gray-600 ${theme === t.value ? 'font-semibold' : ''
                                        }`}
                                >
                                    {t.icon}
                                    {t.name}
                                </button>
                            ))}
                        </div>
                    )}

                </div>
            </div>
        </header>
    );
};

export default Header;
