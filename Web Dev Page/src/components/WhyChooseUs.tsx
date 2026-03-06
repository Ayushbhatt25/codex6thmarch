import { motion } from 'framer-motion';
import { Zap, Search, Layers, ShieldCheck } from 'lucide-react';

const features = [
    { title: 'Blazing Fast Performance', desc: 'Sub-second load times, optimized for Core Web Vitals and user retention.', icon: Zap, pct: 98 },
    { title: 'SEO Engineered', desc: 'Structured for Google to rank your site faster than your competitors.', icon: Search, pct: 95 },
    { title: 'Scalable Architecture', desc: 'Modern tech stacks built to handle thousands of concurrent users.', icon: Layers, pct: 100 },
    { title: 'Enterprise Security', desc: 'Hardened against vulnerabilities so your business stays protected.', icon: ShieldCheck, pct: 99 },
];

export default function WhyChooseUs() {
    return (
        <section className="py-24 bg-inkMid">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Left */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.7 }}
                    >
                        <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4">— Why Us</p>
                        <h2 className="text-3xl md:text-6xl font-black text-cream leading-tight mb-8">
                            Why Businesses<br />Choose<br />
                            <span className="text-gradient">CodeXConquer</span>
                        </h2>
                        <p className="text-cream/40 text-base leading-relaxed mb-12">
                            We don't just write code — we architect solutions. Deep technical expertise meets world-class design.
                        </p>

                        <div className="grid md:grid-cols-2 gap-6">
                            {features.map((f, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    className="glass-dark rounded-xl p-5 border border-cream/10 flex flex-col gap-3"
                                >
                                    <div className="flex items-center gap-3">
                                        <f.icon className="w-5 h-5 text-accent" />
                                        <h4 className="font-semibold text-cream text-sm uppercase tracking-wide">{f.title}</h4>
                                    </div>
                                    <p className="text-cream/40 text-xs leading-relaxed">{f.desc}</p>
                                    <div className="mt-auto w-full space-y-2">
                                        <div className="flex items-center justify-between text-[11px] text-cream/40 uppercase tracking-wide">
                                            <span>Status</span>
                                            <span className="text-accent font-bold text-xs">{f.pct}%</span>
                                        </div>
                                        <div className="h-1.5 w-full rounded-full bg-cream/5 overflow-hidden relative">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${f.pct}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                                                className="h-full rounded-full bg-gradient-to-r from-accent via-lime-300 to-accent/70 shadow-[0_0_18px_rgba(190,242,100,0.55)]"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative h-[350px] md:h-[560px] rounded-2xl overflow-hidden"
                    >
                        <img
                            src="https://codexconquer.com/wp-content/uploads/2023/09/choose-2-img-1.png"
                            alt="Process workflow illustration"
                            className="w-full h-full object-cover transition-all duration-700 "
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />

                        {/* Floating badge */}
                        <motion.div
                            animate={{ y: [-8, 8, -8] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute bottom-8 left-8 glass-dark rounded-xl px-5 py-4 border border-cream/10"
                        >
                            <div className="text-xs text-cream/40 uppercase tracking-wider mb-1">Satisfied Clients</div>
                            <div className="text-3xl font-black text-accent">150+</div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
