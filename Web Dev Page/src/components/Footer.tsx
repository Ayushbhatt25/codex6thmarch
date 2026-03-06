import { Twitter, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import { useState, useEffect } from 'react';

const services = [
  'Digital Marketing',
  'Web Development',
  'App Development',
  'UI/UX Design',
  'Online Courses',
];

const quickLinks = [
  'Home',
  'About us',
  'Contact Us',
  'Terms & Conditions',
  'Privacy Policy',
  'FAQs',
];

const socialLinks = [
  { Icon: Facebook, label: 'Facebook', href: '#' },
  { Icon: Twitter, label: 'Twitter', href: '#' },
  { Icon: Linkedin, label: 'Linkedin', href: '#' },
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const root = document.documentElement;

    const checkTheme = () => {
      setIsLight(root.classList.contains('theme-light'));
    };

    // Check initially
    checkTheme();

    // Set up a MutationObserver to watch for class changes on the html tag
    const observer = new MutationObserver(checkTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  return (
    <footer
      className="text-white pt-[60px] px-[20px] sm:px-[80px] pb-[30px] w-full border-t border-white/5 transition-colors duration-300"
      style={{ backgroundColor: isLight ? '#03071e' : '#000000' }}
    >
      <div className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[50px] mb-[50px]">
          {/* Column 1 */}
          <div>
            <div className="text-[28px] font-bold mb-[15px]">CodeXConquer</div>
            <p className="text-[#cfcfcf] leading-[1.6] text-[14px]">
              Delivering high-quality, reliable web services built on performance,
              security, and scalability.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <div className="text-[18px] font-semibold mb-[20px]">SERVICES</div>
            <div className="flex flex-col">
              {services.map((s) => (
                <a
                  key={s}
                  href="#"
                  className={`block text-[#ddd] text-[14px] mb-[10px] transition duration-300 hover:pl-[5px] ${isLight ? 'hover:text-red-500' : 'hover:text-accent'
                    }`}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3 */}
          <div>
            <div className="text-[18px] font-semibold mb-[20px]">QUICK LINKS</div>
            <div className="flex flex-col">
              {quickLinks.map((l) => (
                <a
                  key={l}
                  href="#"
                  className={`block text-[#ddd] text-[14px] mb-[10px] transition duration-300 hover:pl-[5px] ${isLight ? 'hover:text-red-500' : 'hover:text-accent'
                    }`}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4 */}
          <div>
            <div className="text-[18px] font-semibold mb-[20px]">SUBSCRIBE</div>
            <p className="text-[#cfcfcf] text-[14px] leading-[1.6] mb-[20px]">
              Stay updated with the latest news, insights, and updates from CodexConquer.
            </p>

            <div className="text-[18px] font-semibold mt-[20px] mb-[20px]">TRENDING SERVICES</div>

            <div className="flex flex-wrap gap-[12px]">
              {/* Elementor */}
              <div
                className="w-[60px] h-[60px] flex items-center justify-center rounded-[10px] transition-colors"
                style={{
                  backgroundColor: isLight ? '#e91e63' : 'rgba(200, 255, 0, 0.1)',
                  color: isLight ? '#ffffff' : '#c8ff00',
                  border: isLight ? 'none' : '1px solid rgba(200, 255, 0, 0.2)'
                }}
              >
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                  <rect x="3" y="3" width="5" height="18" rx="1" />
                  <rect x="10" y="3" width="11" height="5" rx="1" />
                  <rect x="10" y="9.5" width="11" height="5" rx="1" />
                  <rect x="10" y="16" width="11" height="5" rx="1" />
                </svg>
              </div>

              {/* HTML5 */}
              <div
                className="w-[60px] h-[60px] flex items-center justify-center rounded-[10px] transition-colors"
                style={{
                  backgroundColor: isLight ? '#e44d26' : 'rgba(200, 255, 0, 0.1)',
                  color: isLight ? '#ffffff' : '#c8ff00',
                  border: isLight ? 'none' : '1px solid rgba(200, 255, 0, 0.2)'
                }}
              >
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                  <path d="M3 2l1.5 17L12 21l7.5-2L21 2H3zm14.3 5H7.7l.2 2.5h9.2l-.6 6.5L12 17l-4.5-1-.3-3.5h2.4l.2 1.8L12 15l2.2-.7.2-2.8H7.5L7 6.5h10l-.2.5z" />
                </svg>
              </div>

              {/* JavaScript */}
              <div className="w-[60px] h-[60px] flex items-center justify-center rounded-[10px] text-black bg-[#f7df1e]">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                  <path d="M3 3h18v18H3V3zm9.5 13.5c0 1.1.9 1.8 2 1.8 1.2 0 1.9-.6 1.9-1.5 0-1-.6-1.4-1.7-1.9l-.6-.3c-1.7-.7-2.8-1.6-2.8-3.5 0-1.7 1.3-3.1 3.4-3.1 1.5 0 2.5.5 3.3 1.8l-1.8 1.1c-.4-.7-.8-1-1.5-1-.7 0-1.1.4-1.1 1 0 .7.4 1 1.5 1.5l.6.3c2 .9 3.1 1.7 3.1 3.7 0 2.1-1.6 3.2-3.8 3.2-2.1 0-3.5-1-4.2-2.4l1.7-1.7zM8 8.5H6v7c0 1.9-.9 2.5-2.4 2.5-.4 0-.9-.1-1.3-.2L2 19.7c.6.1 1.3.3 2.1.3 2.4 0 3.9-1.2 3.9-3.9V8.5z" />
                </svg>
              </div>

              {/* React */}
              <div className="w-[60px] h-[60px] flex items-center justify-center rounded-[10px] text-black bg-[#61dafb]">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                  <circle cx="12" cy="12" r="2.2" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" fill="none" transform="rotate(60 12 12)" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" fill="none" transform="rotate(120 12 12)" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col sm:flex-row justify-between border-t border-white/20 pt-[25px] mt-[30px] flex-wrap gap-[15px]">
          <div className="flex flex-wrap items-center">
            {socialLinks.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                className={`mr-[30px] mb-3 sm:mb-0 text-white text-[14px] flex items-center decoration-transparent transition-colors ${isLight ? 'hover:text-red-500' : 'hover:text-accent'
                  }`}
              >
                <Icon className="w-5 h-5 mr-[8px]" />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="text-center mt-[25px] text-[14px] text-[#ddd]">
          © 2023-2025 CodexConquer. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
