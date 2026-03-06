import { motion } from 'framer-motion';
import { Search, FileText, Paintbrush, Code2, Rocket } from 'lucide-react';

const steps = [
    {
        num: '01',
        title: 'Discovery',
        desc: 'Deep-dive into your business goals, audience, and competitive landscape.',
        icon: Search,
        colorClass: 'text-blue-400',
        bgClass: 'bg-blue-500/10',
        borderClass: 'group-hover:border-blue-500/40',
        glowClass: 'group-hover:bg-blue-500/20'
    },
    {
        num: '02',
        title: 'Planning',
        desc: 'A detailed project roadmap and technical blueprint, every milestone crystal clear.',
        icon: FileText,
        colorClass: 'text-purple-400',
        bgClass: 'bg-purple-500/10',
        borderClass: 'group-hover:border-purple-500/40',
        glowClass: 'group-hover:bg-purple-500/20'
    },
    {
        num: '03',
        title: 'Design Phase',
        desc: 'High-fidelity wireframes and visual designs refined through iterative feedback.',
        icon: Paintbrush,
        colorClass: 'text-pink-400',
        bgClass: 'bg-pink-500/10',
        borderClass: 'group-hover:border-pink-500/40',
        glowClass: 'group-hover:bg-pink-500/20'
    },
    {
        num: '04',
        title: 'Development',
        desc: 'Clean, scalable, secure code engineered by our expert team.',
        icon: Code2,
        colorClass: 'text-emerald-400',
        bgClass: 'bg-emerald-500/10',
        borderClass: 'group-hover:border-emerald-500/40',
        glowClass: 'group-hover:bg-emerald-500/20'
    },
    {
        num: '05',
        title: 'Launch',
        desc: 'Thorough QA and smooth zero-downtime deployment. Then we celebrate.',
        icon: Rocket,
        colorClass: 'text-amber-400',
        bgClass: 'bg-amber-500/10',
        borderClass: 'group-hover:border-amber-500/40',
        glowClass: 'group-hover:bg-amber-500/20'
    },
];

export default function Process() {
    return (
        <section id="process" className="py-24 bg-inkMid">
            <div className="container mx-auto px-6 md:px-12">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">

                    {/* Left Side - Process Logic/Steps */}
                    <div className="flex flex-col h-full">
                        {/* Header */}
                        <div className="mb-12 pb-8 border-b border-cream/10">
                            <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-3">— How We Work</p>
                            <h2 className="text-5xl md:text-6xl font-black text-cream">Our Process</h2>
                        </div>

                        {/* Steps as interactive vertical timeline */}
                        <div className="space-y-0 relative flex-1">
                            {steps.map((step, i) => {
                                const Icon = step.icon;
                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                        className="group relative flex flex-col md:flex-row items-start gap-6 py-6 px-4 -mx-4 rounded-3xl cursor-pointer hover:bg-cream/[0.02] border border-transparent hover:border-cream/5 transition-all w-full"
                                        data-cursor-hover
                                    >
                                        <div className="flex items-center gap-6 w-full md:w-auto shrink-0">
                                            {/* Step num */}
                                            <span className={`text-cream/15 text-5xl font-black font-mono transition-colors duration-500 ${step.colorClass.replace('text-', 'group-hover:text-').replace('-400', '-500/40')}`}>
                                                {step.num}
                                            </span>

                                            {/* Icon bubble */}
                                            <motion.div
                                                className={`relative w-14 h-14 shrink-0 rounded-2xl border border-cream/15 flex items-center justify-center bg-ink/40 transition-all duration-500 shadow-lg ${step.borderClass} ${step.glowClass}`}
                                                whileHover={{ scale: 1.05 }}
                                                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                                            >
                                                <div className={`absolute inset-0 rounded-2xl blur-md opacity-0 group-hover:opacity-30 transition-opacity duration-500 ${step.bgClass.replace('/10', '')}`} />
                                                <Icon className={`w-6 h-6 text-cream/40 transition-colors duration-500 group-hover:${step.colorClass} relative z-10`} />
                                            </motion.div>
                                        </div>

                                        {/* Text & expanding panel */}
                                        <div className="flex-1 mt-2 md:mt-0">
                                            <div className="flex items-center justify-between gap-3 mb-2">
                                                <h3 className="text-xl md:text-2xl font-bold text-cream group-hover:text-white transition-colors">
                                                    {step.title}
                                                </h3>
                                                <span className={`hidden md:inline-block text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full border border-cream/10 text-cream/30 transition-colors duration-500 ${step.borderClass.replace('group-hover:', 'group-hover:bg-transparent group-hover:')} ${step.colorClass.replace('text-', 'group-hover:text-')}`}>
                                                    Step {step.num}
                                                </span>
                                            </div>

                                            <motion.div
                                                initial={false}
                                                animate={{ height: 'auto', opacity: 1, marginTop: 8 }}
                                                transition={{ duration: 0.25 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="text-cream/60 text-sm md:text-base leading-relaxed group-hover:text-cream/80 transition-colors">
                                                    {step.desc}
                                                </p>
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Side - Image stretched to fill height */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative w-full h-[500px] lg:h-auto rounded-3xl overflow-hidden shadow-2xl mt-12 lg:mt-0 group"
                    >
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-accent/20 blur-[80px] opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none" />

                        <img
                            src="https://codexconquer.com/wp-content/uploads/2023/09/hero-8-img-1.png"
                            alt="Process Workflow"
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-in-out"
                        />

                        {/* Overlay gradient for premium feel */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-ink/60 via-ink/10 to-transparent pointer-events-none" />

                        <div className="absolute inset-0 border border-cream/10 rounded-3xl pointer-events-none" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
