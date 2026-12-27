import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import { loginUser } from '../../services/authService';

function Login({ setUser }) {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await loginUser({
                ...form,
                email: form.email.trim(),
            });
            if (res.data.status === 'success') {
                const loggedInUser = res.data.user;
                if (res.data.token) {
                    localStorage.setItem('token', res.data.token);
                } else {
                    localStorage.removeItem('token');
                }
                localStorage.setItem('user', JSON.stringify(loggedInUser));
                setUser(loggedInUser);
                navigate(loggedInUser.role === 'seeker' ? '/' : '/admin', {
                    replace: true,
                });
            }
        } catch (err) {
            setError(
                err.response?.data?.message || 'មិនអាចចូលប្រើបានទេ សូមព្យាយាមម្តងទៀត!'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm transition-colors">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                ចូលប្រើប្រាស់
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                បញ្ចូល Email និង Password របស់អ្នក
            </p>

            {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-sm">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        អ៊ីមែល (Email)
                    </label>
                    <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        លេខសម្ងាត់ (Password)
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            placeholder="••••••••"
                            className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg pl-3.5 pr-11 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            title={showPassword ? 'លាក់លេខសម្ងាត់' : 'បង្ហាញលេខសម្ងាត់'}
                            aria-label={showPassword ? 'លាក់លេខសម្ងាត់' : 'បង្ហាញលេខសម្ងាត់'}
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition cursor-pointer"
                        >
                            {showPassword ? (
                                <EyeOff className="w-4 h-4" />
                            ) : (
                                <Eye className="w-4 h-4" />
                            )}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer"
                >
                    {loading ? 'កំពុងចូលប្រើ...' : 'ចូលប្រើ'}
                </button>
            </form>

            <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
                មិនទាន់មានគណនីទេ?{' '}
                <Link
                    to="/register"
                    className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                >
                    ចុះឈ្មោះទីនេះ
                </Link>
            </p>
        </div>
    );
}

export default Login;