import { Link } from 'react-router';
import {
    Target,
    Eye,
    Zap,
    ShieldCheck,
    HeartHandshake,
    ArrowRight,
    PlusCircle,
} from 'lucide-react';

const VALUES = [
    {
        icon: Zap,
        title: 'រហ័ស និងសាមញ្ញ',
        desc: 'ជួយកាត់បន្ថយពេលវេលាក្នុងការស្វែងរកការងារ និងការដាក់ពាក្យដោយចុចតែប៉ុន្មានជំហាន។',
    },
    {
        icon: ShieldCheck,
        title: 'តម្លាភាព និងច្បាស់លាស់',
        desc: 'អ្នករកការងារអាចតាមដានស្ថានភាពពាក្យសុំផ្ទាល់ (រង់ចាំ / អនុម័ត / បដិសេធ) នៅលើផ្ទាំងគណនី។',
    },
    {
        icon: HeartHandshake,
        title: 'ភ្ជាប់ទំនាក់ទំនងទាំងពីរភាគី',
        desc: 'ផ្តល់បទពិសោធន៍ងាយស្រួលដូចគ្នា ទាំងអ្នករកការងារ និងក្រុមហ៊ុនជ្រើសរើសបុគ្គលិក។',
    },
];

function About() {
    return (
        <div className="bg-slate-50 dark:bg-slate-950 transition-colors">
            {/* Hero */}
            <section className="bg-gradient-to-br from-blue-600 to-indigo-800 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 text-white py-16 px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4">អំពី JobPortal</h1>
                    <p className="text-blue-100 leading-relaxed text-sm sm:text-base">
                        JobPortal គឺជាវេទិកាស្វែងរកការងារដែលបង្កើតឡើងដើម្បីភ្ជាប់ទំនាក់ទំនងរវាង
                        អ្នកស្វែងរកការងារមានសមត្ថភាព និងក្រុមហ៊ុននៅក្នុងប្រទេសកម្ពុជា
                        ឱ្យកាន់តែងាយស្រួល លឿន និងមានប្រសិទ្ធភាព។
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-7">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                            <Target className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                            បេសកកម្មរបស់យើង
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            សម្រួលដល់ដំណើរការជ្រើសរើសបុគ្គលិក និងការដាក់ពាក្យការងារតាមអនឡាញ
                            តាមរយៈការស្វែងរកការងារដែលច្បាស់លាស់ ការផ្ញើ CV ជា PDF ដោយផ្ទាល់
                            និងប្រព័ន្ធគ្រប់គ្រងបេក្ខជននៅកន្លែងតែមួយ។
                        </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-7">
                        <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                            <Eye className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                            ចក្ខុវិស័យរបស់យើង
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            ក្លាយជាវេទិកាការងារដែលទុកចិត្តបាន និងងាយស្រួលប្រើប្រាស់បំផុត
                            សម្រាប់សិស្ស និស្សិត អ្នកមានបទពិសោធន៍ និងម្ចាស់អាជីវកម្មគ្រប់ទំហំ។
                        </p>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-14 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                            គុណតម្លៃស្នូលរបស់ប្រព័ន្ធ
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                            អ្វីដែលយើងផ្តោតសំខាន់ក្នុងការអភិវឌ្ឍបទពិសោធន៍អ្នកប្រើប្រាស់
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {VALUES.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-6"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-4">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-2">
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

            {/* CTA */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-indigo-950 text-white p-8 sm:p-10 text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                        ត្រៀមខ្លួនចាប់ផ្តើមហើយឬនៅ?
                    </h2>
                    <p className="text-blue-100 text-sm sm:text-base max-w-xl mx-auto mb-6">
                        ចូលរួមជាមួយ JobPortal ថ្ងៃនេះ ដើម្បីស្វែងរកឱកាសការងារថ្មី ឬជ្រើសរើសបេក្ខជនដែលស័ក្តិសម។
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-semibold text-sm px-6 py-3 rounded-xl transition"
                        >
                            <span>ស្វែងរកការងារ</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            to="/admin/post-job"
                            className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm px-6 py-3 rounded-xl transition"
                        >
                            <PlusCircle className="w-4 h-4" />
                            <span>បង្ហោះការងារ</span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default About;