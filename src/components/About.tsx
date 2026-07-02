import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Shield, Target, Award, ArrowUpRight } from 'lucide-react';

interface AboutProps {
  isDark: boolean;
  onOpenConsultation: () => void;
}

export default function About({ isDark, onOpenConsultation }: AboutProps) {
  const [activeValue, setActiveValue] = useState(0);

  const values = [
    {
      title: 'Daring Innovation',
      desc: 'We integrate bleeding-edge search algorithms and AI automation modules to save thousands of labor hours and capture high-intent buyers.',
      icon: <Award className="h-5 w-5 text-brand-secondary" />,
    },
    {
      title: 'Absolute Transparency',
      desc: 'No hidden agency margins, no vague reporting. Real-time organic crawl tracking, target positioning logs, and live ad attribution dashboards.',
      icon: <Shield className="h-5 w-5 text-brand-secondary" />,
    },
    {
      title: 'Precision ROI Orientation',
      desc: 'If a keyword rank or landing page design does not directly contribute to client revenue goals, we remodel it. We design for absolute cash-flow return.',
      icon: <Target className="h-5 w-5 text-brand-secondary" />,
    },
  ];

  return (
    <section
      id="about"
      className={`py-24 ${isDark ? 'bg-brand-dark/90 text-white' : 'bg-[#F8FAFC] text-brand-primary'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column - Graphic & Geographic badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#0A1121] p-8 text-left">
              <span className="text-white text-xs font-bold uppercase tracking-widest block mb-1">
                US Headquarters
              </span>
              <h3 className="text-2xl font-bold mb-4 text-white">PRIMA DESIGNING</h3>
              <p className="text-sm text-white mb-6 leading-relaxed">
                Formed as a premium digital hub in the USA, PRIMA DESIGNING has grown to orchestrate web development, performance advertising, and technical SEO campaigns across the USA, Canada, UK, and Australia.
              </p>

              {/* Badges */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-xl">🇺🇸</span>
                  <div>
                    <div className="text-xs font-bold text-white">United States HQ</div>
                    <div className="text-[10px] text-white">Maryland USA</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-xl">🌐</span>
                  <div>
                    <div className="text-xs font-bold text-white">Global Execution Centers</div>
                    <div className="text-[10px] text-white">Serving Canada, United Kingdom & Australia</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Background design elements */}
            <div className="absolute -top-10 -left-10 w-44 h-44 bg-brand-secondary/20 rounded-full blur-2xl z-0" />
            <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-blue-500/20 rounded-full blur-2xl z-0" />
          </div>

          {/* Right Column - Mission & Values */}
          <div className="lg:col-span-7 text-left">
            <span className={`text-sm font-bold uppercase tracking-widest block mb-3 ${
              isDark ? 'text-white' : 'text-brand-secondary'
            }`}>
              About The Agency
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-6">
              Empowering Global Enterprises Through Elegant Code & Search Dominance
            </h2>
            <p className={`text-base mb-8 leading-relaxed ${isDark ? 'text-white' : 'text-slate-600'}`}>
              At PRIMA DESIGNING, we view digital marketing as a high-precision engineering field. By pairing modern Web Architecture with search intent models and multi-channel marketing campaigns, we build self-scaling systems that reduce reliance on paid channels and increase overall customer lifetime value.
            </p>

            {/* Interactive Value Tabs */}
            <div className="space-y-4 mb-8">
              {values.map((val, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveValue(idx)}
                  className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                    activeValue === idx
                      ? isDark
                        ? 'bg-white/10 border-brand-secondary text-white'
                        : 'bg-white border-brand-secondary shadow-md'
                      : isDark
                      ? 'bg-white/5 border-transparent hover:bg-white/8 text-white'
                      : 'bg-white/50 border-slate-200/60 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-brand-secondary/15">{val.icon}</div>
                    <h4 className="font-bold text-sm sm:text-base">{val.title}</h4>
                  </div>
                  {activeValue === idx && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                        isDark ? 'text-white' : 'text-slate-600'
                      }`}
                    >
                      {val.desc}
                    </motion.p>
                  )}
                </div>
              ))}
            </div>

            {/* CTA action */}
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 bg-gradient-orange text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
            >
              Meet Our Consultants
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
