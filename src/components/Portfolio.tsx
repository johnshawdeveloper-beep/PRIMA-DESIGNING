import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, TrendingUp, ChevronLeft, ChevronRight, CheckCircle, Clock } from 'lucide-react';
import { PortfolioProject } from '../types';

interface PortfolioProps {
  isDark: boolean;
}

export default function Portfolio({ isDark }: PortfolioProps) {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [showAfterState, setShowAfterState] = useState(true);

  const projects: PortfolioProject[] = [
    {
      id: 'case-study-1',
      title: 'Aura Dental Group',
      category: 'Healthcare Local SEO & Custom Design',
      beforeUrl: 'Old slow template, non-responsive. Weekly leads: 3. SEO Position: Page 8.',
      afterUrl: 'Prima custom responsive hub with Local SEO, schema markup, and AI Chatbot. Weekly leads: 48. SEO Position: #1.',
      beforeStats: '3 Leads/wk',
      afterStats: '48 Leads/wk',
      metricLabel: '+1500% Lead Increase',
      description: 'A multi-clinic dental provider in the US looking to scale high-value local appointments (implants, cosmetic surgery) without relies solely on high paid search budgets.',
    },
    {
      id: 'case-study-2',
      title: 'Streamside Real Estate',
      category: 'E-Commerce & High-Conversion Portals',
      beforeUrl: 'Cluttered sluggish WordPress site. Loading: 6.8s. Monthly organic leads: 12. Bounce rate: 74%.',
      afterUrl: 'Custom headless server, automated home-evaluation widgets, localized landing pages. Loading: 1.2s. Leads: 114. Bounce: 21%.',
      beforeStats: '6.8s Load',
      afterStats: '1.2s Load',
      metricLabel: '5.6x Speed & 10x Leads',
      description: 'A fast-growing residential developer across Canada needing a responsive web portal to list premium listings with integrated interactive search, virtual maps, and appointment selectors.',
    },
    {
      id: 'case-study-3',
      title: 'NextGen Manufacturing Corp',
      category: 'B2B SEO & National Google Ads',
      beforeUrl: 'No active Google Ads strategy, outdated brochure site. ROAS: 0.8x. Monthly conversions: 4.',
      afterUrl: 'Performance Max, Search campaigns, custom CRM landing pages. ROAS: 6.4x. Monthly conversions: 38.',
      beforeStats: '0.8x ROAS',
      afterStats: '6.4x ROAS',
      metricLabel: '8x Google Ads ROAS',
      description: 'A nationwide industrial components supplier in the USA requiring a full-funnel digital overhaul to win contract manufacturers and logistics partners on search and LinkedIn.',
    },
  ];

  const handleNext = () => {
    setActiveProjectIndex((prev) => (prev + 1) % projects.length);
    setShowAfterState(true);
  };

  const handlePrev = () => {
    setActiveProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
    setShowAfterState(true);
  };

  const currentProject = projects[activeProjectIndex];

  return (
    <section
      id="portfolio"
      className={`py-24 transition-colors duration-300 border-t ${
        isDark ? 'bg-brand-dark/95 text-white border-white/5' : 'bg-[#F8FAFC] text-brand-primary border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-secondary text-sm font-bold uppercase tracking-widest block mb-3">Case Studies</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Proven Results & Before/After Transformations
          </h2>
          <p className={`text-base ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
            Explore actual case studies of businesses across the US, Canada, and UK that achieved massive organic visibility and advertising ROI through our engineering standards.
          </p>
        </div>

        {/* Interactive Before/After Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Before/After comparative screen */}
          <div className="lg:col-span-6">
            <div className={`p-6 rounded-3xl border ${isDark ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-xl'}`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-gray-400">INTERACTIVE TRANSFORMATION CASE</span>
                {/* Toggles */}
                <div className="flex bg-gray-500/10 p-1 rounded-full border border-white/5">
                  <button
                    onClick={() => setShowAfterState(false)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      !showAfterState
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Before
                  </button>
                  <button
                    onClick={() => setShowAfterState(true)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      showAfterState
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    After Prima
                  </button>
                </div>
              </div>

              {/* Dynamic comparison display */}
              <div className="aspect-[16/10] bg-[#0A1121] rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between text-left border border-white/5">
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-brand-secondary/5 to-transparent rounded-bl-full pointer-events-none" />

                {/* State Tag */}
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase mb-4 tracking-wider ${
                      showAfterState
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}
                  >
                    {showAfterState ? 'ACTIVE HIGH-CONVERTING ARCHITECTURE' : 'OUTDATED SLUGGISH SYSTEM'}
                  </span>

                  <h4 className="text-lg font-bold text-white mb-2">{currentProject.title}</h4>
                  <p className="text-xs text-gray-300 leading-relaxed max-w-md">
                    {showAfterState ? currentProject.afterUrl : currentProject.beforeUrl}
                  </p>
                </div>

                {/* Key Metrics visual widget */}
                <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-semibold uppercase">PRIMARY METRIC</span>
                    <span
                      className={`text-lg sm:text-xl font-black ${
                        showAfterState ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {showAfterState ? currentProject.afterStats : currentProject.beforeStats}
                    </span>
                  </div>

                  {showAfterState && (
                    <div className="text-right">
                      <span className="text-[10px] text-brand-secondary block font-bold uppercase tracking-wider">
                        ROI MULTIPLIER
                      </span>
                      <span className="text-sm font-extrabold text-white bg-brand-secondary/25 px-2.5 py-1 rounded-md border border-brand-secondary/30">
                        {currentProject.metricLabel}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Description and selector buttons */}
          <div className="lg:col-span-6 text-left">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-brand-secondary font-semibold text-xs uppercase tracking-wider bg-brand-secondary/10 px-3 py-1 rounded-full">
                CASE STUDY {activeProjectIndex + 1} OF {projects.length}
              </span>
              <Sparkles className="h-4 w-4 text-brand-secondary animate-pulse" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">{currentProject.title}</h3>
            <p className="text-sm font-semibold text-brand-secondary mb-6">{currentProject.category}</p>

            <p className={`text-sm sm:text-base leading-relaxed mb-8 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
              {currentProject.description}
            </p>

            {/* Strategic Outcomes List */}
            <div className="space-y-3.5 mb-8">
              <div className="flex items-start gap-2.5">
                <CheckCircle className="h-5 w-5 text-brand-secondary flex-shrink-0 mt-0.5" />
                <span className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>
                  Custom semantic SEO structure mapping 150+ transactional keywords.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="h-5 w-5 text-brand-secondary flex-shrink-0 mt-0.5" />
                <span className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>
                  Responsive design testing on 12 desktop, tablet and mobile form-factors.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="h-5 w-5 text-brand-secondary flex-shrink-0 mt-0.5" />
                <span className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>
                  Dedicated Google Ads mapping aligned for maximum crawl optimization.
                </span>
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-700/20">
              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  className={`p-3 rounded-xl border transition-all ${
                    isDark ? 'border-white/10 hover:bg-white/5 text-white' : 'border-slate-200 hover:bg-slate-100 text-brand-primary'
                  }`}
                  aria-label="Previous case study"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNext}
                  className={`p-3 rounded-xl border transition-all ${
                    isDark ? 'border-white/10 hover:bg-white/5 text-white' : 'border-slate-200 hover:bg-slate-100 text-brand-primary'
                  }`}
                  aria-label="Next case study"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex gap-1">
                {projects.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeProjectIndex === idx ? 'w-6 bg-brand-secondary' : 'w-2 bg-gray-500/25'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
