import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import {
    Briefcase,
    LayoutDashboard,
    LogOut,
    User,
    PlusCircle,
    Menu,
    X,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { logoutUser } from '../services/authService';

function Navbar({ user, setUser }) {
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch {
            // បន្តសម្អាត localStorage ទោះ Token ចាស់ផុតកំណត់ ឬ Server មិនឆ្លើយតបក៏ដោយ
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setUser(null);
            setMobileOpen(false);
            navigate('/login', { replace: true });
        }
    };

    const navLinkClass = ({ isActive }) =>
        `text-sm font-medium transition px-3 py-2 rounded-lg ${isActive
            ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/60'
            : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-blue-400 dark:hover:bg-slate-800'
        }`;

    const isManager = user?.role === 'employer' || user?.role === 'admin';

    return (
        <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                {/* ១. Logo ខាងឆ្វេង */}
                <Link
                    to="/"
                    className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xl shrink-0"
                >
                    <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                        <Briefcase className="w-5 h-5" />
                    </div>
                    <span>JobPortal</span>
                </Link>

                {/* ២. Menu កណ្តាល (Desktop) */}
                <div className="hidden md:flex items-center gap-1">
                    <NavLink to="/" end className={navLinkClass}>
                        ស្វែងរកការងារ
                    </NavLink>
                    <NavLink to="/companies" className={navLinkClass}>
                        ក្រុមហ៊ុន
                    </NavLink>
                    <NavLink to="/about" className={navLinkClass}>
                        អំពីយើង
                    </NavLink>
                    <NavLink to="/contact" className={navLinkClass}>
                        ទំនាក់ទំនង
                    </NavLink>
                </div>

                {/* ៣. ប៊ូតុងសកម្មភាព + ThemeToggle (Desktop) */}
                <div className="hidden md:flex items-center gap-3">
                    <ThemeToggle />

                    {user ? (
                        <>
                            <Link
                                to={isManager ? '/admin' : '/my-applications'}
                                className="flex items-center gap-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60 px-3 py-1.5 rounded-lg text-sm font-medium transition"
                            >
                                <LayoutDashboard className="w-4 h-4" />
                                <span>{isManager ? 'គ្រប់គ្រងការងារ' : 'ប្រវត្តិដាក់ពាក្យ'}</span>
                            </Link>

                            {/* ចុចលើឈ្មោះគណនី ដើម្បីចូលទំព័រ Profile */}
                            <div className="border-l border-slate-200 dark:border-slate-700 pl-3">
                                <NavLink
                                    to="/profile"
                                    title="គណនីរបស់ខ្ញុំ"
                                    className={({ isActive }) =>
                                        `flex items-center gap-1.5 text-sm px-2.5 py-1.5 rounded-lg transition ${isActive
                                            ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400'
                                            : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-blue-400 dark:hover:bg-slate-800'
                                        }`
                                    }
                                >
                                    <User className="w-4 h-4 shrink-0" />
                                    <span className="font-medium max-w-[120px] truncate">{user.name}</span>
                                </NavLink>
                            </div>

                            <button
                                type="button"
                                onClick={handleLogout}
                                title="ចាកចេញ"
                                className="text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition cursor-pointer"
                            >
                                <LogOut className="w-4 h-4" />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 font-medium text-sm px-2.5 py-2 transition"
                            >
                                ចូលប្រើ
                            </Link>
                            <Link
                                to="/register"
                                className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2 rounded-lg transition"
                            >
                                ចុះឈ្មោះ
                            </Link>
                            <span className="h-5 w-px bg-slate-200 dark:bg-slate-700" />
                            <Link
                                to="/login"
                                className="flex items-center gap-1.5 border border-blue-600 text-blue-600 hover:bg-blue-50 dark:border-blue-500 dark:text-blue-400 dark:hover:bg-blue-950/50 font-medium text-sm px-3 py-1.5 rounded-lg transition"
                            >
                                <PlusCircle className="w-4 h-4" />
                                <span>បង្ហោះការងារ</span>
                            </Link>
                        </>
                    )}
                </div>

                {/* ThemeToggle + ប៊ូតុង Hamburger (Mobile) */}
                <div className="flex items-center gap-1 md:hidden">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                        aria-label="Toggle Menu"
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileOpen && (
                <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-1">
                    <NavLink
                        to="/"
                        end
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) => `block ${navLinkClass({ isActive })}`}
                    >
                        ស្វែងរកការងារ
                    </NavLink>
                    <NavLink
                        to="/companies"
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) => `block ${navLinkClass({ isActive })}`}
                    >
                        ក្រុមហ៊ុន
                    </NavLink>
                    <NavLink
                        to="/about"
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) => `block ${navLinkClass({ isActive })}`}
                    >
                        អំពីយើង
                    </NavLink>
                    <NavLink
                        to="/contact"
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) => `block ${navLinkClass({ isActive })}`}
                    >
                        ទំនាក់ទំនង
                    </NavLink>

                    <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                        {user ? (
                            <>
                                <Link
                                    to={isManager ? '/admin' : '/my-applications'}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 text-sm font-medium"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    {isManager ? 'គ្រប់គ្រងការងារ' : 'ប្រវត្តិដាក់ពាក្យ'}
                                </Link>
                                <NavLink
                                    to="/profile"
                                    onClick={() => setMobileOpen(false)}
                                    className={({ isActive }) =>
                                        `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${isActive
                                            ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400'
                                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                                        }`
                                    }
                                >
                                    <User className="w-4 h-4" />
                                    គណនីរបស់ខ្ញុំ ({user.name})
                                </NavLink>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 text-sm font-medium cursor-pointer"
                                >
                                    <LogOut className="w-4 h-4" />
                                    ចាកចេញ
                                </button>
                            </>
                        ) : (
                            <div className="grid grid-cols-2 gap-2">
                                <Link
                                    to="/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="text-center border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 py-2 rounded-lg text-sm font-medium"
                                >
                                    ចូលប្រើ
                                </Link>
                                <Link
                                    to="/register"
                                    onClick={() => setMobileOpen(false)}
                                    className="text-center bg-blue-600 text-white py-2 rounded-lg text-sm font-medium"
                                >
                                    ចុះឈ្មោះ
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;