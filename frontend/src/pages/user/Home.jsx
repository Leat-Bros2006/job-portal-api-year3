import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
    Search,
    MapPin,
    DollarSign,
    Building2,
    Filter,
    ArrowRight,
    Clock,
    Code2,
    Megaphone,
    Calculator,
    Palette,
    Users,
    UserPlus,
    FileUp,
    CheckCircle2,
    Zap,
    ShieldCheck,
    Sparkles,
    Briefcase,
    PlusCircle,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { getJobs } from '../../services/jobService';

const ITEMS_PER_PAGE = 6;

const CATEGORIES = [
    {
        id: '1',
        name: 'IT & Software',
        icon: Code2,
        color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400',
    },
    {
        id: '2',
        name: 'Marketing & Sales',
        icon: Megaphone,
        color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400',
    },
    {
        id: '3',
        name: 'Accounting & Finance',
        icon: Calculator,
        color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
    },
    {
        id: '4',
        name: 'Design & Creative',
        icon: Palette,
        color: 'bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400',
    },
    {
        id: '5',
        name: 'Human Resources',
        icon: Users,
        color: 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400',
    },
];

const JOB_TYPES = ['Full-time', 'Part-time', 'Remote', 'Internship'];

const QUICK_TAGS = [
    { label: 'React', type: 'search', value: 'React' },
    { label: 'PHP', type: 'search', value: 'PHP' },
    { label: 'Phnom Penh', type: 'search', value: 'Phnom Penh' },
    { label: 'Remote', type: 'jobType', value: 'Remote' },
    { label: 'Internship', type: 'jobType', value: 'Internship' },
];

const HOW_IT_WORKS = [
    {
        step: '01',
        icon: UserPlus,
        title: 'បង្កើតគណនីឥតគិតថ្លៃ',
        desc: 'ចុះឈ្មោះជាអ្នកស្វែងរកការងារ ឬក្រុមហ៊ុន ដោយចំណាយពេលតែប៉ុន្មានវិនាទី។',
    },
    {
        step: '02',
        icon: FileUp,
        title: 'ស្វែងរក & ភ្ជាប់ CV PDF',
        desc: 'ច្រោះរកមុខតំណែងដែលត្រូវជំនាញ រួចដាក់ពាក្យដោយផ្ទាល់ជាមួយ File CV (PDF)។',
    },
    {
        step: '03',
        icon: CheckCircle2,
        title: 'តាមដានលទ្ធផល',
        desc: 'ពិនិត្យស្ថានភាពពាក្យសុំរបស់អ្នក (រង់ចាំ / អនុម័ត / បដិសេធ) នៅកន្លែងតែមួយ។',
    },
];

const FEATURES = [
    {
        icon: Zap,
        title: 'ស្វែងរក & ច្រោះរហ័ស',
        desc: 'ស្វែងរកតាមចំណងជើង ទីតាំង ប្រភេទការងារ និងទម្រង់ម៉ោងធ្វើការបានភ្លាមៗ។',
    },
    {
        icon: ShieldCheck,
        title: 'ផ្ញើឯកសារ CV ជា PDF ដោយផ្ទាល់',
        desc: 'ពាក្យសុំ និង CV របស់អ្នកត្រូវបានបញ្ជូនទៅផ្ទាំងគ្រប់គ្រងរបស់ក្រុមហ៊ុនផ្ទាល់។',
    },
    {
        icon: Sparkles,
        title: 'ប្រព័ន្ធងាយស្រួលប្រើគ្រប់ឧបករណ៍',
        desc: 'គាំទ្រទាំងទូរស័ព្ទ កុំព្យូទ័រ និងប៊ូតុងប្តូរ Light / Dark Mode តាមចំណូលចិត្ត។',
    },
];

