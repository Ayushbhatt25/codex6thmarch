const words = [
    'Web Development', '·', 'UI/UX Design', '·', 'E-Commerce', '·',
    'Web Apps', '·', 'Performance', '·', 'Branding', '·',
    'Web Development', '·', 'UI/UX Design', '·', 'E-Commerce', '·',
    'Web Apps', '·', 'Performance', '·', 'Branding', '·',
];

export default function Marquee() {
    return (
        <div
            className="marquee-shell py-5 border-y overflow-hidden relative bg-accent dark:bg-accent"
            style={{
                borderColor: 'rgba(255,255,255,0.1)',
            }}
        >
            <div className="marquee-track">
                {words.map((w, i) => (
                    <span
                        key={i}
                        className={`px-5 text-sm font-semibold uppercase tracking-widest whitespace-nowrap ${w === '·' ? 'text-ink/50 theme-light:text-cream/50 text-lg' : 'text-ink theme-light:text-cream font-black'}`}
                    >
                        {w}
                    </span>
                ))}
                {words.map((w, i) => (
                    <span
                        key={`dup-${i}`}
                        className={`px-5 text-sm font-semibold uppercase tracking-widest whitespace-nowrap ${w === '·' ? 'text-ink/50 theme-light:text-cream/50 text-lg' : 'text-ink theme-light:text-cream font-black'}`}
                    >
                        {w}
                    </span>
                ))}
            </div>
        </div>
    );
}
