import { useState } from 'react';
import { Link } from 'react-router';
import { Briefcase, Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

function Footer({ user }) {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const isManager = user?.role === 'employer' || user?.role === 'admin';
    const postJobLink = isManager ? '/admin/post-job' : '/login';
    const dashboardLink = isManager ? '/admin' : user ? '/my-applications' : '/login';

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail('');
    };

    return (
        <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* ជួរខាងលើ៖ ទទួលដំណឹងការងារថ្មីៗ (Newsletter UI) */}
                <div className="py-8 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                    <div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                            ទទួលដំណឹងការងារថ្មីៗមុនគេ
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            បញ្ចូលអ៊ីមែលរបស់អ្នក ដើម្បីទទួលបានឱកាសការងារថ្មីៗប្រចាំសប្តាហ៍។
                        </p>
                    </div>

                    {subscribed ? (
                        <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 px-4 py-2.5 rounded-xl w-fit">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>សូមអរគុណ! អ៊ីមែលរបស់អ្នកត្រូវបានកត់ត្រា (គំរូ UI)។</span>
                        </div>
                    ) : (
                        <form
                            onSubmit={handleSubscribe}
                            className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto lg:min-w-[380px]"
                        >
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@example.com"
                                className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer shrink-0"
                            >
                                <Send className="w-4 h-4" />
                                <span>ជាវដំណឹង</span>
                            </button>
                        </form>
                    )}
                </div>

                {/* ជួរកណ្តាល៖ ៤ Columns */}
                <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
                    {/* Column 1: Logo & Social */}
                    <div className="lg:col-span-4">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xl"
                        >
                            <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <span>JobPortal</span>
                        </Link>

                        <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400 max-w-sm">
                            វេទិកាស្វែងរកការងារដែលភ្ជាប់អ្នកស្វែងរកការងារមានសមត្ថភាព
                            ជាមួយក្រុមហ៊ុនឈានមុខនៅក្នុងប្រទេសកម្ពុជា។
                        </p>

                        {/* Social Links (ប្តូរ href ទៅ Link ពិតរបស់អ្នក) */}
                        <div className="flex items-center gap-2.5 mt-5">
                            <a
                                href="#"
                                aria-label="Facebook"
                                className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white flex items-center justify-center transition"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                aria-label="Telegram"
                                className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-500 dark:hover:text-white flex items-center justify-center transition"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .37z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                aria-label="LinkedIn"
                                className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-700 hover:text-white dark:hover:bg-blue-700 dark:hover:text-white flex items-center justify-center transition"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Column 2: សម្រាប់អ្នករកការងារ */}
                    <div className="lg:col-span-2">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4">
                            អ្នកស្វែងរកការងារ
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                                    ស្វែងរកការងារ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/companies"
                                    className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                                >
                                    ក្រុមហ៊ុន
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to={dashboardLink}
                                    className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                                >
                                    ប្រវត្តិដាក់ពាក្យ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/register"
                                    className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                                >
                                    ចុះឈ្មោះគណនី
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: ក្រុមហ៊ុន & ព័ត៌មាន */}
                    <div className="lg:col-span-3">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4">
                            ក្រុមហ៊ុន & ព័ត៌មាន
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link
                                    to={postJobLink}
                                    className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                                >
                                    បង្ហោះប្រកាសការងារ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/admin"
                                    className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                                >
                                    ផ្ទាំងគ្រប់គ្រងបេក្ខជន
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/about"
                                    className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                                >
                                    អំពីយើង
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/contact"
                                    className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                                >
                                    ទំនាក់ទំនង
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: ព័ត៌មានទំនាក់ទំនង (ទិន្នន័យគំរូ — អាចកែតាមការពិត) */}
                    <div className="lg:col-span-3">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4">
                            ទំនាក់ទំនងមកយើង
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                                <span>រាជធានីភ្នំពេញ, ប្រទេសកម្ពុជា</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                                <a
                                    href="mailto:support@jobportal.example"
                                    className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                                >
                                    support@jobportal.example
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                                <a
                                    href="tel:+85512345678"
                                    className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                                >
                                    +855 12 345 678
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* ជួរខាងក្រោមបំផុត៖ Copyright & Legal */}
                <div className="py-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    <p>© {new Date().getFullYear()} JobPortal. រក្សាសិទ្ធិគ្រប់យ៉ាង។</p>
                    <div className="flex items-center gap-5">
                        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                            គោលការណ៍ឯកជនភាព
                        </a>
                        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                            លក្ខខណ្ឌប្រើប្រាស់
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;