import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LineChart, PenTool, Code, Rocket, Activity, CheckCircle } from 'lucide-react';
import { ProcessStep } from '../types';

interface ProcessProps {
  isDark: boolean;
}

export default function Process({ isDark }: ProcessProps) {
  const [activeStep, setActiveStep] = useState(1);

  const steps: ProcessStep[] = [
    {
      step: 1,
      title: 'Discovery & SEO Audit',
      badge: 'PHASE 01',
      description: 'We run deep crawls on your current platform, audit competitor search profiles, analyze user behaviour, and map out high-velocity keyword frameworks to uncover untapped revenue streams.',
    },
    {
      step: 2,
      title: 'Strategic Architecture',
      badge: 'PHASE 02',
      description: 'We design premium, conversion-optimized design wireframes and campaign blueprints. Every section of the user interface is pre-mapped to speed, responsiveness, and conversion targets.',
    },
    {
      step: 3,
      title: 'High-Fidelity Engineering',
      badge: 'PHASE 03',
      description: 'Our engineers build clean, fast, and secure codebases optimized for search-engine crawlers, Core Web Vitals, and responsive devices. All systems undergo thorough compliance testing.',
    },
    {
      step: 4,
      title: 'Launch & SEO Dominance',
      badge: 'PHASE 04',
      description: 'We orchestrate standard cloud deployments and launch multi-channel campaigns (Google Ads, Social, Local citations). Search console configurations are finalized to accelerate crawling.',
    },
    {
      step: 5,
      title: 'Optimization & Scale',
      badge: 'PHASE 05',
      description: 'Through heatmaps, keyword rank logs, and ROI attribution modeling, we iterate your platform weekly. We implement AI content optimization to continuously scale search volumes.',
    },
  ];

  const getIcon = (stepNum: number) => {
    switch (stepNum) {
      case 1: return <LineChart className="h-6 w-6" />;
      case 2: return <PenTool className="h-6 w-6" />;
      case 3: return <Code className="h-6 w-6" />;
      case 4: return <Rocket className="h-6 w-6" />;
      default: return <Activity className="h-6 w-6" />;
    }
  };

  const getDeliverables = (stepNum: number) => {
    switch (stepNum) {
      case 1:
        return ['Competitor keyword logs', 'Site performance index reports', 'Technical crawl audit file', 'Target audience personas'];
      case 2:
        return ['UX/UI structural wireframes', 'Keyword-to-page matrix file', 'Google Ads attribution map', 'Campaign budget forecast'];
      case 3:
        return ['Optimized React/Vite/WordPress source', 'Core Web Vitals test files', 'Metadata schemas', 'Asset delivery libraries'];
      case 4:
        return ['Production CDN setup', 'Google Search Console mapping', 'Active ad campaign sets', 'Social branding assets'];
      default:
        return ['Weekly ROI dashboard update', 'AI content generation schedule', 'Conversion rate optimization logs', 'Lead quality scoring updates'];
    }
  };

  return (
    <section
      id="process"
      className={`py-24 border-t transition-colors duration-300 ${
        isDark ? 'bg-brand-dark text-white border-white/5' : 'bg-white text-brand-primary border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-sm font-bold uppercase tracking-widest block mb-3 ${
            isDark ? 'text-white' : 'text-brand-secondary'
          }`}>Our Methodology</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            The Roadmap to Digital Dominance
          </h2>
          <p className={`text-base ${isDark ? 'text-white' : 'text-slate-600'}`}>
            We construct transparent, step-by-step systems designed to remove friction, accelerate project velocity, and guarantee measurable ROI.
          </p>
        </div>

        {/* Process Roadmap / Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Vertical timeline list */}
          <div className="lg:col-span-5 space-y-4">
            {steps.map((step) => (
              <button
                key={step.step}
                onClick={() => setActiveStep(step.step)}
                className={`w-full p-4 rounded-2xl border text-left flex items-center gap-4 transition-all duration-300 ${
                  activeStep === step.step
                    ? isDark
                      ? 'bg-slate-900 border-brand-secondary shadow-lg text-white'
                      : 'bg-[#F1F5F9] border-brand-secondary shadow-md'
                    : isDark
                    ? 'bg-white/5 border-transparent hover:bg-white/10 text-white'
                    : 'bg-brand-bg-light border-transparent hover:bg-slate-100'
                }`}
              >
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm ${
                    activeStep === step.step
                      ? 'bg-gradient-orange text-white'
                      : isDark
                      ? 'bg-white/10 text-white'
                      : 'bg-white text-brand-primary border border-slate-200'
                  }`}
                >
                  {step.step}
                </div>
                <div>
                  <span className="text-[10px] text-brand-secondary font-extrabold tracking-wider block">
                    {step.badge}
                  </span>
                  <span className="text-sm sm:text-base font-bold tracking-tight">{step.title}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Right Column: Deep Deliverables detail box */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {steps.map(
                (step) =>
                  activeStep === step.step && (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className={`p-8 rounded-3xl border text-left ${
                        isDark ? 'bg-slate-900/60 border-white/10 text-white' : 'bg-brand-bg-light border-slate-200 shadow-lg'
                      }`}
                    >
                      {/* Section icon & badge */}
                      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-700/20">
                        <div className="flex items-center gap-3">
                          <div className="p-3 bg-brand-secondary text-white rounded-xl">
                            {getIcon(step.step)}
                          </div>
                          <div>
                            <span className="text-[10px] text-brand-secondary font-extrabold uppercase tracking-widest">
                              {step.badge}
                            </span>
                            <h3 className="text-xl font-bold tracking-tight">{step.title}</h3>
                          </div>
                        </div>
                        <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-gray-400'}`}>PRIMA STANDARD</span>
                      </div>

                      {/* Paragraph Description */}
                      <p className={`text-sm sm:text-base leading-relaxed mb-8 ${isDark ? 'text-white' : 'text-slate-600'}`}>
                        {step.description}
                      </p>

                      {/* List of deliverables */}
                      <div>
                        <p className="text-[10px] font-extrabold tracking-widest text-brand-secondary uppercase mb-4">
                          PHASE DELIVERABLES:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {getDeliverables(step.step).map((item, i) => (
                            <div key={i} className="flex items-start gap-2.5">
                              <CheckCircle className="h-5 w-5 text-brand-secondary flex-shrink-0 mt-0.5" />
                              <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-slate-700'}`}>
                                {item}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
