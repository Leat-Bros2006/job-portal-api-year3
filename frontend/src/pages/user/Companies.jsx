import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
    Building2,
    MapPin,
    Briefcase,
    Search,
    ArrowRight,
    Layers,
} from 'lucide-react';
import { getJobs } from '../../services/jobService';

function Companies() {
    const [companies, setCompanies] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCompanies = async () => {
            setLoading(true);
            setError('');
            try {
                const res = await getJobs();
                if (res.data.status === 'success') {
                    const grouped = res.data.data.reduce((acc, job) => {
                        const name = job.company_name?.trim() || 'Unknown Company';
                        if (!acc[name]) {
                            acc[name] = {
                                name,
                                jobs: [],
                                locations: new Set(),
                                categories: new Set(),
                            };
                        }
                        acc[name].jobs.push(job);
                        if (job.location) acc[name].locations.add(job.location);
                        if (job.category_name) acc[name].categories.add(job.category_name);
                        return acc;
                    }, {});

                    const list = Object.values(grouped)
                        .map((item) => ({
                            ...item,
                            locations: Array.from(item.locations),
                            categories: Array.from(item.categories),
                        }))
                        .sort((a, b) => b.jobs.length - a.jobs.length);

                    setCompanies(list);
                }
            } catch {
                setError('មិនអាចទាញបញ្ជីក្រុមហ៊ុនបានទេ។ សូមពិនិត្យមើលថា PHP Server កំពុងដំណើរការ។');
            } finally {
                setLoading(false);
            }
        };

        fetchCompanies();
    }, []);

    const keyword = search.trim().toLowerCase();
    const filteredCompanies = keyword
        ? companies.filter(
            (c) =>
                c.name.toLowerCase().includes(keyword) ||
                c.locations.some((loc) => loc.toLowerCase().includes(keyword)) ||
                c.categories.some((cat) => cat.toLowerCase().includes(keyword))
        )
        : companies;

    return (
        <div className="bg-slate-50 dark:bg-slate-950 transition-colors min-h-[calc(100vh-4rem)]">
            {/* Header Banner */}
            <section className="bg-gradient-to-br from-blue-600 to-indigo-800 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 text-white py-14 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-3">
                        ក្រុមហ៊ុនដែលកំពុងជ្រើសរើសបុគ្គលិក
                    </h1>
                    <p className="text-blue-100 text-sm sm:text-base mb-7">
                        ស្វែងយល់ពីក្រុមហ៊ុន និងមុខតំណែងដែលកំពុងបើកទទួលពាក្យនៅលើ JobPortal
                    </p>

                    <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 border border-transparent dark:border-slate-700 rounded-2xl p-2 shadow-lg flex items-center px-4">
                        <Search className="w-5 h-5 text-slate-400 shrink-0" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="ស្វែងរកឈ្មោះក្រុមហ៊ុន, ទីតាំង, ឬវិស័យ..."
                            className="w-full px-3 py-2 bg-transparent text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none text-sm sm:text-base"
                        />
                    </div>
                </div>
            </section>

            {/* Companies Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex items-center justify-between mb-6">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        បង្ហាញក្រុមហ៊ុនចំនួន{' '}
                        <span className="font-bold text-slate-900 dark:text-slate-100">
                            {filteredCompanies.length}
                        </span>
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 px-4 py-3 rounded-xl mb-6 text-sm">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="h-56 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse"
                            />
                        ))}
                    </div>
                ) : filteredCompanies.length === 0 ? (
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center">
                        <Building2 className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                        <p className="text-slate-500 dark:text-slate-400 mb-3">
                            មិនរកឃើញក្រុមហ៊ុនដែលត្រូវនឹងការស្វែងរកទេ
                        </p>
                        {search && (
                            <button
                                onClick={() => setSearch('')}
                                className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                            >
                                បង្ហាញក្រុមហ៊ុនទាំងអស់វិញ
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {filteredCompanies.map((company) => (
                            <div
                                key={company.name}
                                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-md hover:border-blue-200 dark:hover:border-blue-700 transition"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-3 mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xl shrink-0">
                                            {company.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 px-2.5 py-1 rounded-full">
                                            <Briefcase className="w-3 h-3" />
                                            {company.jobs.length} មុខតំណែង
                                        </span>
                                    </div>

                                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                                        {company.name}
                                    </h2>

                                    <div className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400 mb-4">
                                        {company.locations.length > 0 && (
                                            <p className="flex items-center gap-1.5">
                                                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                                                <span className="truncate">{company.locations.join(', ')}</span>
                                            </p>
                                        )}
                                        {company.categories.length > 0 && (
                                            <p className="flex items-center gap-1.5">
                                                <Layers className="w-4 h-4 text-slate-400 shrink-0" />
                                                <span className="truncate">{company.categories.join(', ')}</span>
                                            </p>
                                        )}
                                    </div>

                                    {/* Direct links to open positions */}
                                    <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-2">
                                        {company.jobs.slice(0, 2).map((job) => (
                                            <Link
                                                key={job.id}
                                                to={`/jobs/${job.id}`}
                                                className="flex items-center justify-between gap-2 text-sm text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50 dark:hover:bg-blue-950/40 px-3 py-2 rounded-lg transition"
                                            >
                                                <span className="truncate font-medium">{job.title}</span>
                                                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                                            </Link>
                                        ))}
                                    </div>
                                </div>

                                {company.jobs.length > 2 && (
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 text-right">
                                        + {company.jobs.length - 2} មុខតំណែងផ្សេងទៀត
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default Companies;