import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Laptop,
  Search,
  Megaphone,
  Share2,
  Award,
  Cpu,
  CheckCircle,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServicesProps {
  isDark: boolean;
  onOpenConsultation: () => void;
}

export default function Services({ isDark, onOpenConsultation }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const services: ServiceItem[] = [
    {
      id: 'web-design',
      category: 'Website Design',
      description: 'Stunning, blazing-fast, and secure custom-crafted websites optimized for high conversion rates.',
      iconName: 'Laptop',
      details: ['WordPress', 'Shopify', 'WooCommerce', 'Magento', 'Custom Websites'],
      gradient: 'from-blue-600 to-cyan-500',
    },
    {
      id: 'seo',
      category: 'SEO',
      description: 'Dominate organic search results and outrank competitors with our cutting-edge semantic search frameworks.',
      iconName: 'Search',
      details: ['Local SEO', 'National SEO', 'AI SEO', 'Technical SEO', 'Content Marketing'],
      gradient: 'from-orange-500 to-amber-500',
    },
    {
      id: 'google-ads',
      category: 'Google Ads',
      description: 'High-intent client acquisition campaigns optimized continuously for positive return on ad spend.',
      iconName: 'Megaphone',
      details: ['Search Ads', 'Shopping Ads', 'Display Ads', 'Performance Max', 'Remarketing'],
      gradient: 'from-indigo-600 to-purple-500',
    },
    {
      id: 'social-media',
      category: 'Social Media',
      description: 'Engaging storytelling and campaign planning to scale your social communities and brand influence.',
      iconName: 'Share2',
      details: ['Facebook', 'Instagram', 'LinkedIn', 'TikTok', 'Pinterest'],
      gradient: 'from-pink-600 to-rose-500',
    },
    {
      id: 'branding',
      category: 'Branding',
      description: 'Premium visual brand assets that speak authority, loyalty, and modern luxury design standards.',
      iconName: 'Award',
      details: ['Logo Design', 'Business Cards', 'Flyers', 'Brochures', 'Packaging'],
      gradient: 'from-teal-600 to-emerald-500',
    },
    {
      id: 'ai-marketing',
      category: 'AI Marketing',
      description: 'Future-proof automation and generation systems driving high-velocity growth and operations.',
      iconName: 'Cpu',
      details: ['AI Videos', 'AI Images', 'AI Chatbots', 'AI Automation', 'AI Content'],
      gradient: 'from-violet-600 to-fuchsia-500',
    },
  ];

  const categories = ['all', 'Website Design', 'SEO', 'Google Ads', 'Social Media', 'Branding', 'AI Marketing'];

  const filteredServices =
    activeCategory === 'all' ? services : services.filter((s) => s.category === activeCategory);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Laptop':
        return <Laptop className="h-6 w-6" />;
      case 'Search':
        return <Search className="h-6 w-6" />;
      case 'Megaphone':
        return <Megaphone className="h-6 w-6" />;
      case 'Share2':
        return <Share2 className="h-6 w-6" />;
      case 'Award':
        return <Award className="h-6 w-6" />;
      case 'Cpu':
        return <Cpu className="h-6 w-6" />;
      default:
        return <Laptop className="h-6 w-6" />;
    }
  };

  return (
    <section
      id="services"
      className={`py-24 transition-colors duration-300 relative ${
        isDark ? 'bg-brand-dark text-white' : 'bg-brand-bg-light text-brand-primary'
      }`}
    >
      {/* Decorative Radial Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-tr from-blue-500/5 to-brand-secondary/5 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-sm font-bold uppercase tracking-widest block mb-3 ${
            isDark ? 'text-white' : 'text-brand-secondary'
          }`}>Our Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Custom High-Growth Digital Solutions
          </h2>
          <p className={`text-base ${isDark ? 'text-white' : 'text-slate-600'}`}>
            Explore our professional digital services. We construct conversion-focused websites, execute search dominance frameworks, and power AI automation designed exclusively for ROI.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 border ${
                activeCategory === cat
                  ? 'bg-gradient-orange border-brand-secondary text-white shadow-md'
                  : isDark
                  ? 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white'
                  : 'bg-white border-slate-200 text-brand-primary hover:bg-brand-primary/5'
              }`}
            >
              {cat === 'all' ? 'All Services' : cat}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                layout
                id={`service-card-${service.id}`}
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                className={`rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl h-full border ${
                  isDark
                    ? 'glass-card border-white/10 bg-slate-900/40 hover:bg-slate-900/70 hover:border-brand-secondary/40'
                    : 'glass-card-light border-slate-200/60 bg-white hover:border-brand-secondary/40'
                }`}
              >
                <div>
                  {/* Card Header & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`p-3.5 rounded-xl text-white bg-gradient-to-br ${service.gradient} shadow-md`}>
                      {getIcon(service.iconName)}
                    </div>
                    <span className="text-[10px] text-brand-secondary font-extrabold uppercase tracking-widest bg-brand-secondary/10 px-2.5 py-1 rounded-full">
                      PRIMA BRAND
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold mb-3 tracking-tight">{service.category}</h3>
                  <p className={`text-sm mb-6 leading-relaxed ${isDark ? 'text-white' : 'text-slate-600'}`}>
                    {service.description}
                  </p>

                  {/* Bullet Sub-Services */}
                  <div className="space-y-2.5 mb-6">
                    <p className="text-[10px] font-bold tracking-widest text-brand-secondary uppercase">
                      INCLUDED SOLUTIONS:
                    </p>
                    {service.details.map((detail, dIndex) => (
                      <div key={dIndex} className="flex items-center gap-2.5">
                        <CheckCircle className="h-4.5 w-4.5 text-brand-secondary flex-shrink-0" />
                        <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-slate-700'}`}>
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-dashed border-gray-700/20 flex items-center justify-between mt-auto">
                  <button
                    onClick={onOpenConsultation}
                    className="group text-sm font-semibold text-brand-secondary flex items-center gap-1.5 transition-all duration-200 hover:gap-2.5"
                  >
                    Learn More / Book
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Sparkles className="h-4 w-4 opacity-30 text-brand-secondary" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Banner callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mt-16 p-8 rounded-2xl border text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 ${
            isDark
              ? 'bg-gradient-brand border-white/10 text-white'
              : 'bg-white border-slate-200 shadow-md text-brand-primary'
          }`}
        >
          <div className="text-left">
            <h4 className="text-lg font-bold mb-1">Need a custom end-to-end framework?</h4>
            <p className={`text-xs sm:text-sm ${isDark ? 'text-white' : 'text-slate-600'}`}>
              We build specialized workflows utilizing Generative AI, cloud scaling, and search marketing.
            </p>
          </div>
          <button
            onClick={onOpenConsultation}
            className="whitespace-nowrap flex items-center gap-2 bg-gradient-orange text-white font-bold text-sm px-6 py-3.5 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Schedule Free Strategy Call
            <ExternalLink className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
