import { motion } from 'motion/react';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
}

export default function Footer({ isDark }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'Website Design', href: '#services' },
    { name: 'Search Engine Optimization', href: '#services' },
    { name: 'Google Performance Ads', href: '#services' },
    { name: 'Social Media Management', href: '#services' },
    { name: 'Creative Brand Design', href: '#services' },
    { name: 'AI Campaign Marketing', href: '#services' },
  ];

  const quickLinks = [
    { name: 'Home/Analytics', href: '#home' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Our Five Phases', href: '#process' },
    { name: 'Market Industries', href: '#industries' },
    { name: 'FAQ Accordion', href: '#faq' },
  ];

  const handleLinkClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      className={`border-t transition-colors duration-300 relative ${
        isDark ? 'bg-[#040914] text-white border-white/5' : 'bg-[#0B1F42] text-white border-brand-primary/10'
      }`}
    >
      {/* Decorative radial blur overlay */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 text-left">
          {/* Column 1: Brand Pitch */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-black tracking-wider text-white">
                PRIMA<span className="text-brand-secondary"> DESIGNING</span>
              </span>
              <span className="h-2 w-2 rounded-full bg-brand-secondary animate-pulse" />
            </div>

            <p className="text-xs sm:text-sm text-white leading-relaxed">
              We engineer high-fidelity, responsive platforms and manage revenue-producing search engine campaigns for ambitious brands across USA, Canada, UK, and Australia. Let’s scale your digital traffic organically.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: <Facebook className="h-4.5 w-4.5" />, href: 'https://facebook.com', label: 'Facebook' },
                { icon: <Instagram className="h-4.5 w-4.5" />, href: 'https://instagram.com', label: 'Instagram' },
                { icon: <Linkedin className="h-4.5 w-4.5" />, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: <Twitter className="h-4.5 w-4.5" />, href: 'https://twitter.com', label: 'Twitter' },
              ].map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white/5 border border-white/10 hover:border-brand-secondary hover:bg-brand-secondary hover:text-white text-white rounded-lg transition-all duration-300"
                  aria-label={soc.label}
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold tracking-widest text-brand-secondary uppercase">
              SERVICES OFFERED
            </h4>
            <ul className="space-y-3.5">
              {services.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className="text-xs sm:text-sm text-white hover:text-brand-secondary transition"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-extrabold tracking-widest text-brand-secondary uppercase">
              RESOURCES
            </h4>
            <ul className="space-y-3.5">
              {quickLinks.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className="text-xs sm:text-sm text-white hover:text-brand-secondary transition"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Locations */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold tracking-widest text-brand-secondary uppercase">
              CONTACT INFORMATION
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm text-white">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-brand-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block font-bold text-white">Advisor Mail:</span>
                  <span className="text-white">jessica@prima-designing.com</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block font-bold text-white">Office Address:</span>
                  <span className="text-white">Maryland USA</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright and compliance */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white font-medium">
          <p>© {currentYear} PRIMA DESIGNING. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-brand-secondary transition">Privacy Policy</a>
            <a href="#services" className="hover:text-brand-secondary transition">Terms of Service</a>
            <span className="flex items-center gap-1 text-green-500 font-bold">
              <ShieldCheck className="h-4.5 w-4.5" />
              Crawl Indexed SSL
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
