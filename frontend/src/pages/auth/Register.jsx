import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
    User,
    Building2,
    Eye,
    EyeOff,
    CheckCircle2,
    XCircle,
} from 'lucide-react';
import { registerUser } from '../../services/authService';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getPasswordStrength(password) {
    if (!password) return { level: 0, label: '', color: '', textColor: '' };

    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 8) score += 1;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 1) {
        return {
            level: 1,
            label: 'ខ្សោយ',
            color: 'bg-red-500',
            textColor: 'text-red-600 dark:text-red-400',
        };
    }
    if (score <= 3) {
        return {
            level: 2,
            label: 'មធ្យម',
            color: 'bg-amber-500',
            textColor: 'text-amber-600 dark:text-amber-400',
        };
    }
    return {
        level: 3,
        label: 'រឹងមាំ',
        color: 'bg-emerald-500',
        textColor: 'text-emerald-600 dark:text-emerald-400',
    };
}

function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'seeker',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [fieldErrors, setFieldErrors] = useState({});
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const strength = getPasswordStrength(form.password);
    const passwordsMatch =
        form.confirmPassword.length > 0 && form.password === form.confirmPassword;

    const updateField = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (fieldErrors[field]) {
            setFieldErrors((prev) => ({ ...prev, [field]: '' }));
        }
        if (field === 'password' && fieldErrors.confirmPassword) {
            setFieldErrors((prev) => ({ ...prev, confirmPassword: '' }));
        }
    };

    const validate = () => {
        const errs = {};
        if (form.name.trim().length < 2) {
            errs.name = 'សូមបញ្ចូលឈ្មោះយ៉ាងតិច 2 តួអក្សរ!';
        }
        if (!EMAIL_REGEX.test(form.email.trim())) {
            errs.email = 'ទម្រង់អ៊ីមែលមិនត្រឹមត្រូវទេ!';
        }
        if (form.password.length < 6) {
            errs.password = 'លេខសម្ងាត់ត្រូវមានយ៉ាងតិច 6 តួអក្សរ!';
        }
        if (!form.confirmPassword) {
            errs.confirmPassword = 'សូមបញ្ជាក់លេខសម្ងាត់ម្តងទៀត!';
        } else if (form.password !== form.confirmPassword) {
            errs.confirmPassword = 'លេខសម្ងាត់ទាំងពីរមិនដូចគ្នាទេ!';
        }
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setFieldErrors(errs);
            return;
        }

        setFieldErrors({});
        setLoading(true);
        try {
            const payload = {
                name: form.name.trim(),
                email: form.email.trim(),
                password: form.password,
                confirm_password: form.confirmPassword,
                role: form.role,
            };
            const res = await registerUser(payload);
            if (res.data.status === 'success') {
                setSuccess('ចុះឈ្មោះជោគជ័យ! កំពុងបញ្ជូនទៅទំព័រចូលប្រើ...');
                setTimeout(() => navigate('/login'), 1200);
            }
        } catch (err) {
            const serverErrors = err.response?.data?.errors;
            if (serverErrors && typeof serverErrors === 'object') {
                setFieldErrors(serverErrors);
            }
            setError(err.response?.data?.message || 'ការចុះឈ្មោះបរាជ័យ!');
        } finally {
            setLoading(false);
        }
    };

    const inputBorderClass = (hasError) =>
        hasError
            ? 'border-red-500 dark:border-red-500 focus:ring-red-500'
            : 'border-slate-300 dark:border-slate-700 focus:ring-blue-500';

    return (
        <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm transition-colors">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                បង្កើតគណនីថ្មី
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                ជ្រើសរើសតួនាទី និងបំពេញព័ត៌មានខាងក្រោម
            </p>

            {/* Role Toggle */}
            <div className="grid grid-cols-2 gap-3 mb-5">
                <button
                    type="button"
                    onClick={() => updateField('role', 'seeker')}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-medium transition cursor-pointer ${form.role === 'seeker'
                            ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
                        }`}
                >
                    <User className="w-4 h-4" />
                    អ្នករកការងារ
                </button>
                <button
                    type="button"
                    onClick={() => updateField('role', 'employer')}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-medium transition cursor-pointer ${form.role === 'employer'
                            ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
                        }`}
                >
                    <Building2 className="w-4 h-4" />
                    ក្រុមហ៊ុន
                </button>
            </div>

            {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-sm">
                    {error}
                </div>
            )}
            {success && (
                <div className="mb-4 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400 text-sm">
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Name */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        {form.role === 'employer' ? 'ឈ្មោះក្រុមហ៊ុន' : 'ឈ្មោះពេញ'}
                    </label>
                    <input
                        type="text"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder={
                            form.role === 'employer' ? 'ឧ. ABC Tech Co., Ltd.' : 'ឧ. Sok Dara'
                        }
                        className={`w-full bg-white dark:bg-slate-800 border rounded-lg px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 ${inputBorderClass(
                            fieldErrors.name
                        )}`}
                    />
                    {fieldErrors.name && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {fieldErrors.name}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        អ៊ីមែល (Email)
                    </label>
                    <input
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@example.com"
                        className={`w-full bg-white dark:bg-slate-800 border rounded-lg px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 ${inputBorderClass(
                            fieldErrors.email
                        )}`}
                    />
                    {fieldErrors.email && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {fieldErrors.email}
                        </p>
                    )}
                </div>

                {/* Password */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        លេខសម្ងាត់ (Password)
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={form.password}
                            onChange={(e) => updateField('password', e.target.value)}
                            placeholder="យ៉ាងតិច 6 តួអក្សរ"
                            className={`w-full bg-white dark:bg-slate-800 border rounded-lg pl-3.5 pr-11 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 ${inputBorderClass(
                                fieldErrors.password
                            )}`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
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

                    {/* Password Strength Meter */}
                    {form.password && (
                        <div className="mt-2">
                            <div className="grid grid-cols-3 gap-1.5">
                                {[1, 2, 3].map((step) => (
                                    <div
                                        key={step}
                                        className={`h-1 rounded-full transition-colors ${step <= strength.level
                                                ? strength.color
                                                : 'bg-slate-200 dark:bg-slate-700'
                                            }`}
                                    />
                                ))}
                            </div>
                            <p className={`mt-1 text-xs ${strength.textColor}`}>
                                កម្រិតសុវត្ថិភាព៖ {strength.label}
                            </p>
                        </div>
                    )}

                    {fieldErrors.password && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {fieldErrors.password}
                        </p>
                    )}
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        បញ្ជាក់លេខសម្ងាត់ (Confirm Password)
                    </label>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={form.confirmPassword}
                            onChange={(e) => updateField('confirmPassword', e.target.value)}
                            placeholder="វាយលេខសម្ងាត់ម្តងទៀត"
                            className={`w-full bg-white dark:bg-slate-800 border rounded-lg pl-3.5 pr-11 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 ${inputBorderClass(
                                fieldErrors.confirmPassword
                            )}`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                            aria-label={
                                showConfirmPassword ? 'លាក់លេខសម្ងាត់បញ្ជាក់' : 'បង្ហាញលេខសម្ងាត់បញ្ជាក់'
                            }
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition cursor-pointer"
                        >
                            {showConfirmPassword ? (
                                <EyeOff className="w-4 h-4" />
                            ) : (
                                <Eye className="w-4 h-4" />
                            )}
                        </button>
                    </div>

                    {fieldErrors.confirmPassword ? (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {fieldErrors.confirmPassword}
                        </p>
                    ) : form.confirmPassword ? (
                        <p
                            className={`mt-1 text-xs flex items-center gap-1 ${passwordsMatch
                                    ? 'text-emerald-600 dark:text-emerald-400'
                                    : 'text-red-600 dark:text-red-400'
                                }`}
                        >
                            {passwordsMatch ? (
                                <>
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    <span>លេខសម្ងាត់ត្រូវគ្នាហើយ</span>
                                </>
                            ) : (
                                <>
                                    <XCircle className="w-3.5 h-3.5" />
                                    <span>លេខសម្ងាត់មិនទាន់ត្រូវគ្នាទេ</span>
                                </>
                            )}
                        </p>
                    ) : null}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer"
                >
                    {loading ? 'កំពុងចុះឈ្មោះ...' : 'ចុះឈ្មោះ'}
                </button>
            </form>

            <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
                មានគណនីរួចហើយ?{' '}
                <Link
                    to="/login"
                    className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                >
                    ចូលប្រើទីនេះ
                </Link>
            </p>
        </div>
    );
}

export default Register;