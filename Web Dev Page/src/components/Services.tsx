import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, ShoppingCart, AppWindow, Palette, TrendingUp, ArrowUpRight } from 'lucide-react';

const services = [
    { num: '01', title: 'Custom Website Development', desc: 'Bespoke websites built from scratch to match your unique brand identity and goals.', icon: Code2, link: '#' },
    { num: '02', title: 'E-commerce Development', desc: 'High-converting online stores engineered for maximum performance and sales.', icon: ShoppingCart, link: '#' },
    { num: '03', title: 'Web App Development', desc: 'Complex, scalable web applications solving real business problems.', icon: AppWindow, link: '#' },
    { num: '04', title: 'UI/UX Design', desc: 'Intuitive, stunning interfaces that keep users engaged and delighted.', icon: Palette, link: '#' },
    { num: '05', title: 'Website Optimization', desc: 'Lightning-fast load times and perfect technical SEO for your existing site.', icon: TrendingUp, link: '#' },
];

export default function Services() {
    const [isLight, setIsLight] = useState(() => document.documentElement.classList.contains('theme-light'));

    useEffect(() => {
        const root = document.documentElement;
        const observer = new MutationObserver(() => {
            setIsLight(root.classList.contains('theme-light'));
        });
        observer.observe(root, { attributes: true });
        return () => observer.disconnect();
    }, []);

    return (
        <section id="services" className="py-16 bg-ink relative overflow-hidden text-white">
            {/* Background elements for creative flair */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-8 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-cream/10">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-8 h-[2px] bg-accent" />
                            <p className="text-accent text-xs font-bold uppercase tracking-[0.3em]">— Capabilities</p>
                        </div>
                        <h2 className="text-3xl md:text-6xl font-black text-white leading-tight tracking-tight">
                            Custom Website Design &<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">Development Services</span>
                        </h2>
                    </div>
                    <p className="text-white/60 max-w-sm md:text-right text-sm md:text-base leading-relaxed mt-6 md:mt-0">
                        We offer end-to-end website development services for businesses, from concept to launch and beyond.
                    </p>
                </div>

                {/* Services List */}
                <div className="flex flex-col gap-3">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-20px" }}
                            transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
                            className="group relative flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 md:p-6 rounded-[1.5rem] border border-cream/5 bg-cream/[0.02] hover:bg-cream/[0.04] hover:border-cream/10 transition-all duration-500 overflow-hidden"
                        >
                            {/* Hover Gradient Background */}
                            <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/[0.03] to-accent/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

                            {/* Left: Icon + text */}
                            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 z-10 w-full lg:w-3/5">
                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <span className="text-xl font-mono font-light text-white/30 group-hover:text-accent/80 transition-colors duration-500 w-10 shrink-0">
                                        {service.num}
                                    </span>
                                    <div className="relative shrink-0">
                                        <div className="absolute inset-0 rounded-xl bg-accent blur-md opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                                        <div className="relative w-12 h-12 rounded-xl border border-cream/10 bg-inkMid flex items-center justify-center text-white/80 group-hover:text-accent group-hover:border-accent/40 shadow-lg transition-all duration-500">
                                            <service.icon className="w-6 h-6" />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1.5 group-hover:text-accent transition-colors duration-300">
                                        {service.title}
                                    </h3>
                                    <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-xl group-hover:text-white transition-colors duration-300">
                                        {service.desc}
                                    </p>
                                </div>
                            </div>

                            {/* Right: Tags + arrow */}
                            <div className="flex items-center gap-3 z-10 mt-4 lg:mt-0 flex-wrap lg:justify-end">
                                <button
                                    onClick={(e) => e.stopPropagation()}
                                    className="px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border border-cream/20 bg-ink text-white/90 hover:text-ink transition-all duration-300 cursor-pointer focus:outline-none"
                                    onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                                        e.currentTarget.style.backgroundColor = isLight ? '#ef4444' : '#c8ff00';
                                        e.currentTarget.style.borderColor = isLight ? '#ef4444' : '#c8ff00';
                                    }}
                                    onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                                        e.currentTarget.style.backgroundColor = '#0a0a0a';
                                        e.currentTarget.style.borderColor = 'rgba(245, 240, 232, 0.2)';
                                    }}
                                >
                                    Creative
                                </button>
                                <button
                                    onClick={(e) => e.stopPropagation()}
                                    className="px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border border-cream/20 bg-ink text-white/90 hover:text-ink transition-all duration-300 cursor-pointer focus:outline-none"
                                    onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                                        e.currentTarget.style.backgroundColor = isLight ? '#ef4444' : '#c8ff00';
                                        e.currentTarget.style.borderColor = isLight ? '#ef4444' : '#c8ff00';
                                    }}
                                    onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                                        e.currentTarget.style.backgroundColor = '#0a0a0a';
                                        e.currentTarget.style.borderColor = 'rgba(245, 240, 232, 0.2)';
                                    }}
                                >
                                    Strategy
                                </button>
                                <motion.a
                                    whileHover={{
                                        backgroundColor: isLight ? '#ef4444' : '#c8ff00',
                                        borderColor: isLight ? '#ef4444' : '#c8ff00',
                                        scale: 1.1
                                    }}
                                    href={service.link}
                                    className="w-10 h-10 rounded-full border border-cream/10 bg-inkMid/50 flex items-center justify-center transition-all duration-500 ml-1 shadow-md"
                                >
                                    <ArrowUpRight className="w-5 h-5 text-white/80 group-hover:text-ink group-hover:rotate-45 transition-all duration-300" />
                                </motion.a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
