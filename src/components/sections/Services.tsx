import { Trash2, AlertOctagon, ShieldCheck } from 'lucide-react';

const services = [
    {
        icon: Trash2,
        title: "הסרת תוכן",
        description: "הסרה מהירה של תוכן פוגעני, הדלפות פרטיות והפרת זכויות יוצרים מרשתות חברתיות והרשת האפלה.",
        color: "text-red-500"
    },
    {
        icon: AlertOctagon,
        title: "ניהול מוניטין",
        description: "נטרול תוצאות חיפוש שליליות, מתקפות ביקורות (Review Bombing) וכתבות הכפשה. השב את השליטה על שמך.",
        color: "text-orange-500"
    },
    {
        icon: ShieldCheck,
        title: "ניהול משברים",
        description: "קצין מקרה צמוד 24/7 לאירועים בפרופיל גבוה. אסטרטגיות בלימה מיידיות לאישי ציבור ועסקים.",
        color: "text-blue-500"
    }
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-white dark:bg-navy-900 border-t border-slate-200 dark:border-navy-800">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-sans text-navy-900 dark:text-white">
                        יכולות מבצעיות
                    </h2>
                    <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                        אנו מפעילים אמצעים משפטיים וטכנולוגיים לנטרול איומים דיגיטליים.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {services.map((service, index) => (
                        <div key={index} className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-8 hover:border-navy-500 transition-all dark:border-navy-700 dark:bg-navy-800">
                            <div className="absolute top-0 right-0 w-1 h-full bg-slate-200 group-hover:bg-action-red transition-all"></div>
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 dark:bg-navy-900">
                                <service.icon className={`h-6 w-6 ${service.color}`} />
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-navy-900 dark:text-white">{service.title}</h3>
                            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
