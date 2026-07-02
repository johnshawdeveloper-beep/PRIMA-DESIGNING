import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Sparkles, Send, PhoneCall } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientsLogos from './components/ClientsLogos';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import Process from './components/Process';
import Industries from './components/Industries';
import FAQ from './components/FAQ';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [modalForm, setModalForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Website Design',
    notes: '',
  });

  // Apply dark class to body/html if needed for Tailwind custom styles
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const handleOpenConsultation = () => {
    setIsModalOpen(true);
    setModalSubmitted(false);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalForm.name || !modalForm.email) return;

    // Simulate submission
    setTimeout(() => {
      setModalSubmitted(true);
    }, 800);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-brand-dark text-white' : 'bg-white text-brand-primary'}`}>
      
      {/* Sticky Navigation bar */}
      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Hero Section */}
      <Hero isDark={isDark} onOpenConsultation={handleOpenConsultation} />

      {/* Social proof: clients logo marquee */}
      <ClientsLogos isDark={isDark} />

      {/* Services Grid (Website Design, SEO, Google Ads, Social, Branding, AI Marketing) */}
      <Services isDark={isDark} onOpenConsultation={handleOpenConsultation} />

      {/* Why Choose Us - 4 Columns Counters */}
      <WhyChooseUs isDark={isDark} />

      {/* About Section - Values Manifesto */}
      <About isDark={isDark} onOpenConsultation={handleOpenConsultation} />

      {/* 5-Phase Process Workflow */}
      <Process isDark={isDark} />

      {/* Industry sectors we serve (10 sectors cards with details) */}
      <Industries isDark={isDark} />

      {/* FAQ Accordion */}
      <FAQ isDark={isDark} />

      {/* Dynamic CTA Contact Form */}
      <ContactCTA isDark={isDark} />

      {/* Multi-column footer and copyright */}
      <Footer isDark={isDark} />

      {/* Interactive Floating Booking Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-brand-dark"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className={`relative z-10 w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl border text-left ${
                isDark ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              {/* Close Button */}
              <button
                id="modal-close"
                onClick={() => setIsModalOpen(false)}
                className={`absolute top-4 right-4 p-2 rounded-full border transition-colors ${
                  isDark
                    ? 'border-white/10 hover:bg-white/5 text-white'
                    : 'border-slate-200 hover:bg-slate-100 text-brand-primary'
                }`}
                aria-label="Close consultation modal"
              >
                <X className="h-4 w-4" />
              </button>

              {!modalSubmitted ? (
                <form id="modal-form-element" onSubmit={handleModalSubmit} className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-5 w-5 text-brand-secondary" />
                    <h3 className="text-xl font-bold tracking-tight text-white">Free 1-on-1 Consultation</h3>
                  </div>
                  <p className={`text-xs ${isDark ? 'text-white' : 'text-slate-500'} mb-4`}>
                    Provide your primary digital parameters below. Our digital directors will analyze your SEO position and prepare visual recommendation guidelines.
                  </p>

                  {/* Name */}
                  <div>
                    <label className="text-[10px] font-bold text-white block mb-1 uppercase">YOUR NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={modalForm.name}
                      onChange={(e) => setModalForm({ ...modalForm, name: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-1 focus:ring-brand-secondary ${
                        isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-brand-primary'
                      }`}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-[10px] font-bold text-white block mb-1 uppercase">EMAIL ADDRESS *</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={modalForm.email}
                      onChange={(e) => setModalForm({ ...modalForm, email: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-1 focus:ring-brand-secondary ${
                        isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-brand-primary'
                      }`}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-[10px] font-bold text-white block mb-1 uppercase">PHONE NUMBER</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 012-3456"
                      value={modalForm.phone}
                      onChange={(e) => setModalForm({ ...modalForm, phone: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-1 focus:ring-brand-secondary ${
                        isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-brand-primary'
                      }`}
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="text-[10px] font-bold text-white block mb-1 uppercase">SERVICE FOCUS</label>
                    <select
                      value={modalForm.service}
                      onChange={(e) => setModalForm({ ...modalForm, service: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-1 focus:ring-brand-secondary ${
                        isDark ? 'bg-slate-800 border-white/10 text-white' : 'bg-white border-slate-200 text-brand-primary'
                      }`}
                    >
                      <option value="Website Design">Website Design & Custom Dev</option>
                      <option value="SEO">SEO (Local & National)</option>
                      <option value="Google Ads">Google Ads Campaigning</option>
                      <option value="Social Media">Social Media Management</option>
                      <option value="Branding">Logo & Visual Branding</option>
                      <option value="AI Marketing">AI Video & Chatbot Automations</option>
                    </select>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="text-[10px] font-bold text-white block mb-1 uppercase">CAMPAIGN NOTES / COMPETITOR LINKS</label>
                    <textarea
                      rows={2}
                      placeholder="List your target goals or active issues..."
                      value={modalForm.notes}
                      onChange={(e) => setModalForm({ ...modalForm, notes: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-1 focus:ring-brand-secondary ${
                        isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-brand-primary'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-orange text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-brand-secondary/25 hover:opacity-95 transition"
                  >
                    <span>Secure Free strategy call</span>
                    <PhoneCall className="h-4.5 w-4.5" />
                  </button>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="p-3.5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full inline-block">
                    <CheckCircle className="h-8 w-8" />
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-gradient-orange">Inquiry Received Successfully!</h3>
                    <p className={`text-xs mt-1 ${isDark ? 'text-white' : 'text-slate-600'}`}>
                      An advisor from <span className="font-bold">PRIMA DESIGNING</span> has been assigned to audit your site parameters.
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl text-left border text-xs max-w-sm mx-auto ${
                    isDark ? 'bg-white/5 border-white/5 text-white' : 'bg-white border-slate-200'
                  }`}>
                    <p className="font-extrabold text-brand-secondary mb-1">AUDIT SUMMARY FOR {modalForm.name.toUpperCase()}:</p>
                    <p>• <strong>Category:</strong> {modalForm.service}</p>
                    <p>• <strong>Attributed SLA:</strong> Less than 2 hours response time</p>
                  </div>

                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="bg-gradient-orange text-white text-xs font-bold px-6 py-2.5 rounded-full shadow-md"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
