import { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';

const CONTACT_INFO = [
    {
        icon: MapPin,
        label: 'ទីតាំង',
        value: 'រាជធានីភ្នំពេញ, ប្រទេសកម្ពុជា',
    },
    {
        icon: Mail,
        label: 'អ៊ីមែល',
        value: 'support@jobportal.example',
        href: 'mailto:support@jobportal.example',
    },
    {
        icon: Phone,
        label: 'លេខទូរស័ព្ទ',
        value: '+855 12 345 678',
        href: 'tel:+85512345678',
    },
    {
        icon: Clock,
        label: 'ម៉ោងធ្វើការ',
        value: 'ច័ន្ទ - សុក្រ | 08:00 - 17:00',
    },
];

const INITIAL_FORM = {
    name: '',
    email: '',
    subject: '',
    message: '',
};

function Contact() {
    const [form, setForm] = useState(INITIAL_FORM);
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        setForm(INITIAL_FORM);
    };

    return (
        <div className="bg-slate-50 dark:bg-slate-950 transition-colors min-h-[calc(100vh-4rem)]">
            {/* Hero */}
            <section className="bg-gradient-to-br from-blue-600 to-indigo-800 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 text-white py-14 px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-3">ទំនាក់ទំនងមកយើង</h1>
                    <p className="text-blue-100 text-sm sm:text-base">
                        មានសំណួរ ឬត្រូវការជំនួយអំពីការប្រើប្រាស់ប្រព័ន្ធ? ផ្ញើសារមកយើងបានគ្រប់ពេល។
                    </p>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid lg:grid-cols-5 gap-8">
                    {/* Left: Contact Info */}
                    <div className="lg:col-span-2 space-y-4">
                        {CONTACT_INFO.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.label}
                                    className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex items-start gap-4"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                            {item.label}
                                        </p>
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                className="text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition mt-0.5 block"
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                                                {item.value}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Right: Message Form */}
                    <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                            ផ្ញើសារមកកាន់ក្រុមការងារ
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                            បំពេញព័ត៌មានខាងក្រោម យើងនឹងឆ្លើយតបវិញឱ្យបានឆាប់បំផុត
                        </p>

                        {sent && (
                            <div className="mb-5 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400 text-sm flex items-start gap-2.5">
                                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                                <span>សាររបស់អ្នកត្រូវបានកត់ត្រារួចរាល់! (គំរូ UI — មិនទាន់ភ្ជាប់ API ផ្ញើអ៊ីមែលទេ)</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                        ឈ្មោះរបស់អ្នក *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        placeholder="ឧ. Sok Dara"
                                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                        អ៊ីមែល (Email) *
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        placeholder="name@example.com"
                                        className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                    ប្រធានបទ *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={form.subject}
                                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                    placeholder="ឧ. សំណួរអំពីការបង្ហោះការងារ"
                                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                    សារ *
                                </label>
                                <textarea
                                    rows={5}
                                    required
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    placeholder="សរសេរសំណួរ ឬសំណូមពររបស់អ្នកនៅទីនេះ..."
                                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <button
                                type="submit"
                                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition cursor-pointer"
                            >
                                <Send className="w-4 h-4" />
                                <span>ផ្ញើសារ</span>
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Contact;