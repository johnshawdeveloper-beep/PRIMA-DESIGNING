import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TestimonialItem } from '../types';

interface TestimonialsProps {
  isDark: boolean;
}

export default function Testimonials({ isDark }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const list: TestimonialItem[] = [
    {
      id: 'test-1',
      name: 'Dr. Sarah Jenkins',
      role: 'Founder & Chief Clinician',
      company: 'Aura Dental Group',
      content: 'PRIMA DESIGNING reconstructed our multi-clinic medical portal from scratch. Their Local SEO campaigns increased appointment booking volumes by 1500% in under six months. They are professional, responsive, and completely transparent about metrics.',
      rating: 5,
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    },
    {
      id: 'test-2',
      name: 'Michael Chen',
      role: 'Director of Growth Marketing',
      company: 'Streamside Real Estate',
      content: 'Our load times dropped from 6.8 seconds to 1.2 seconds, resulting in an immediate surge in organic listing inquiries. The custom virtual map API and search capabilities are highly fluid. We recommend Prima Designing without reservation.',
      rating: 5,
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    },
    {
      id: 'test-3',
      name: 'Robert Vance',
      role: 'VP of Procurement Operations',
      company: 'NextGen Manufacturing Corp',
      content: 'We ran zero active Google Ads search strategies before hiring Prima. Their structured Performance Max campaigns yielded a 6.4x return on ad spend within the very first month. They took the time to understand our complex B2B sector.',
      rating: 5,
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  const activeTest = list[currentIndex];

  return (
    <section
      id="testimonials"
      className={`py-24 border-t transition-colors duration-300 relative ${
        isDark ? 'bg-brand-dark text-white border-white/5' : 'bg-white text-brand-primary border-slate-100'
      }`}
    >
      {/* Background ambient accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-secondary text-sm font-bold uppercase tracking-widest block mb-3">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Hear From Our Global Partners
          </h2>
          <p className={`text-base ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
            We value client partnership and metrics above all. Check out honest feedback from the founders and CMOs we support across USA and Canada.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto">
          <div className={`p-8 sm:p-12 rounded-3xl border text-left relative ${
            isDark ? 'bg-slate-900 border-white/10' : 'bg-brand-bg-light border-slate-200/60 shadow-xl'
          }`}>
            {/* Quote Icon overlay */}
            <Quote className="absolute top-8 right-8 h-16 w-16 opacity-10 text-brand-secondary pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(activeTest.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-brand-secondary text-brand-secondary" />
                  ))}
                </div>

                {/* Review Text */}
                <p className={`text-lg sm:text-xl font-medium leading-relaxed italic ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                  "{activeTest.content}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-750/10">
                  <div className="relative">
                    <img
                      src={activeTest.avatarUrl}
                      alt={activeTest.name}
                      className="h-14 w-14 rounded-full object-cover border-2 border-brand-secondary/30"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-brand-secondary text-white p-1 rounded-full text-[10px]">
                      ★
                    </div>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm sm:text-base">{activeTest.name}</h4>
                    <p className="text-xs text-brand-secondary font-semibold">{activeTest.role}</p>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>{activeTest.company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation */}
            <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-dashed border-gray-750/15">
              <button
                onClick={handlePrev}
                className={`p-3 rounded-full border transition-all ${
                  isDark ? 'border-white/10 hover:bg-white/5 text-white' : 'border-slate-200 hover:bg-slate-100 text-brand-primary'
                }`}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                className={`p-3 rounded-full border transition-all ${
                  isDark ? 'border-white/10 hover:bg-white/5 text-white' : 'border-slate-200 hover:bg-slate-100 text-brand-primary'
                }`}
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
