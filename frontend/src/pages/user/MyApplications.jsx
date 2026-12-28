import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { FileText, ExternalLink } from 'lucide-react';
import { getApplications } from '../../services/jobService';
import { API_BASE_URL } from '../../services/api';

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
    accepted: 'ជាប់ការជ្រើសរើស',
    rejected: 'មិនជាប់',
};

function MyApplications({ user }) {
    const [apps, setApps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchApps = async () => {
            setLoading(true);
            setError('');
            try {
                const res = await getApplications({ seeker_id: user.id });
                if (res.data.status === 'success') {
                    setApps(res.data.data);
                }
            } catch {
                setError('មិនអាចទាញប្រវត្តិដាក់ពាក្យបានទេ។ សូមពិនិត្យ PHP Server និង API ។');
            } finally {
                setLoading(false);
            }
        };
        fetchApps();
    }, [user.id]);

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 py-8 px-4 transition-colors">
            <div className="max-w-5xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                        ប្រវត្តិដាក់ពាក្យរបស់ខ្ញុំ
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        តាមដានស្ថានភាពការងារដែលអ្នកបានដាក់ពាក្យ
                    </p>
                </div>

                {error && (
                    <div className="mb-5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 px-4 py-3 rounded-xl text-sm">
                        {error}
                    </div>
                )}

                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                    {loading ? (
                        <div className="p-8 text-center text-slate-500 dark:text-slate-400">
                            កំពុងទាញទិន្នន័យ...
                        </div>
                    ) : apps.length === 0 ? (
                        <div className="p-12 text-center">
                            <p className="text-slate-500 dark:text-slate-400 mb-3">
                                អ្នកមិនទាន់បានដាក់ពាក្យការងារណាមួយទេ
                            </p>
                            <Link
                                to="/"
                                className="text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline"
                            >
                                ស្វែងរកការងារឥឡូវ →
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                                    <tr>
                                        <th className="px-5 py-3.5 font-semibold">មុខតំណែង</th>
                                        <th className="px-5 py-3.5 font-semibold">ថ្ងៃដាក់ពាក្យ</th>
                                        <th className="px-5 py-3.5 font-semibold">CV</th>
                                        <th className="px-5 py-3.5 font-semibold">ស្ថានភាព</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {apps.map((app) => (
                                        <tr
                                            key={app.id}
                                            className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                                        >
                                            <td className="px-5 py-4 font-medium text-slate-900 dark:text-slate-100">
                                                <Link
                                                    to={`/jobs/${app.job_id}`}
                                                    className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
                                                >
                                                    {app.job_title}
                                                </Link>
                                            </td>
                                            <td className="px-5 py-4 text-slate-500 dark:text-slate-400">
                                                {app.applied_at?.slice(0, 10) || '—'}
                                            </td>
                                            <td className="px-5 py-4">
                                                {app.cv_file_path ? (
                                                    <a
                                                        href={`${API_BASE_URL}/${app.cv_file_path}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline"
                                                    >
                                                        <FileText className="w-4 h-4" />
                                                        មើល CV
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
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MyApplications;