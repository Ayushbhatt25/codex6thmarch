import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const plans = [
  {
    name: 'Starter Package',
    badge: 'Best for new brands',
    price: '9,999/-',
    priceTag: 'One time',
    headline: 'WordPress Website',
    points: [
      'Up to 10 custom pages',
      'Responsive design',
      'SEO setup',
      'Engaging content & Google Analytics',
      'E‑commerce ready basics',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Professional Package',
    badge: 'Most popular',
    price: '14,999/-',
    priceTag: 'One time',
    headline: 'Coding, Design & Development',
    points: [
      'Up to 15 pages',
      'CMS (WordPress) integration',
      'Advanced SEO & analytics',
      'Full e‑commerce ready',
      '6 months priority support',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Premium Package',
    badge: 'For serious scale',
    price: 'Custom prices',
    priceTag: 'On request',
    headline: 'Unlimited Pages & Features',
    points: [
      'Full e‑commerce solution',
      'Custom API integrations',
      'Dedicated account manager',
      'Priority 24/7 support',
      'Custom growth roadmap',
    ],
    cta: 'Get a Custom Quote',
  },
];

export default function Pricing() {
  const [active, setActive] = useState(1);
  const [isLight, setIsLight] = useState(() => document.documentElement.classList.contains('theme-light'));

  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setIsLight(root.classList.contains('theme-light'));
    });
    observer.observe(root, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const current = plans[active];

  return (
    <section className="py-24 bg-ink">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.28em] text-accentUppercase mb-4">
            ✶ Best Pricing Plan
          </p>
          <h2 className="text-2xl md:text-4xl font-black text-cream mb-3">
            Transparent & Affordable Web Development Packages
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-sm md:text-base">
            Simple, tiered pricing to suit your needs. Custom quotes available for complex projects.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="flex justify-start md:justify-center gap-4 md:gap-6 mb-10 overflow-x-auto pb-4 no-scrollbar">
            {plans.map((plan, index) => (
              <button
                key={plan.name}
                onClick={() => setActive(index)}
                className={`relative text-sm md:text-base font-semibold pb-2 transition-colors data-[cursor-hover]:cursor-pointer ${active === index
                  ? (isLight ? 'text-[#ef4444]' : 'text-accent')
                  : 'text-cream/50 hover:text-cream'
                  }`}
                data-cursor-hover
              >
                <span className="whitespace-nowrap">{plan.name}</span>
                {active === index && (
                  <motion.div
                    layoutId="pricing-underline"
                    className="absolute left-0 right-0 -bottom-1 h-[3px] rounded-full"
                    style={{
                      background: isLight
                        ? 'linear-gradient(90deg, #ef4444, #f87171, #ef4444)'
                        : 'linear-gradient(90deg, #c8ff00, #82ff00, #c8ff00)'
                    }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -26 }}
              transition={{ duration: 0.45 }}
              className="pricing-card relative overflow-hidden rounded-3xl glass-dark border border-cream/5 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(248,113,113,0.26),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(56,189,248,0.22),transparent_55%)] pointer-events-none" />
              <div className="relative p-7 md:p-8 space-y-7">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
                  <div>
                    <div className="pricing-pill inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 border border-cream/10 text-[11px] uppercase tracking-wide text-cream/60 mb-4 w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      {current.badge}
                    </div>
                    <p className="text-xs text-cream/50 mb-1">{current.priceTag}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl md:text-4xl font-black text-cream">{current.price}</span>
                    </div>
                  </div>
                  <div className="pricing-headline inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/40 text-xs text-accent tracking-wide self-start md:self-center font-semibold">
                    {current.headline}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-cream/40 uppercase tracking-[0.18em] border-y border-cream/10 py-4 gap-4">
                  <span>Project Timeline</span>
                  <span>Quality Focused</span>
                  <span>One Time Setup</span>
                </div>

                <div className="space-y-4">
                  {current.points.map((point) => (
                    <div key={point} className="flex items-start gap-3 text-sm">
                      <div className="mt-1 w-2 h-2 rounded-full bg-gradient-to-b from-accent to-fuchsia-400 shadow-[0_0_18px_rgba(244,114,182,0.55)]" />
                      <p className="text-cream/80">{point}</p>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={
                    isLight
                      ? { scale: 1.03, y: -1, background: 'linear-gradient(90deg, #dc2626, #f87171)' }
                      : { scale: 1.03, y: -1, background: 'linear-gradient(90deg, #b3e600, #82ff00)' }
                  }
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full text-ink font-semibold text-sm py-3 shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
                  style={{
                    background: isLight
                      ? 'linear-gradient(90deg, #ef4444, #f87171)'
                      : 'linear-gradient(90deg, #c8ff00, #82ff00)'
                  }}
                  data-cursor-hover
                >
                  {current.cta}
                  <span className="text-lg">↗</span>
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

