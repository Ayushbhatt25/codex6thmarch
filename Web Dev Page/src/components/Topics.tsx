import { motion } from 'framer-motion';

const topics = [
    {
        label: 'Web Design',
        brand: { text: 'group-hover:text-pink-400', border: 'group-hover:border-pink-500/50', shadow: 'group-hover:shadow-[0_0_35px_rgba(236,72,153,0.35)]', bg: 'group-hover:bg-pink-500/10' }
    },
    {
        label: 'HTML 5',
        brand: { text: 'group-hover:text-orange-500', border: 'group-hover:border-orange-500/50', shadow: 'group-hover:shadow-[0_0_35px_rgba(249,115,22,0.35)]', bg: 'group-hover:bg-orange-500/10' }
    },
    {
        label: 'WordPress',
        brand: { text: 'group-hover:text-blue-300', border: 'group-hover:border-blue-400/50', shadow: 'group-hover:shadow-[0_0_35px_rgba(96,165,250,0.35)]', bg: 'group-hover:bg-blue-400/10' }
    },
    {
        label: 'React',
        brand: { text: 'group-hover:text-cyan-400', border: 'group-hover:border-cyan-400/50', shadow: 'group-hover:shadow-[0_0_35px_rgba(34,211,238,0.35)]', bg: 'group-hover:bg-cyan-400/10' }
    },
    {
        label: 'CSS 3',
        brand: { text: 'group-hover:text-blue-500', border: 'group-hover:border-blue-500/50', shadow: 'group-hover:shadow-[0_0_35px_rgba(59,130,246,0.35)]', bg: 'group-hover:bg-blue-500/10' }
    },
    {
        label: 'JavaScript',
        brand: { text: 'group-hover:text-yellow-400', border: 'group-hover:border-yellow-400/50', shadow: 'group-hover:shadow-[0_0_35px_rgba(250,204,21,0.35)]', bg: 'group-hover:bg-yellow-400/10' }
    },
];

function TopicIcon({ label }: { label: string }) {
    const iconMap: Record<string, string> = {
        'HTML 5': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
        'CSS 3': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
        'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
        'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
        'WordPress': 'https://upload.wikimedia.org/wikipedia/commons/9/98/WordPress_blue_logo.svg',
        'Web Design': 'https://cdn-icons-png.flaticon.com/512/1162/1162456.png'
    };

    const logoUrl = iconMap[label] || iconMap['Web Design'];

    return (
        <img
            src={logoUrl}
            alt={label}
            className={`${label === 'React' ? 'w-16 h-16' : 'w-12 h-12'} object-contain transition-transform duration-500 group-hover:scale-110`}
        />
    );
}

export default function Topics() {
    return (
        <section className="py-24 bg-ink">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-xs font-semibold tracking-[0.28em] text-accent uppercase mb-3">
                        Topics
                    </p>
                    <h2 className="text-3xl md:text-5xl font-black text-cream leading-tight">
                        Topics Will Enhance<br />
                        <span className="text-white/60">Your Skills</span>
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-6xl mx-auto flex flex-wrap justify-center gap-6 sm:gap-10"
                >
                    {topics.map((topic, index) => (
                        <motion.div
                            key={topic.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            className={`group flex flex-col items-center justify-center text-cream/30 ${topic.brand.text} transition-colors duration-500 cursor-pointer w-[140px] md:w-[160px]`}
                            data-cursor-hover
                        >
                            <div className={`relative w-28 h-28 md:w-32 md:h-32 mb-5 rounded-3xl border border-cream/10 bg-inkMid flex items-center justify-center shadow-lg transition-all duration-500 ${topic.brand.border} ${topic.brand.shadow} ${topic.brand.bg}`}>
                                <TopicIcon label={topic.label} />
                            </div>
                            <span className="text-xs md:text-sm font-bold tracking-[0.15em] uppercase transition-colors duration-500">
                                {topic.label}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

