import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { History, Target, ShieldCheck, HeartHandshake } from 'lucide-react';
import { StatItem } from '../types';

interface WhyChooseUsProps {
  isDark: boolean;
}

export default function WhyChooseUs({ isDark }: WhyChooseUsProps) {
  const stats: StatItem[] = [
    {
      number: 20,
      suffix: '+',
      label: 'Years Experience',
      description: 'Pioneering digital design and search solutions since 2006 with veteran agency leaders.',
    },
    {
      number: 500,
      suffix: '+',
      label: 'Successful Projects',
      description: 'Durable, high-converting platforms built across diverse consumer and enterprise landscapes.',
    },
    {
      number: 98,
      suffix: '%',
      label: 'ROI Focused',
      description: 'Every search campaign, logo element, and video automation asset is aligned for net-positive growth.',
    },
    {
      number: 24,
      suffix: '/7 Support',
      label: 'Dedicated Support',
      description: 'In-house digital managers providing proactive system maintenance, reporting, and advisory.',
    },
  ];

  return (
    <section
      id="why-us"
      className={`py-24 border-t ${
        isDark ? 'bg-brand-dark/95 border-white/5 text-white' : 'bg-white border-slate-100 text-brand-primary'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-center">
          <div className="lg:col-span-6">
            <span className={`text-sm font-bold uppercase tracking-widest block mb-3 ${
              isDark ? 'text-white' : 'text-brand-secondary'
            }`}>
              Why Prima Designing?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              An Elite US-Based Digital Agency Designed for Performance
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className={`text-base ${isDark ? 'text-white' : 'text-slate-600'}`}>
              We combine elite design engineering with data-driven search algorithms and AI workflows. We do not build static templates; we build self-funding digital marketing systems.
            </p>
          </div>
        </div>

        {/* 4 Columns Stats Grid with Animated Counters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <CounterCard key={idx} stat={stat} isDark={isDark} index={idx} />
          ))}
        </div>

        {/* Visual Pillars Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className={`p-8 rounded-2xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-brand-bg-light border-slate-100'} flex gap-4 items-start`}>
            <div className="p-3 bg-brand-secondary text-white rounded-xl">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2">Absolute Security & Transparency</h4>
              <p className={`text-sm ${isDark ? 'text-white' : 'text-slate-600'}`}>
                All client source assets, search performance logs, and advertising spend reports are stored in secure environments with weekly live reports.
              </p>
            </div>
          </div>

          <div className={`p-8 rounded-2xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-brand-bg-light border-slate-100'} flex gap-4 items-start`}>
            <div className="p-3 bg-blue-600 text-white rounded-xl">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2">Data-Backed Growth Metrics</h4>
              <p className={`text-sm ${isDark ? 'text-white' : 'text-slate-600'}`}>
                No guess-work. We set strict keyword targets, crawl budgets, and landing-page metrics before we write a single line of design markup.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface CounterCardProps {
  key?: number | string;
  stat: StatItem;
  isDark: boolean;
  index: number;
}

function CounterCard({ stat, isDark, index }: CounterCardProps) {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = stat.number;
      if (start === end) return;

      const duration = 1.5; // seconds
      const totalSteps = 60;
      const stepTime = (duration * 1000) / totalSteps;
      const increment = Math.ceil(end / totalSteps);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, stat.number]);

  const getIcon = (label: string) => {
    if (label.includes('Years')) return <History className="h-6 w-6 text-brand-secondary" />;
    if (label.includes('Projects')) return <Target className="h-6 w-6 text-brand-secondary" />;
    if (label.includes('ROI')) return <ShieldCheck className="h-6 w-6 text-brand-secondary" />;
    return <HeartHandshake className="h-6 w-6 text-brand-secondary" />;
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 35 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`rounded-2xl p-6 border transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
        isDark
          ? 'bg-slate-900/30 border-white/5 hover:border-brand-secondary/35'
          : 'bg-brand-bg-light border-slate-100 hover:border-brand-secondary/30 hover:bg-white'
      }`}
    >
      {/* Decorative background shape */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-brand-secondary/10 to-transparent rounded-bl-full pointer-events-none" />

      <div>
        {/* Header Icon */}
        <div className={`p-3 rounded-xl inline-block mb-4 ${isDark ? 'bg-white/5' : 'bg-white shadow-sm border border-slate-200/50'}`}>
          {getIcon(stat.label)}
        </div>

        {/* Counter */}
        <div className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-2 text-brand-primary dark:text-white">
          <span>{count}</span>
          <span className="text-brand-secondary">{stat.suffix}</span>
        </div>

        {/* Labels */}
        <h3 className={`text-base font-bold mb-3 tracking-tight ${isDark ? 'text-white' : 'text-slate-800'}`}>{stat.label}</h3>
        <p className={`text-xs leading-relaxed ${isDark ? 'text-white' : 'text-slate-600'}`}>{stat.description}</p>
      </div>
    </motion.div>
  );
}
