import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../services/api';
import { Link } from 'react-router';
import {
    Users,
    FileText,
    CheckCircle2,
    XCircle,
    Clock,
    ExternalLink,
    PlusCircle,
} from 'lucide-react';
import {
    getApplications,
    updateApplicationStatus,
} from '../../services/jobService';

const STATUS_BADGE = {
    pending:
        'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-900',
    accepted:
        'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-900',
    rejected:
        'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-900',
};

const STATUS_LABEL = {
    pending: 'កំពុងរង់ចាំ',
    accepted: 'បានអនុម័ត',
    rejected: 'បានបដិសេធ',
};

function AdminDashboard({ user }) {
    const [apps, setApps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchApplicants = async () => {
        setLoading(true);
        setError('');
        try {
            // បើជា admin ទាញអ្នកដាក់ពាក្យទាំងអស់, បើជា employer ទាញតែក្រុមហ៊ុនខ្លួន
            const params = user.role === 'admin' ? {} : { employer_id: user.id };
            const res = await getApplications(params);
            if (res.data.status === 'success') {
                setApps(res.data.data);
            }
        } catch {
            setError('មិនអាចទាញបញ្ជីអ្នកដាក់ពាក្យបានទេ។ សូមពិនិត្យ PHP Server និង API ។');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplicants();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user.id]);

    const handleStatusChange = async (applicationId, newStatus) => {
        setError('');
        try {
            const res = await updateApplicationStatus(applicationId, newStatus);
            if (res.data.status === 'success') {
                setApps((prev) =>
                    prev.map((app) =>
                        app.id === applicationId ? { ...app, status: newStatus } : app
                    )
                );
            }
        } catch {
            setError('មិនអាចប្តូរស្ថានភាពពាក្យសុំបានទេ!');
        }
    };

    const stats = {
        total: apps.length,
        pending: apps.filter((a) => a.status === 'pending').length,
        accepted: apps.filter((a) => a.status === 'accepted').length,
        rejected: apps.filter((a) => a.status === 'rejected').length,
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                        ផ្ទាំងគ្រប់គ្រងបេក្ខជន
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        ពិនិត្យ CV និងអនុម័តពាក្យសុំការងារ
                    </p>
                </div>

                <Link
                    to="/admin/post-job"
                    className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl w-fit transition"
                >
                    <PlusCircle className="w-4 h-4" />
                    <span>បង្ហោះការងារថ្មី</span>
                </Link>
            </div>

            {error && (
                <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 px-4 py-3 rounded-xl text-sm">
                    {error}
                </div>
            )}

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                    <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-1">
                        <span>សរុប</span>
                        <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                        {stats.total}
                    </p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                    <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-1">
                        <span>រង់ចាំពិនិត្យ</span>
                        <Clock className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                    </div>
                    <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                        {stats.pending}
                    </p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                    <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-1">
                        <span>បានអនុម័ត</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                    </div>
                    <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {stats.accepted}
                    </p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                    <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mb-1">
                        <span>បដិសេធ</span>
                        <XCircle className="w-4 h-4 text-red-500 dark:text-red-400" />
                    </div>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                        {stats.rejected}
                    </p>
                </div>
            </div>

            {/* Applicants Table */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-slate-500 dark:text-slate-400">
                        កំពុងទាញទិន្នន័យ...
                    </div>
                ) : apps.length === 0 ? (
                    <div className="p-10 text-center text-slate-500 dark:text-slate-400">
                        មិនទាន់មានអ្នកដាក់ពាក្យនៅឡើយទេ។
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                                <tr>
                                    <th className="px-5 py-3.5 font-semibold">បេក្ខជន</th>
                                    <th className="px-5 py-3.5 font-semibold">មុខតំណែង</th>
                                    <th className="px-5 py-3.5 font-semibold">CV</th>
                                    <th className="px-5 py-3.5 font-semibold">ស្ថានភាព</th>
                                    <th className="px-5 py-3.5 font-semibold text-right">សកម្មភាព</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {apps.map((app) => (
                                    <tr
                                        key={app.id}
                                        className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-semibold text-slate-900 dark:text-slate-100">
                                                {app.seeker_name}
                                            </p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                                {app.seeker_email}
                                            </p>
                                        </td>
                                        <td className="px-5 py-4 text-slate-700 dark:text-slate-300">
                                            {app.job_title}
                                        </td>
                                        <td className="px-5 py-4">
                                            {app.cv_file_path ? (
                                                <a
                                                    href={`${API_BASE_URL}/${app.cv_file_path}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                                                >
                                                    <FileText className="w-4 h-4" />
                                                    PDF
                                                    <ExternalLink className="w-3 h-3" />
                                                </a>
                                            ) : (
                                                <span className="text-slate-400">—</span>
                                            )}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium border ${STATUS_BADGE[app.status] || STATUS_BADGE.pending
                                                    }`}
                                            >
                                                {STATUS_LABEL[app.status] || app.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                                            <button
                                                onClick={() => handleStatusChange(app.id, 'accepted')}
                                                disabled={app.status === 'accepted'}
                                                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white transition cursor-pointer"
                                            >
                                                Accept
                                            </button>
                                            <button
                                                onClick={() => handleStatusChange(app.id, 'rejected')}
                                                disabled={app.status === 'rejected'}
                                                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white transition cursor-pointer"
                                            >
                                                Reject
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;