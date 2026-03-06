import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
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
        <section className="py-24 bg-ink">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-stretch rounded-2xl overflow-hidden border border-cream/10 bg-inkMid"
                >
                    {/* Left image side */}
                    <div className="relative h-64 md:h-auto bg-black">
                        <img
                            src="/contact.jpg.webp"
                            alt="Modern studio"
                            className="w-full h-full object-cover object-center"
                        />
                        <div className="contact-image-overlay absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                        <div className="absolute bottom-5 left-6 text-xs tracking-[0.28em] uppercase text-cream/60">
                            Get in touch
                        </div>
                    </div>

                    {/* Right form side */}
                    <div className="contact-panel bg-ink px-6 py-8 md:px-10 md:py-10 flex flex-col justify-center">
                        <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-3">
                            Contact Us
                        </p>
                        <h3 className="text-3xl md:text-4xl font-black text-cream mb-3">
                            Let&apos;s talk about<br />your project
                        </h3>
                        <p className="text-cream/45 text-sm md:text-base mb-6">
                            Fill out the form and our team will get back to you within 24 hours.
                        </p>

                        <div className="flex flex-wrap gap-4 text-xs text-cream/50 mb-6">
                            <div className="inline-flex items-center gap-2">
                                <Mail className="w-4 h-4 text-accent" />
                                <span>hello@codexconquer.com</span>
                            </div>
                            <div className="inline-flex items-center gap-2">
                                <Phone className="w-4 h-4 text-accent" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="inline-flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-accent" />
                                <span>Remote • Worldwide</span>
                            </div>
                        </div>

                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1 text-sm">
                                    <label className="text-cream/60">
                                        First Name <span className="text-accent">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="bg-transparent border border-cream/20 rounded-md px-3 py-2 text-cream text-sm focus:outline-none focus:border-accent/80"
                                        placeholder="John"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 text-sm">
                                    <label className="text-cream/60">
                                        Last Name <span className="text-accent">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="bg-transparent border border-cream/20 rounded-md px-3 py-2 text-cream text-sm focus:outline-none focus:border-accent/80"
                                        placeholder="Doe"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col gap-1 text-sm">
                                <label className="text-cream/60">
                                    Email <span className="text-accent">*</span>
                                </label>
                                <input
                                    type="email"
                                    className="bg-transparent border border-cream/20 rounded-md px-3 py-2 text-cream text-sm focus:outline-none focus:border-accent/80"
                                    placeholder="you@example.com"
                                />
                            </div>
                            <div className="flex flex-col gap-1 text-sm">
                                <label className="text-cream/60">
                                    Message <span className="text-accent">*</span>
                                </label>
                                <textarea
                                    rows={4}
                                    className="bg-transparent border border-cream/20 rounded-md px-3 py-2 text-cream text-sm focus:outline-none focus:border-accent/80 resize-none"
                                    placeholder="Tell us about your project..."
                                />
                            </div>

                            <motion.button
                                type="submit"
                                whileHover={
                                    isLight
                                        ? { scale: 1.02, y: -1, backgroundColor: '#dc2626' }
                                        : { scale: 1.02, y: -1, backgroundColor: '#b3e600' }
                                }
                                whileTap={{ scale: 0.97 }}
                                className="mt-2 inline-flex items-center justify-center rounded-md bg-accent text-ink font-semibold text-sm px-6 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.6)] transition-colors"
                                data-cursor-hover
                            >
                                Send Message
                            </motion.button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

