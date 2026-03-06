import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';


const portfolioItems = [
    { title: 'Creative Team', category: 'Web Design', image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/pro1.jpg' },
    { title: 'Power of Influencer', category: 'E-commerce', image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/pro2.jpg' },
    { title: 'Digital Marketing', category: 'Landing Page', image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/pro3.jpg' },
    { title: 'Creative Designers', category: 'Web App', image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/pro4.jpg' },
    { title: 'Web Analytics', category: 'Dashboard', image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/pro5.jpg' },
];

export default function Portfolio() {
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
        <section id="portfolio" className="py-24 bg-ink">
            <div className="container mx-auto px-6 md:px-12">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-cream/10">
                    <div>
                        <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-3">— Our Work</p>
                        <h2 className="text-5xl md:text-6xl font-black text-cream">Recent Projects</h2>
                    </div>
                    <button
                        className="mt-4 md:mt-0 text-sm uppercase tracking-widest transition-colors border-b pb-1"
                        style={{
                            color: isLight ? 'rgba(0,0,0,0.4)' : 'rgba(245,240,232,0.4)',
                            borderColor: isLight ? 'rgba(0,0,0,0.1)' : 'rgba(245,240,232,0.1)'
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.color = isLight ? '#ef4444' : '#c8ff00';
                            e.currentTarget.style.borderColor = isLight ? '#ef4444' : '#c8ff00';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.color = isLight ? 'rgba(0,0,0,0.4)' : 'rgba(245,240,232,0.4)';
                            e.currentTarget.style.borderColor = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(245,240,232,0.1)';
                        }}
                    >
                        View All Projects →
                    </button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {portfolioItems.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ delay: i * 0.08, duration: 0.5 }}
                            className="relative group rounded-xl overflow-hidden cursor-pointer aspect-[4/3]"

                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-ink/50 group-hover:bg-ink/20 transition-colors duration-500" />

                            {/* Top left category */}
                            <div className="absolute top-4 left-4">
                                <span className="text-xs font-bold text-cream/60 uppercase tracking-widest border border-cream/20 rounded px-2 py-1 backdrop-blur-sm bg-ink/40">
                                    {item.category}
                                </span>
                            </div>

                            {/* Bottom info */}
                            <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                <h3 className="text-lg font-bold text-cream">{item.title}</h3>
                                <div className="flex items-center gap-2 mt-2 text-accent text-sm">
                                    View Project <ExternalLink className="w-3.5 h-3.5" />
                                </div>
                            </div>
                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    );
}
