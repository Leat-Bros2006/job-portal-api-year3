import { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router';
import {
    Briefcase,
    Users,
    PlusCircle,
    User,
    LogOut,
    ExternalLink,
    Menu,
    X,
} from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import { logoutUser } from '../services/authService';

function AdminLayout({ user, setUser }) {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch {
            // បន្តសម្អាត localStorage ទោះ Token ចាស់ផុតកំណត់ ឬ Server មិនឆ្លើយតបក៏ដោយ
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setUser(null);
            setSidebarOpen(false);
            navigate('/login', { replace: true });
        }
    };

    const navItemClass = ({ isActive }) =>
        `flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
            isActive
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        }`;

    return (
        <div className="min-h-screen flex bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
            {/* ផ្ទៃស្រអាប់ពេលបើក Sidebar លើទូរស័ព្ទ */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 bg-black/40 dark:bg-black/60 z-30 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed lg:static inset-y-0 left-0 z-40 w-64 shrink-0 bg-slate-900 dark:border-r dark:border-slate-800 text-white flex flex-col justify-between p-4 transform transition-transform lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div>
                    <div className="flex items-center justify-between px-2 pb-6 border-b border-slate-800">
                        <div className="flex items-center gap-2.5 font-bold text-lg">
                            <div className="bg-blue-600 p-1.5 rounded-lg">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <span>Admin Panel</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(false)}
                            className="lg:hidden text-slate-400 hover:text-white cursor-pointer"
                            aria-label="Close sidebar"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <nav className="mt-6 space-y-1.5">
                        <NavLink
                            to="/admin"
                            end
                            onClick={() => setSidebarOpen(false)}
                            className={navItemClass}
                        >
                            <Users className="w-4 h-4" />
                            អ្នកដាក់ពាក្យ
                        </NavLink>
                        <NavLink
                            to="/admin/post-job"
                            onClick={() => setSidebarOpen(false)}
                            className={navItemClass}
                        >
                            <PlusCircle className="w-4 h-4" />
                            បង្ហោះការងារថ្មី
                        </NavLink>
                        <NavLink
                            to="/admin/profile"
                            onClick={() => setSidebarOpen(false)}
                            className={navItemClass}
                        >
                            <User className="w-4 h-4" />
                            គណនីរបស់ខ្ញុំ
                        </NavLink>
                    </nav>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-slate-800">
                    <Link
                        to="/"
                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition"
                    >
                        <ExternalLink className="w-4 h-4" />
                        មើលវេបសាយដើម
                    </Link>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition cursor-pointer"
                    >
                        <LogOut className="w-4 h-4" />
                        ចាកចេញ
                    </button>
                </div>
            </aside>

            {/* ផ្នែកខាងស្តាំ៖ Topbar + Content */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20 transition-colors">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                            aria-label="Open sidebar"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                        <h1 className="font-semibold text-slate-800 dark:text-slate-100">
                            ផ្ទាំងគ្រប់គ្រងការងារ
                        </h1>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                        <ThemeToggle />

                        <div className="border-l border-slate-200 dark:border-slate-700 pl-3">
                            <Link
                                to="/admin/profile"
                                title="កែប្រែព័ត៌មានគណនី"
                                className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                            >
                                <span className="font-medium text-slate-800 dark:text-slate-100 hidden sm:inline">
                                    {user?.name}
                                </span>
                                <span className="text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 px-2.5 py-1 rounded-full capitalize">
                                    {user?.role}
                                </span>
                            </Link>
                        </div>
                    </div>
                </header>

                {/* ទំព័រកូន (AdminDashboard, JobForm, Profile) នឹងបង្ហាញនៅទីនេះ */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;