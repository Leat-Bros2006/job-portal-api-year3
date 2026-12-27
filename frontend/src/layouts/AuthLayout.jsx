import { Outlet, Link } from 'react-router';
import { Briefcase, ArrowLeft } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

function AuthLayout() {
    return (
        <div className="min-h-screen grid md:grid-cols-2 bg-slate-50 dark:bg-slate-950 transition-colors">
            {/* ចំហៀងឆ្វេង៖ Branding Banner */}
            <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-blue-600 to-indigo-800 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 text-white p-12">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl w-fit">
                    <div className="bg-white/20 p-1.5 rounded-lg">
                        <Briefcase className="w-5 h-5" />
                    </div>
                    <span>JobPortal</span>
                </Link>

                <div className="max-w-md">
                    <h2 className="text-3xl font-bold mb-4">
                        ចាប់ផ្តើមដំណើរការងាររបស់អ្នក
                    </h2>
                    <p className="text-blue-100 dark:text-blue-200/90 leading-relaxed">
                        ភ្ជាប់ទំនាក់ទំនងរវាងអ្នកស្វែងរកការងារ និងក្រុមហ៊ុនឈានមុខនៅកន្លែងតែមួយ។
                    </p>
                </div>

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm text-blue-100 hover:text-white w-fit transition"
                >
                    <ArrowLeft className="w-4 h-4" />
                    ត្រឡប់ទៅទំព័រដើម
                </Link>
            </div>

            {/* ចំហៀងស្តាំ៖ Form (Login / Register) */}
            <div className="relative flex flex-col items-center justify-center p-6 sm:p-12">
                <ThemeToggle className="absolute top-4 right-4" />

                <Link
                    to="/"
                    className="md:hidden flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xl mb-6"
                >
                    <Briefcase className="w-6 h-6" />
                    <span>JobPortal</span>
                </Link>

                <Outlet />
            </div>
        </div>
    );
}

export default AuthLayout;