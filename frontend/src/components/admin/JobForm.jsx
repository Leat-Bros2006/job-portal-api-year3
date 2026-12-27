import { useState } from 'react';
import { Link } from 'react-router';
import { createJob } from '../../services/jobService';

const CATEGORIES = [
    { id: 1, name: 'IT & Software' },
    { id: 2, name: 'Marketing & Sales' },
    { id: 3, name: 'Accounting & Finance' },
    { id: 4, name: 'Design & Creative' },
    { id: 5, name: 'Human Resources' },
];

const INITIAL_FORM = {
    category_id: 1,
    title: '',
    description: '',
    salary_range: '',
    location: '',
    job_type: 'Full-time',
    deadline: '',
};

function JobForm({ user, onCreated }) {
    const [form, setForm] = useState(INITIAL_FORM);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        const jobData = {
            ...form,
            employer_id: user.id,
            category_id: Number(form.category_id),
            deadline: form.deadline || null,
        };

        try {
            const res = await createJob(jobData);
            if (res.data.status === 'success') {
                setMessage({ type: 'success', text: 'បង្ហោះប្រកាសការងារជោគជ័យ!' });
                setForm(INITIAL_FORM);
                if (onCreated) onCreated();
            }
        } catch (err) {
            setMessage({
                type: 'error',
                text: err.response?.data?.message || 'មិនអាចបង្ហោះការងារបានទេ!',
            });
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        'w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500';

    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 max-w-2xl">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                បង្ហោះប្រកាសការងារថ្មី
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                បំពេញព័ត៌មានមុខតំណែងខាងក្រោម
            </p>

            {message.text && (
                <div
                    className={`mb-4 p-3 rounded-lg text-sm border flex flex-wrap items-center justify-between gap-2 ${message.type === 'success'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/50 dark:border-emerald-900 dark:text-emerald-400'
                            : 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/40 dark:border-red-900 dark:text-red-300'
                        }`}
                >
                    <span>{message.text}</span>
                    {message.type === 'success' && (
                        <Link to="/" className="font-semibold underline">
                            មើលលើវេបសាយ →
                        </Link>
                    )}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        ចំណងជើងការងារ *
                    </label>
                    <input
                        type="text"
                        required
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        placeholder="ឧ. Junior React Developer"
                        className={inputClass}
                    />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            ប្រភេទការងារ
                        </label>
                        <select
                            value={form.category_id}
                            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                            className={inputClass}
                        >
                            {CATEGORIES.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            ទម្រង់ការងារ
                        </label>
                        <select
                            value={form.job_type}
                            onChange={(e) => setForm({ ...form, job_type: e.target.value })}
                            className={inputClass}
                        >
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Remote">Remote</option>
                            <option value="Internship">Internship</option>
                        </select>
                    </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            ទីតាំង *
                        </label>
                        <input
                            type="text"
                            required
                            value={form.location}
                            onChange={(e) => setForm({ ...form, location: e.target.value })}
                            placeholder="Phnom Penh"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            ប្រាក់ខែ
                        </label>
                        <input
                            type="text"
                            value={form.salary_range}
                            onChange={(e) => setForm({ ...form, salary_range: e.target.value })}
                            placeholder="$400 - $600"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            ថ្ងៃផុតកំណត់
                        </label>
                        <input
                            type="date"
                            value={form.deadline}
                            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                            className={inputClass}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        ការពិពណ៌នា និងលក្ខខណ្ឌ *
                    </label>
                    <textarea
                        required
                        rows={5}
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        placeholder="សរសេរលម្អិតពីទំនួលខុសត្រូវ និងតម្រូវការ..."
                        className={inputClass}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold px-6 py-2.5 rounded-lg transition cursor-pointer"
                >
                    {loading ? 'កំពុងបង្ហោះ...' : 'បង្ហោះការងារ'}
                </button>
            </form>
        </div>
    );
}

export default JobForm;