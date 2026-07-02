import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { FaqItem } from '../types';

interface FAQProps {
  isDark: boolean;
}

export default function FAQ({ isDark }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const faqs: FaqItem[] = [
    {
      id: 'faq-1',
      question: 'How long does a custom web design and SEO setup take?',
      answer: 'Typically, a custom high-performance website design coupled with comprehensive technical SEO integration spans 4 to 6 weeks. This includes detailed crawl audit sweeps, schema injection, mobile responsiveness checks, and fast CDN setups.',
    },
    {
      id: 'faq-2',
      question: 'Do you work with businesses outside the United States?',
      answer: 'Yes. PRIMA DESIGNING is proudly based in the USA, but we regularly orchestrate search, branding, and Google Ads campaigns for partner enterprises across Canada, the United Kingdom, and Australia.',
    },
    {
      id: 'faq-3',
      question: 'What is "AI Marketing" and how does it benefit my campaign?',
      answer: 'Our AI Marketing modules automate repetitive tasks. This includes generating high-relevance search content drafts, training custom-made customer service Chatbots to handle appointment inquiries, and executing automated workflows that sync lead logs to your CRM.',
    },
    {
      id: 'faq-4',
      question: 'How do you guarantee transparent ROI tracking?',
      answer: 'We configure complete ad attribution models and link organic keyword ranks to Google Analytics, Search Console, and customized CRM lead channels. You will receive a weekly, itemized report detailing ad spends, keyword ranks, and exact cost-per-lead (CPL) statistics.',
    },
    {
      id: 'faq-5',
      question: 'Are your designs optimized for Core Web Vitals and Google PageSpeed?',
      answer: 'Absolutely. We do not use bloated visual builders that drag down performance. All codebases are engineered using clean component rendering, optimized vector files, responsive image scaling, and fast CDN routing to exceed PageSpeed scores of 90+ on both mobile and desktop.',
    },
  ];

  return (
    <section
      id="faq"
      className={`py-24 border-t transition-colors duration-300 relative ${
        isDark ? 'bg-brand-dark/95 text-white border-white/5' : 'bg-[#F8FAFC] text-brand-primary border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Graphic Accent */}
          <div className="lg:col-span-5 text-left">
            <span className={`text-sm font-bold uppercase tracking-widest block mb-3 ${
              isDark ? 'text-white' : 'text-brand-secondary'
            }`}>
              Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white">
              Frequently Asked Questions
            </h2>
            <p className={`text-base mb-8 ${isDark ? 'text-white' : 'text-slate-600'}`}>
              Have questions about our deployment standards, search indexing strategies, or billing? Explore our core answers or reach out for a custom strategy audit call.
            </p>

            <div className={`p-6 rounded-2xl border flex gap-4 items-center ${
              isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 shadow-md'
            }`}>
              <Sparkles className="h-10 w-10 text-brand-secondary flex-shrink-0 animate-pulse" />
              <div>
                <h4 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-800'}`}>Need direct assistance?</h4>
                <p className={`text-xs ${isDark ? 'text-white' : 'text-slate-500'}`}>
                  Our technical directors are available for custom 1-on-1 consultations.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Accordion elements */}
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? isDark
                        ? 'bg-slate-900 border-brand-secondary shadow-lg text-white'
                        : 'bg-white border-brand-secondary shadow-md'
                      : isDark
                      ? 'bg-white/5 border-white/5 hover:border-white/15 text-white'
                      : 'bg-white border-slate-200/60 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className={`text-sm sm:text-base font-bold tracking-tight ${
                      isDark ? 'text-white' : 'text-slate-800'
                    }`}>
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-brand-secondary transition-transform duration-300 flex-shrink-0 ml-4 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-5">
                          <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-white' : 'text-slate-600'}`}>
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
