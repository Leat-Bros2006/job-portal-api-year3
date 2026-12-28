import { useEffect, useState } from 'react';
import {
    User,
    Mail,
    Shield,
    Lock,
    KeyRound,
    Save,
    Eye,
    EyeOff,
    CheckCircle2,
    AlertCircle,
} from 'lucide-react';
import { updateProfile, changePassword } from '../services/authService';

const ROLE_LABELS = {
    seeker: 'អ្នកស្វែងរកការងារ',
    employer: 'ក្រុមហ៊ុន / អ្នកជ្រើសរើស',
    admin: 'អ្នកគ្រប់គ្រងប្រព័ន្ធ (Admin)',
};

function Profile({ user, setUser }) {
    // Form 1: Profile info
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [profileLoading, setProfileLoading] = useState(false);
    const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });

    // Form 2: Change password
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPasswords, setShowPasswords] = useState(false);
    const [passLoading, setPassLoading] = useState(false);
    const [passMsg, setPassMsg] = useState({ type: '', text: '' });

    useEffect(() => {
        if (user) {
            setName(user.name || '');
            setEmail(user.email || '');
        }
    }, [user]);

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setProfileMsg({ type: '', text: '' });
        setProfileLoading(true);

        try {
            const res = await updateProfile({ name, email });
            if (res.data.status === 'success') {
                const updatedUser = res.data.user;
                localStorage.setItem('user', JSON.stringify(updatedUser));
                setUser(updatedUser);
                setProfileMsg({ type: 'success', text: res.data.message });
            }
        } catch (err) {
            setProfileMsg({
                type: 'error',
                text: err.response?.data?.message || 'មិនអាចកែប្រែព័ត៌មានបានទេ!',
            });
        } finally {
            setProfileLoading(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setPassMsg({ type: '', text: '' });

        if (newPassword.length < 6) {
            setPassMsg({
                type: 'error',
                text: 'លេខសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៦ តួអក្សរ!',
            });
            return;
        }

        if (newPassword !== confirmPassword) {
            setPassMsg({
                type: 'error',
                text: 'ការបញ្ជាក់លេខសម្ងាត់ថ្មីមិនត្រូវគ្នាទេ!',
            });
            return;
        }

        setPassLoading(true);
        try {
            const res = await changePassword({
                current_password: currentPassword,
                new_password: newPassword,
                confirm_password: confirmPassword,
            });

            if (res.data.status === 'success') {
                setPassMsg({ type: 'success', text: res.data.message });
                setCurrentPassword('');
                setNewPassword('');
                setConfirmPassword('');
            }
        } catch (err) {
            setPassMsg({
                type: 'error',
                text: err.response?.data?.message || 'មិនអាចប្តូរលេខសម្ងាត់បានទេ!',
            });
        } finally {
            setPassLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Header Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 mb-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shrink-0">
                    {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                        {user?.name}
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
                    <span className="inline-flex items-center gap-1.5 mt-2 text-xs font-medium bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full">
                        <Shield className="w-3.5 h-3.5" />
                        {ROLE_LABELS[user?.role] || user?.role}
                    </span>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* 1. Update Profile Form */}
                <form
                    onSubmit={handleProfileSubmit}
                    className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4"
                >
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                        <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        <h2 className="font-bold text-lg text-slate-900 dark:text-slate-100">
                            ព័ត៌មានគណនី
                        </h2>
                    </div>

                    {profileMsg.text && (
                        <div
                            className={`flex items-center gap-2 text-sm px-3.5 py-2.5 rounded-xl border ${profileMsg.type === 'success'
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300'
                                    : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300'
                                }`}
                        >
                            {profileMsg.type === 'success' ? (
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                            ) : (
                                <AlertCircle className="w-4 h-4 shrink-0" />
                            )}
                            <span>{profileMsg.text}</span>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                            ឈ្មោះ / ឈ្មោះក្រុមហ៊ុន
                        </label>
                        <div className="relative">
                            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                            អ៊ីមែល
                        </label>
                        <div className="relative">
                            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={profileLoading}
                        className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm py-2.5 px-4 rounded-xl transition cursor-pointer"
                    >
                        <Save className="w-4 h-4" />
                        <span>{profileLoading ? 'កំពុងរក្សាទុក...' : 'រក្សាទុកការផ្លាស់ប្តូរ'}</span>
                    </button>
                </form>

                {/* 2. Change Password Form */}
                <form
                    onSubmit={handlePasswordSubmit}
                    className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4"
                >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                            <KeyRound className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            <h2 className="font-bold text-lg text-slate-900 dark:text-slate-100">
                                ប្តូរលេខសម្ងាត់
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowPasswords((prev) => !prev)}
                            className="text-xs text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 inline-flex items-center gap-1 cursor-pointer"
                        >
                            {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            <span>{showPasswords ? 'លាក់' : 'បង្ហាញ'}</span>
                        </button>
                    </div>

                    {passMsg.text && (
                        <div
                            className={`flex items-center gap-2 text-sm px-3.5 py-2.5 rounded-xl border ${passMsg.type === 'success'
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300'
                                    : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300'
                                }`}
                        >
                            {passMsg.type === 'success' ? (
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                            ) : (
                                <AlertCircle className="w-4 h-4 shrink-0" />
                            )}
                            <span>{passMsg.text}</span>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                            លេខសម្ងាត់បច្ចុប្បន្ន
                        </label>
                        <div className="relative">
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type={showPasswords ? 'text' : 'password'}
                                required
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                            លេខសម្ងាត់ថ្មី (យ៉ាងតិច ៦ តួ)
                        </label>
                        <div className="relative">
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type={showPasswords ? 'text' : 'password'}
                                required
                                minLength={6}
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                            បញ្ជាក់លេខសម្ងាត់ថ្មីម្តងទៀត
                        </label>
                        <div className="relative">
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type={showPasswords ? 'text' : 'password'}
                                required
                                minLength={6}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={passLoading}
                        className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm py-2.5 px-4 rounded-xl transition cursor-pointer"
                    >
                        <KeyRound className="w-4 h-4" />
                        <span>{passLoading ? 'កំពុងប្តូរ...' : 'ប្តូរលេខសម្ងាត់'}</span>
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Profile;