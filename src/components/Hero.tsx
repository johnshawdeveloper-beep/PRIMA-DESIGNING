import { motion } from 'motion/react';
import { ArrowRight, Sparkles, TrendingUp, Search, Layers, Play } from 'lucide-react';

interface HeroProps {
  isDark: boolean;
  onOpenConsultation: () => void;
}

export default function Hero({ isDark, onOpenConsultation }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 },
    },
  };

  const handleServicesClick = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden ${
        isDark ? 'bg-brand-dark text-white' : 'bg-[#F1F5F9] text-brand-primary'
      }`}
    >
      {/* Background Animated Gradients / Floating Shapes */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Glow 1 */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute top-1/4 -left-20 w-[450px] h-[450px] rounded-full blur-[110px] opacity-35 ${
            isDark ? 'bg-blue-900/60' : 'bg-blue-300/40'
          }`}
        />
        {/* Glow 2 */}
        <motion.div
          animate={{
            scale: [1.1, 0.9, 1.1],
            x: [0, -40, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-1/4 -right-10 w-[500px] h-[500px] rounded-full blur-[130px] bg-brand-secondary/20 opacity-30"
        />

        {/* Technical Grid Accent */}
        <div
          className={`absolute inset-0 opacity-[0.03] ${
            isDark ? 'bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]' : 'bg-[linear-gradient(to_right,#0b1f42_1px,transparent_1px),linear-gradient(to_bottom,#0b1f42_1px,transparent_1px)]'
          } bg-[size:4rem_4rem]`}
        />

        {/* Interactive Floating Shapes */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/3 left-1/12 text-brand-secondary/30 hidden md:block"
        >
          <Sparkles className="h-10 w-10" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0], rotate: -180 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 left-1/3 text-blue-500/25 hidden md:block"
        >
          <Layers className="h-8 w-8" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
          >
            {/* Tag / Badge */}
            <motion.div variants={itemVariants} className="inline-flex justify-center lg:justify-start mb-6">
              <span
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border shadow-sm ${
                  isDark
                    ? 'bg-white/5 border-white/10 text-white'
                    : 'bg-brand-primary/5 border-brand-primary/10 text-brand-primary'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-brand-secondary" />
                PRIMA DESIGNING • USA Premium Digital Marketing
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6"
            >
              Transform Your Business with <br className="hidden sm:inline" />
              <span className="text-gradient-orange">Web Design, SEO & Digital Marketing</span>
            </motion.h1>

            {/* Sub-Headline */}
            <motion.p
              variants={itemVariants}
              className={`text-base sm:text-lg lg:text-xl leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0 ${
                isDark ? 'text-white' : 'text-slate-600'
              }`}
            >
              We help businesses across the{' '}
              <span className="font-semibold border-b-2 border-brand-secondary text-brand-secondary px-1">USA</span>,{' '}
              <span className="font-semibold text-blue-500">Canada</span>,{' '}
              <span className="font-semibold">UK</span> and{' '}
              <span className="font-semibold">Australia</span> grow online through professional websites, SEO, Google
              Ads, Social Media Marketing and AI-powered solutions.
            </motion.p>

            {/* Actions Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                id="hero-get-started"
                onClick={onOpenConsultation}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-orange hover:opacity-95 text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-brand-secondary/20 transition-all duration-300 hover:-translate-y-1 transform"
              >
                Get Free Consultation
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                id="hero-view-services"
                onClick={handleServicesClick}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 border-2 font-bold px-8 py-3.8 rounded-full transition-all duration-300 hover:-translate-y-1 transform ${
                  isDark
                    ? 'border-white/20 text-white hover:bg-white/5'
                    : 'border-brand-primary/20 text-brand-primary hover:bg-brand-primary/5'
                }`}
              >
                View Our Services
              </button>
            </motion.div>

            {/* Small Quick-Trust Stats */}
            <motion.div
              variants={itemVariants}
              className={`mt-10 pt-8 border-t flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-4 text-xs font-medium ${
                isDark ? 'border-white/10 text-gray-400' : 'border-brand-primary/10 text-slate-500'
              }`}
            >
              <div className="flex items-center gap-1">
                <span className="text-brand-secondary font-bold text-sm">✓</span> 20+ Years Experience
              </div>
              <div className="flex items-center gap-1">
                <span className="text-brand-secondary font-bold text-sm">✓</span> 500+ Successful Projects
              </div>
              <div className="flex items-center gap-1">
                <span className="text-brand-secondary font-bold text-sm">✓</span> ROI Focused Solutions
              </div>
            </motion.div>
          </motion.div>

          {/* Right Mockup / Dashboard Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.4 }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            {/* Ambient Backlight Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-gradient-to-r from-blue-500/20 to-brand-secondary/20 rounded-full blur-2xl z-0" />

            {/* Laptop Frame Mockup */}
            <div className="relative z-10 w-full max-w-[460px] lg:max-w-none">
              {/* Screen Shell */}
              <div
                className={`rounded-2xl p-2 pb-0 border shadow-2xl transition-all duration-300 ${
                  isDark ? 'bg-slate-900 border-white/15' : 'bg-slate-800 border-slate-700'
                }`}
              >
                {/* Screen Inner Container */}
                <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#0A1121] relative flex flex-col">
                  {/* Top Header Mock Browser */}
                  <div className="bg-[#040914] px-4 py-2 flex items-center justify-between border-b border-white/5">
                    <div className="flex space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    </div>
                    <div className="text-[9px] text-gray-500 font-mono bg-white/5 px-4 py-0.5 rounded-md">
                      primadesigning.com/analytics_dashboard
                    </div>
                    <div className="w-4 h-4 opacity-0" />
                  </div>

                  {/* Dashboard Live Body */}
                  <div className="flex-1 p-3 flex flex-col gap-3 overflow-hidden text-white font-sans text-left">
                    {/* Tiny Dashboard Header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-gray-400 font-medium">CAMPAIGN ROI TRACKER</div>
                        <div className="text-sm font-bold text-gradient-orange">PrimaDesigning Analytics</div>
                      </div>
                      <span className="text-[9px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full border border-green-500/20 flex items-center gap-1 font-semibold">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-ping" />
                        Live Campaigns
                      </span>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                        <span className="text-[8px] text-gray-400 block">ORGANIC CLICKS</span>
                        <span className="text-xs font-bold text-white flex items-center gap-0.5">
                          142.8K <span className="text-[7px] text-green-400 font-normal">+38%</span>
                        </span>
                      </div>
                      <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                        <span className="text-[8px] text-gray-400 block">GOALS MET</span>
                        <span className="text-xs font-bold text-white flex items-center gap-0.5">
                          2,854 <span className="text-[7px] text-orange-400 font-normal">+14%</span>
                        </span>
                      </div>
                      <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                        <span className="text-[8px] text-gray-400 block">CONVERSION VALUE</span>
                        <span className="text-xs font-bold text-white text-green-400 flex items-center gap-0.5">
                          $18.4M <span className="text-[7px] text-green-400 font-normal">↑</span>
                        </span>
                      </div>
                    </div>

                    {/* Miniature Chart Visualizer */}
                    <div className="bg-white/5 rounded-lg p-2 border border-white/10 flex-1 flex flex-col gap-1.5 relative overflow-hidden">
                      <div className="flex items-center justify-between text-[8px] text-gray-400">
                        <span>Weekly Performance Scale</span>
                        <span className="text-brand-secondary font-mono">ROI: 385%</span>
                      </div>
                      {/* Fake Chart Bars with CSS */}
                      <div className="flex-1 flex items-end gap-2.5 pt-4 px-1">
                        {[40, 55, 30, 85, 65, 95, 80, 110, 95, 120].map((h, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1">
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${h * 0.35}px` }}
                              transition={{ duration: 1.5, delay: i * 0.1 }}
                              className={`w-full rounded-t-sm ${
                                i === 7 || i === 9
                                  ? 'bg-gradient-to-t from-brand-secondary to-orange-400'
                                  : 'bg-gradient-to-t from-blue-600 to-indigo-400'
                              }`}
                            />
                            <span className="text-[6px] text-gray-500">{['M', 'T', 'W', 'T', 'F', 'S', 'S', 'M', 'T', 'W'][i]}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Laptop Keyboard Base */}
              <div className="relative mx-auto -mt-1 w-[105%] -left-[2.5%] h-3 bg-slate-700 rounded-b-xl border-t border-white/10 shadow-xl flex justify-center">
                <div className="w-12 h-1 bg-slate-900 rounded-b-md" />
              </div>

              {/* Floating Conversion Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -left-8 bg-gradient-brand text-white border border-white/10 rounded-2xl p-3 shadow-2xl flex items-center gap-3 max-w-[170px]"
              >
                <div className="p-2 bg-gradient-orange rounded-xl text-white">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[9px] text-gray-300 font-medium">CONVERSION RATE</div>
                  <div className="text-sm font-extrabold">+314% Organic</div>
                </div>
              </motion.div>

              {/* Floating SEO Rank Card */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -right-6 glass-card-light text-brand-primary border border-brand-primary/10 rounded-2xl p-3.5 shadow-2xl flex items-center gap-3 max-w-[170px] backdrop-blur-md"
              >
                <div className="p-2 bg-blue-600 text-white rounded-xl">
                  <Search className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[9px] text-slate-500 font-medium">GOOGLE SEO</div>
                  <div className="text-sm font-extrabold text-brand-primary">Rank #1 Target</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