function Home() {
    const jobSectionRef = useRef(null);

    const [allJobs, setAllJobs] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [search, setSearch] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [selectedTypes, setSelectedTypes] = useState([]);

    // Pagination state
    const [page, setPage] = useState(1);
    const [totalJobs, setTotalJobs] = useState(0);
    const [totalPages, setTotalPages] = useState(1);

    // ទាញទិន្នន័យសរុបម្តងសម្រាប់ Hero Stats និងចំនួនការងារតាមប្រភេទ
    const fetchAllJobsSummary = async () => {
        try {
            const res = await getJobs({});
            if (res.data.status === 'success') {
                setAllJobs(res.data.data || []);
            }
        } catch {
            // រំលងបើមាន Error (fetchJobs នឹងបង្ហាញសារ Error រួចហើយ)
        }
    };

    const fetchJobs = async (
        searchVal = '',
        catVal = '',
        typesVal = [],
        pageVal = 1
    ) => {
        setLoading(true);
        setError('');
        try {
            const params = {
                page: pageVal,
                limit: ITEMS_PER_PAGE,
            };
            if (searchVal.trim()) params.search = searchVal.trim();
            if (catVal) params.category_id = catVal;
            if (typesVal.length > 0) params.job_type = typesVal.join(',');

            const res = await getJobs(params);
            if (res.data.status === 'success') {
                const pagination = res.data.pagination;
                setJobs(res.data.data || []);
                setPage(pagination?.page || pageVal);
                setTotalJobs(pagination?.total ?? res.data.total ?? 0);
                setTotalPages(pagination?.total_pages || 1);
            }
        } catch {
            setError('មិនអាចទាញទិន្នន័យការងារបានទេ។ សូមពិនិត្យមើលថា PHP Server កំពុងដំណើរការ។');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllJobsSummary();
        fetchJobs('', '', [], 1);
    }, []);

    const scrollToJobs = () => {
        jobSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setPage(1);
        fetchJobs(search, categoryId, selectedTypes, 1);
        scrollToJobs();
    };

    const handleCategoryChange = (newCatId, shouldScroll = false) => {
        setCategoryId(newCatId);
        setPage(1);
        fetchJobs(search, newCatId, selectedTypes, 1);
        if (shouldScroll) scrollToJobs();
    };

    const handleQuickTag = (tag) => {
        setPage(1);
        if (tag.type === 'search') {
            setSearch(tag.value);
            setCategoryId('');
            setSelectedTypes([]);
            fetchJobs(tag.value, '', [], 1);
        } else {
            const nextTypes = [tag.value];
            setSearch('');
            setCategoryId('');
            setSelectedTypes(nextTypes);
            fetchJobs('', '', nextTypes, 1);
        }
        scrollToJobs();
    };

    const toggleJobType = (type) => {
        const nextTypes = selectedTypes.includes(type)
            ? selectedTypes.filter((item) => item !== type)
            : [...selectedTypes, type];
        setSelectedTypes(nextTypes);
        setPage(1);
        fetchJobs(search, categoryId, nextTypes, 1);
    };

    const resetFilters = () => {
        setSearch('');
        setCategoryId('');
        setSelectedTypes([]);
        setPage(1);
        fetchJobs('', '', [], 1);
    };

    const handlePageChange = (newPage) => {
        if (newPage < 1 || newPage > totalPages || newPage === page) return;
        setPage(newPage);
        fetchJobs(search, categoryId, selectedTypes, newPage);
        scrollToJobs();
    };

    // បង្កើតលេខទំព័រ (បង្ហាញ ... បើមានច្រើនទំព័រ)
    const getPageNumbers = () => {
        if (totalPages <= 5) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }
        if (page <= 3) return [1, 2, 3, 4, '...', totalPages];
        if (page >= totalPages - 2) {
            return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        }
        return [1, '...', page - 1, page, page + 1, '...', totalPages];
    };

    const uniqueCompanies = new Set(
        allJobs.map((j) => j.company_name).filter(Boolean)
    ).size;

    const getCategoryCount = (cat) =>
        allJobs.filter(
            (j) =>
                String(j.category_id) === String(cat.id) || j.category_name === cat.name
        ).length;

    return (
        <div className="bg-slate-50 dark:bg-slate-950 transition-colors">
            {/* 1. Hero Section + Quick Tags + Live Stats */}
            <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 text-white py-16 sm:py-20 px-4">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm border border-white/20 text-blue-50 text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-full mb-5">
                        <Briefcase className="w-3.5 h-3.5" />
                        ឱកាសការងារថ្មីៗនៅប្រទេសកម្ពុជា
                    </span>

                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight mb-4">
                        ស្វែងរកការងារក្នុងក្តីស្រមៃរបស់អ្នក
                    </h1>
                    <p className="text-blue-100 dark:text-blue-200/90 mb-8 text-sm sm:text-base max-w-2xl mx-auto">
                        ភ្ជាប់ទំនាក់ទំនងជាមួយក្រុមហ៊ុនឈានមុខ ស្វែងរកមុខតំណែងដែលត្រូវនឹងជំនាញ
                        និងដាក់ពាក្យដោយផ្ទាល់តាមអនឡាញ។
                    </p>

                    <form
                        onSubmit={handleSearchSubmit}
                        className="bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-xl border border-transparent dark:border-slate-700 flex flex-col sm:flex-row gap-2"
                    >
                        <div className="flex items-center flex-1 px-3">
                            <Search className="w-5 h-5 text-slate-400 shrink-0" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="ស្វែងរកមុខតំណែង, ទីតាំង, ឬឈ្មោះក្រុមហ៊ុន..."
                                className="w-full px-3 py-2.5 bg-transparent text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none text-sm sm:text-base"
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-2.5 rounded-xl transition cursor-pointer shrink-0"
                        >
                            ស្វែងរក
                        </button>
                    </form>

                    {/* Popular Search Tags */}
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
                        <span className="text-blue-100/80">ពាក្យពេញនិយម៖</span>
                        {QUICK_TAGS.map((tag) => (
                            <button
                                key={tag.label}
                                type="button"
                                onClick={() => handleQuickTag(tag)}
                                className="bg-white/15 hover:bg-white/25 border border-white/20 text-white px-3 py-1 rounded-full transition cursor-pointer"
                            >
                                {tag.label}
                            </button>
                        ))}
                    </div>

                    {/* Live Stats from API */}
                    <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-3 gap-4 max-w-lg mx-auto">
                        <div>
                            <p className="text-2xl sm:text-3xl font-bold">{allJobs.length}</p>
                            <p className="text-xs sm:text-sm text-blue-100/85 mt-0.5">ការងារកំពុងបើក</p>
                        </div>
                        <div>
                            <p className="text-2xl sm:text-3xl font-bold">{uniqueCompanies}</p>
                            <p className="text-xs sm:text-sm text-blue-100/85 mt-0.5">ក្រុមហ៊ុន</p>
                        </div>
                        <div>
                            <p className="text-2xl sm:text-3xl font-bold">{CATEGORIES.length}</p>
                            <p className="text-xs sm:text-sm text-blue-100/85 mt-0.5">វិស័យការងារ</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Popular Categories Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-7">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                            ប្រភេទការងារពេញនិយម
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            ជ្រើសរើសវិស័យដែលត្រូវនឹងជំនាញរបស់អ្នក
                        </p>
                    </div>
                    {categoryId && (
                        <button
                            onClick={() => handleCategoryChange('', true)}
                            className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline w-fit cursor-pointer"
                        >
                            មើលប្រភេទទាំងអស់
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const isSelected = categoryId === cat.id;
                        const count = getCategoryCount(cat);

                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => handleCategoryChange(cat.id, true)}
                                className={`text-left p-5 rounded-2xl border transition cursor-pointer group ${isSelected
                                        ? 'bg-blue-50/70 dark:bg-blue-950/40 border-blue-500 dark:border-blue-500 shadow-sm'
                                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-sm'
                                    }`}
                            >
                                <div
                                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${cat.color}`}
                                >
                                    <Icon className="w-5 h-5" />
                                </div>
                                <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                                    {cat.name}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                    {count} មុខតំណែង
                                </p>
                            </button>
                        );
                    })}
                </div>
            </section>

            {/* 3. Job Listings & Filter Sidebar */}
            <section
                ref={jobSectionRef}
                id="job-list"
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 scroll-mt-20"
            >
                <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                            បញ្ជីការងារថ្មីៗ
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            រកឃើញការងារចំនួន{' '}
                            <span className="font-bold text-slate-900 dark:text-slate-100">
                                {totalJobs}
                            </span>{' '}
                            មុខតំណែង
                        </p>
                    </div>
                    {!loading && totalPages > 1 && (
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                            ទំព័រ{' '}
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                                {page}
                            </span>{' '}
                            នៃ{' '}
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                                {totalPages}
                            </span>
                        </p>
                    )}
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Sidebar Filter */}
                    <aside className="w-full lg:w-64 shrink-0">
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sticky top-24">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                    <Filter className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                    ច្រោះការងារ
                                </h3>
                                <button
                                    onClick={resetFilters}
                                    className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                                >
                                    សម្អាត
                                </button>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    ប្រភេទការងារ
                                </label>
                                <select
                                    value={categoryId}
                                    onChange={(e) => handleCategoryChange(e.target.value)}
                                    className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">ទាំងអស់</option>
                                    {CATEGORIES.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2.5">
                                    ទម្រង់ការងារ
                                </p>
                                <div className="space-y-2">
                                    {JOB_TYPES.map((type) => (
                                        <label
                                            key={type}
                                            className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-slate-100"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedTypes.includes(type)}
                                                onChange={() => toggleJobType(type)}
                                                className="rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500"
                                            />
                                            <span>{type}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Job Cards Grid + Pagination */}
                    <div className="flex-1">
                        {error && (
                            <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 px-4 py-3 rounded-xl mb-5 text-sm">
                                {error}
                            </div>
                        )}

                        {loading ? (
                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {[1, 2, 3, 4, 5, 6].map((n) => (
                                    <div
                                        key={n}
                                        className="bg-white dark:bg-slate-900 h-52 rounded-2xl border border-slate-200 dark:border-slate-800 animate-pulse p-5"
                                    />
                                ))}
                            </div>
                        ) : jobs.length === 0 ? (
                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center">
                                <p className="text-slate-500 dark:text-slate-400 mb-3">
                                    មិនមានការងារដែលត្រូវនឹងការស្វែងរកទេ
                                </p>
                                <button
                                    onClick={resetFilters}
                                    className="text-blue-600 dark:text-blue-400 font-medium text-sm hover:underline cursor-pointer"
                                >
                                    បង្ហាញការងារទាំងអស់វិញ
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                    {jobs.map((job) => (
                                        <div
                                            key={job.id}
                                            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between hover:shadow-md hover:border-blue-200 dark:hover:border-blue-700 transition"
                                        >
                                            <div>
                                                <div className="flex items-start justify-between gap-3 mb-3">
                                                    <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-lg shrink-0">
                                                        {job.company_name
                                                            ? job.company_name.charAt(0).toUpperCase()
                                                            : 'J'}
                                                    </div>
                                                    <span className="text-xs font-medium bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-full">
                                                        {job.job_type}
                                                    </span>
                                                </div>

                                                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg leading-snug mb-1">
                                                    {job.title}
                                                </h3>

                                                <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-3">
                                                    <Building2 className="w-4 h-4 shrink-0" />
                                                    <span>{job.company_name}</span>
                                                </p>

                                                <div className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400 mb-4">
                                                    <p className="flex items-center gap-1.5">
                                                        <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                                                        <span>{job.location}</span>
                                                    </p>
                                                    <p className="flex items-center gap-1.5">
                                                        <DollarSign className="w-4 h-4 text-emerald-500 shrink-0" />
                                                        <span className="font-medium text-emerald-600 dark:text-emerald-400">
                                                            {job.salary_range || 'Negotiable'}
                                                        </span>
                                                    </p>
                                                    {job.deadline && (
                                                        <p className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                                                            <Clock className="w-3.5 h-3.5 shrink-0" />
                                                            <span>ផុតកំណត់៖ {job.deadline}</span>
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                                <span className="text-xs text-slate-400 dark:text-slate-500">
                                                    {job.category_name}
                                                </span>
                                                <Link
                                                    to={`/jobs/${job.id}`}
                                                    className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                                                >
                                                    មើលលម្អិត
                                                    <ArrowRight className="w-4 h-4" />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination Controls */}
                                {totalPages > 1 && (
                                    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => handlePageChange(page - 1)}
                                            disabled={page <= 1}
                                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                                        >
                                            <ChevronLeft className="w-4 h-4" />
                                            <span>មុន</span>
                                        </button>

                                        {getPageNumbers().map((num, idx) =>
                                            num === '...' ? (
                                                <span
                                                    key={`dots-${idx}`}
                                                    className="px-2 py-2 text-sm text-slate-400 dark:text-slate-500 select-none"
                                                >
                                                    ...
                                                </span>
                                            ) : (
                                                <button
                                                    key={num}
                                                    type="button"
                                                    onClick={() => handlePageChange(num)}
                                                    className={`min-w-10 px-3.5 py-2 rounded-xl text-sm font-semibold border transition cursor-pointer ${page === num
                                                            ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                                                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                                                        }`}
                                                >
                                                    {num}
                                                </button>
                                            )
                                        )}

                                        <button
                                            type="button"
                                            onClick={() => handlePageChange(page + 1)}
                                            disabled={page >= totalPages}
                                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                                        >
                                            <span>បន្ទាប់</span>
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* 4. How It Works (3 Steps) */}
            <section className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                            របៀបដំណើរការងាយៗ ៣ ជំហាន
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                            ចាប់ផ្តើមដាក់ពាក្យការងារដែលអ្នកពេញចិត្តដោយចំណាយពេលត្រឹមប៉ុន្មាននាទី
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {HOW_IT_WORKS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.step}
                                    className="relative bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-6"
                                >
                                    <span className="absolute top-5 right-5 text-3xl font-extrabold text-slate-200 dark:text-slate-800 select-none">
                                        {item.step}
                                    </span>
                                    <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-4">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 5. Why Choose Us */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-2xl mx-auto mb-10">
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                        ហេតុអ្វីគួរប្រើ JobPortal?
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                        រចនាឡើងដើម្បីសម្រួលដល់ទាំងអ្នកស្វែងរកការងារ និងក្រុមហ៊ុនជ្រើសរើសបុគ្គលិក
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {FEATURES.map((feat) => {
                        const Icon = feat.icon;
                        return (
                            <div
                                key={feat.title}
                                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6"
                            >
                                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-2">
                                    {feat.title}
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {feat.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* 6. Dual Call-to-Action Banner */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Card: Job Seekers */}
                    <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-indigo-950 text-white p-8 flex flex-col justify-between gap-6">
                        <div>
                            <h3 className="text-2xl font-bold mb-2">កំពុងស្វែងរកការងារថ្មីមែនទេ?</h3>
                            <p className="text-blue-100 text-sm leading-relaxed">
                                បង្កើតគណនីអ្នករកការងារឥឡូវនេះ ដើម្បីងាយស្រួលដាក់ពាក្យជាមួយ CV PDF
                                និងតាមដានលទ្ធផលគ្រប់ពេលវេលា។
                            </p>
                        </div>
                        <Link
                            to="/register"
                            className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-semibold text-sm px-6 py-3 rounded-xl w-fit transition"
                        >
                            <span>ចុះឈ្មោះឥតគិតថ្លៃ</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Card: Employers */}
                    <div className="rounded-3xl bg-slate-900 dark:bg-slate-900 border border-slate-800 text-white p-8 flex flex-col justify-between gap-6">
                        <div>
                            <h3 className="text-2xl font-bold mb-2">ក្រុមហ៊ុនកំពុងជ្រើសរើសបុគ្គលិក?</h3>
                            <p className="text-slate-300 text-sm leading-relaxed">
                                បង្ហោះប្រកាសការងារថ្មី ពិនិត្យ CV បេក្ខជន និងគ្រប់គ្រងស្ថានភាពអ្នកដាក់ពាក្យ
                                តាមរយៈផ្ទាំង Admin តែមួយ។
                            </p>
                        </div>
                        <Link
                            to="/admin/post-job"
                            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-xl w-fit transition"
                        >
                            <PlusCircle className="w-4 h-4" />
                            <span>បង្ហោះការងារថ្មី</span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;