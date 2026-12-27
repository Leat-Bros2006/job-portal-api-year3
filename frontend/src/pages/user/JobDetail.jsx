import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import {
    ArrowLeft,
    Building2,
    MapPin,
    DollarSign,
    Clock,
    Upload,
    CheckCircle2,
} from 'lucide-react';
import { getJobs, applyJob } from '../../services/jobService';

function JobDetail({ user }) {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState('');

    const [coverLetter, setCoverLetter] = useState('');
    const [cvFile, setCvFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        const fetchJobDetail = async () => {
            setLoading(true);
            setFetchError('');
            try {
                const res = await getJobs();
                if (res.data.status === 'success') {
                    const found = res.data.data.find((item) => String(item.id) === String(id));
                    setJob(found || null);
                }
            } catch {
                setFetchError('មិនអាចទាញព័ត៌មានការងារបានទេ។ សូមពិនិត្យមើលថា PHP Server កំពុងដំណើរការ។');
            } finally {
                setLoading(false);
            }
        };
        fetchJobDetail();
    }, [id]);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            setMessage({ type: 'error', text: 'សូមជ្រើសរើសតែ File ប្រភេទ PDF ប៉ុណ្ណោះ!' });
            e.target.value = '';
            setCvFile(null);
            return;
        }
        setMessage({ type: '', text: '' });
        setCvFile(file);
    };

    const handleApply = async (e) => {
        e.preventDefault();
        if (!cvFile) {
            setMessage({ type: 'error', text: 'សូមភ្ជាប់ File CV (PDF)!' });
            return;
        }

        setSubmitting(true);
        setMessage({ type: '', text: '' });

        const formData = new FormData();
        formData.append('job_id', job.id);
        formData.append('seeker_id', user.id);
        formData.append('cover_letter', coverLetter);
        formData.append('cv', cvFile);

        try {
            const res = await applyJob(formData);
            if (res.data.status === 'success') {
                setMessage({
                    type: 'success',
                    text: 'ដាក់ពាក្យការងារជោគជ័យ! អ្នកអាចតាមដានស្ថានភាពក្នុងទំព័រប្រវត្តិដាក់ពាក្យ។',
                });
                setCoverLetter('');
                setCvFile(null);
                e.target.reset();
            }
        } catch (err) {
            setMessage({
                type: 'error',
                text: err.response?.data?.message || 'មិនអាចដាក់ពាក្យបានទេ!',
            });
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="p-10 text-center text-slate-500 dark:text-slate-400">
                កំពុងទាញព័ត៌មាន...
            </div>
        );
    }

    if (fetchError) {
        return (
            <div className="max-w-3xl mx-auto p-10 text-center space-y-4">
                <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 px-4 py-3 rounded-xl text-sm">
                    {fetchError}
                </div>
                <Link
                    to="/"
                    className="inline-block text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                >
                    ← ត្រឡប់ទៅទំព័រដើម
                </Link>
            </div>
        );
    }

    if (!job) {
        return (
            <div className="max-w-3xl mx-auto p-10 text-center">
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                    រកមិនឃើញប្រកាសការងារនេះទេ។
                </p>
                <Link
                    to="/"
                    className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                >
                    ← ត្រឡប់ទៅទំព័រដើម
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 py-8 px-4 transition-colors">
            <div className="max-w-5xl mx-auto">
                <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 mb-5"
                >
                    <ArrowLeft className="w-4 h-4" />
                    ត្រឡប់ទៅបញ្ជីការងារ
                </Link>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Job Info */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                            <div>
                                <span className="text-xs font-medium bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full">
                                    {job.category_name}
                                </span>
                                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 mt-3">
                                    {job.title}
                                </h1>
                            </div>
                            <span className="text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-full">
                                {job.job_type}
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400 pb-6 mb-6 border-b border-slate-100 dark:border-slate-800">
                            <span className="flex items-center gap-1.5">
                                <Building2 className="w-4 h-4 text-slate-400" />
                                {job.company_name}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-slate-400" />
                                {job.location}
                            </span>
                            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                                <DollarSign className="w-4 h-4" />
                                {job.salary_range || 'Negotiable'}
                            </span>
                            {job.deadline && (
                                <span className="flex items-center gap-1.5">
                                    <Clock className="w-4 h-4 text-slate-400" />
                                    ផុតកំណត់៖ {job.deadline}
                                </span>
                            )}
                        </div>

                        <h2 className="font-bold text-slate-900 dark:text-slate-100 mb-3">
                            ការពិពណ៌នាការងារ
                        </h2>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                            {job.description}
                        </p>
                    </div>

                    {/* Apply Form */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 h-fit sticky top-24">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
                            ដាក់ពាក្យការងារនេះ
                        </h2>

                        {!user ? (
                            <div className="text-center py-4">
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                    សូមចូលប្រើគណនីជាមុន ដើម្បីដាក់ពាក្យ និង Upload CV ។
                                </p>
                                <Link
                                    to="/login"
                                    className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm transition"
                                >
                                    ចូលប្រើប្រាស់
                                </Link>
                            </div>
                        ) : user.role !== 'seeker' ? (
                            <p className="text-sm text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl">
                                មុខងារដាក់ពាក្យនេះសម្រាប់តែគណនី{' '}
                                <strong className="text-slate-700 dark:text-slate-200">
                                    អ្នករកការងារ (Job Seeker)
                                </strong>{' '}
                                ប៉ុណ្ណោះ។
                            </p>
                        ) : (
                            <form onSubmit={handleApply} className="space-y-4">
                                {message.text && (
                                    <div
                                        className={`p-3 rounded-lg text-sm border flex items-start gap-2 ${message.type === 'success'
                                                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/50 dark:border-emerald-900 dark:text-emerald-400'
                                                : 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/40 dark:border-red-900 dark:text-red-300'
                                            }`}
                                    >
                                        {message.type === 'success' && (
                                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                                        )}
                                        <span>{message.text}</span>
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                        ភ្ជាប់ CV (តែ PDF) *
                                    </label>
                                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 rounded-xl p-5 cursor-pointer bg-slate-50 dark:bg-slate-800/60 transition">
                                        <Upload className="w-6 h-6 text-blue-600 dark:text-blue-400 mb-2" />
                                        <span className="text-xs text-slate-600 dark:text-slate-400 text-center break-all">
                                            {cvFile ? cvFile.name : 'ចុចដើម្បីជ្រើសរើស File .pdf'}
                                        </span>
                                        <input
                                            type="file"
                                            accept=".pdf,application/pdf"
                                            onChange={handleFileChange}
                                            className="hidden"
                                        />
                                    </label>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                        សារណែនាំខ្លួន (Cover Letter)
                                    </label>
                                    <textarea
                                        rows={4}
                                        value={coverLetter}
                                        onChange={(e) => setCoverLetter(e.target.value)}
                                        placeholder="សរសេរខ្លីៗពីមូលហេតុដែលអ្នកចាប់អារម្មណ៍ការងារនេះ..."
                                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer"
                                >
                                    {submitting ? 'កំពុងផ្ញើ...' : 'ផ្ញើពាក្យសុំ'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default JobDetail;