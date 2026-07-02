import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, CheckCircle, Clock, Send, Sparkles } from 'lucide-react';

interface ContactCTAProps {
  isDark: boolean;
  isOpenImmediately?: boolean;
}

export default function ContactCTA({ isDark }: ContactCTAProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'Website Design',
    country: 'USA',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const servicesList = ['Website Design', 'SEO Services', 'Google Ads', 'Social Media', 'Branding', 'AI Marketing'];
  const countriesList = ['USA', 'Canada', 'United Kingdom', 'Australia'];

  return (
    <section
      id="contact"
      className={`py-24 border-t transition-colors duration-300 relative ${
        isDark ? 'bg-brand-dark text-white border-white/5' : 'bg-[#FFFFFF] text-brand-primary border-slate-100'
      }`}
    >
      {/* Decorative Blur Ambient Circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Direct Agency Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              <span className="text-brand-secondary text-sm font-bold uppercase tracking-widest block mb-3">
                Let's Partner
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                Ready to Grow Your Business? Let's Build Something Amazing Together.
              </h2>
              <p className={`text-sm sm:text-base mb-8 leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                Schedule your free 30-minute organic search strategy or ad-spend audit call. Our technical directors will analyze your current search indexing maps and wireframe options.
              </p>

              {/* Direct Channels */}
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-500/10 border border-blue-500/25 text-blue-400 rounded-xl">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className={`text-[10px] block font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-400'}`}>EMAIL ADVISORS</span>
                    <span className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-800'}`}>jessica@prima-designing.com</span>
                    <span className={`block text-[11px] font-medium ${isDark ? 'text-white' : 'text-gray-400'}`}>Response within 2 hours guaranteed</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 rounded-xl">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className={`text-[10px] block font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-400'}`}>ADDRESS</span>
                    <span className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-800'}`}>PRIMA DESIGNING</span>
                    <span className={`block text-[11px] font-medium ${isDark ? 'text-white' : 'text-gray-400'}`}>Maryland USA</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Metrics Tag */}
            <div className={`mt-12 p-5 rounded-2xl border flex gap-4 items-center ${
              isDark ? 'bg-white/5 border-white/5' : 'bg-brand-bg-light border-slate-200'
            }`}>
              <Clock className="h-5 w-5 text-brand-secondary flex-shrink-0" />
              <div className="text-xs text-left">
                <span className="font-extrabold text-slate-800 dark:text-white block mb-0.5">Rapid Consultation Booking</span>
                <span className={isDark ? 'text-white' : 'text-slate-500'}>
                  Select your service below. All free strategy calls include a complimentary site performance audit.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="lg:col-span-7">
            <div className={`p-8 rounded-3xl border h-full flex flex-col justify-center text-left ${
              isDark ? 'bg-slate-900 border-white/10' : 'bg-[#F8FAFC] border-slate-200 shadow-xl'
            }`}>
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="h-4.5 w-4.5 text-brand-secondary animate-spin" />
                      <h3 className="text-xl font-bold tracking-tight text-white">Free Strategy Consultation</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label className={`text-[11px] font-bold block mb-1.5 uppercase ${isDark ? 'text-white' : 'text-gray-400'}`}>FULL NAME *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Dr. Sarah Jenkins"
                          className={`w-full px-4 py-3 rounded-xl border text-sm focus:ring-1 focus:ring-brand-secondary outline-none transition ${
                            isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-250 text-brand-primary'
                          }`}
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className={`text-[11px] font-bold block mb-1.5 uppercase ${isDark ? 'text-white' : 'text-gray-400'}`}>BUSINESS EMAIL *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="sarah@auradental.com"
                          className={`w-full px-4 py-3 rounded-xl border text-sm focus:ring-1 focus:ring-brand-secondary outline-none transition ${
                            isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-250 text-brand-primary'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div>
                        <label className={`text-[11px] font-bold block mb-1.5 uppercase ${isDark ? 'text-white' : 'text-gray-400'}`}>PHONE NUMBER</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+1 (555) 019-2834"
                          className={`w-full px-4 py-3 rounded-xl border text-sm focus:ring-1 focus:ring-brand-secondary outline-none transition ${
                            isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-250 text-brand-primary'
                          }`}
                        />
                      </div>

                      {/* Company */}
                      <div>
                        <label className={`text-[11px] font-bold block mb-1.5 uppercase ${isDark ? 'text-white' : 'text-gray-400'}`}>COMPANY NAME</label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Aura Dental Group"
                          className={`w-full px-4 py-3 rounded-xl border text-sm focus:ring-1 focus:ring-brand-secondary outline-none transition ${
                            isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-250 text-brand-primary'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Service select */}
                      <div>
                        <label className={`text-[11px] font-bold block mb-1.5 uppercase ${isDark ? 'text-white' : 'text-gray-400'}`}>SELECT SERVICE</label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className={`w-full px-4 py-3 rounded-xl border text-sm focus:ring-1 focus:ring-brand-secondary outline-none transition ${
                            isDark ? 'bg-slate-800 border-white/10 text-white' : 'bg-white border-slate-250 text-brand-primary'
                          }`}
                        >
                          {servicesList.map((srv) => (
                            <option key={srv} value={srv}>{srv}</option>
                          ))}
                        </select>
                      </div>

                      {/* Country select */}
                      <div>
                        <label className={`text-[11px] font-bold block mb-1.5 uppercase ${isDark ? 'text-white' : 'text-gray-400'}`}>YOUR MARKET GEOGRAPHY</label>
                        <select
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className={`w-full px-4 py-3 rounded-xl border text-sm focus:ring-1 focus:ring-brand-secondary outline-none transition ${
                            isDark ? 'bg-slate-800 border-white/10 text-white' : 'bg-white border-slate-250 text-brand-primary'
                          }`}
                        >
                          {countriesList.map((country) => (
                            <option key={country} value={country}>{country}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className={`text-[11px] font-bold block mb-1.5 uppercase ${isDark ? 'text-white' : 'text-gray-400'}`}>ADDITIONAL INSTRUCTIONS / TARGETS</label>
                      <textarea
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Please include target keyword objectives or competitor websites..."
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:ring-1 focus:ring-brand-secondary outline-none transition ${
                          isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-250 text-brand-primary'
                        }`}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-orange hover:opacity-95 text-white font-bold py-4 rounded-xl shadow-lg transition duration-200 disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Attributing Data Models...</span>
                      ) : (
                        <>
                          <span>Submit Free Booking Request</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 space-y-6"
                  >
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-full inline-block text-green-400">
                      <CheckCircle className="h-10 w-10" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-extrabold text-gradient-orange mb-2">Strategy Consultation Confirmed!</h3>
                      <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                        Thank you, <span className="font-bold text-brand-secondary">{formData.name}</span>. Your campaign review profile has been initiated.
                      </p>
                    </div>

                    <div className={`p-5 rounded-2xl text-left border text-xs max-w-md mx-auto ${
                      isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200'
                    }`}>
                      <p className="font-bold mb-2 uppercase tracking-wide text-brand-secondary">BOOKING DELIVERABLES SUMMARY:</p>
                      <ul className="space-y-1.5 font-medium text-slate-800 dark:text-gray-200">
                        <li>• <strong>Service:</strong> {formData.service}</li>
                        <li>• <strong>Target Market Geography:</strong> {formData.country}</li>
                        <li>• <strong>Company:</strong> {formData.company || 'Not Specified'}</li>
                        <li>• <strong>Compliance Lead Advisor:</strong> Assisting within 2 hours</li>
                      </ul>
                    </div>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-semibold text-brand-secondary underline focus:outline-none"
                    >
                      Submit another strategy inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
