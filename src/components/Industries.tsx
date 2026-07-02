import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Utensils,
  Building,
  ShieldAlert,
  Home,
  ShoppingBag,
  Factory,
  Sparkles,
  GraduationCap,
  Car,
  ChevronDown,
  CheckCircle,
} from 'lucide-react';
import { IndustryItem } from '../types';

interface IndustriesProps {
  isDark: boolean;
}

export default function Industries({ isDark }: IndustriesProps) {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('healthcare');

  const industries: IndustryItem[] = [
    {
      id: 'healthcare',
      name: 'Healthcare',
      iconName: 'Heart',
      color: 'from-teal-500 to-emerald-400',
      badge: 'HIPAA COMPLIANT',
      description: 'Patient acquisition frameworks, local SEO map listings, and high-trust medical content optimization.',
    },
    {
      id: 'restaurants',
      name: 'Restaurants',
      iconName: 'Utensils',
      color: 'from-orange-500 to-red-450',
      badge: 'LOCAL CITATION',
      description: 'Online ordering custom funnels, local search optimization, and dynamic Instagram/TikTok story management.',
    },
    {
      id: 'construction',
      name: 'Construction',
      iconName: 'Building',
      color: 'from-amber-500 to-orange-450',
      badge: 'CONTRACTOR MATCH',
      description: 'Local service landing pages, commercial bid presentation design, and high-intent Google Ads management.',
    },
    {
      id: 'law-firms',
      name: 'Law Firms',
      iconName: 'ShieldAlert',
      color: 'from-indigo-600 to-blue-500',
      badge: 'HIGH INTENT CPC',
      description: 'Aggressive Google Search campaigns, localized review sweeps, and authoritative corporate branding.',
    },
    {
      id: 'real-estate',
      name: 'Real Estate',
      iconName: 'Home',
      color: 'from-blue-600 to-cyan-500',
      badge: 'LISTINGS PORTAL',
      description: 'Custom responsive listing portals, local map search APIs, and Facebook retargeting lead funnels.',
    },
    {
      id: 'ecommerce',
      name: 'Ecommerce',
      iconName: 'ShoppingBag',
      color: 'from-pink-600 to-rose-500',
      badge: 'ROAS METRICS',
      description: 'Blazing fast Shopify/WooCommerce architectures, Google Performance Max ads, and automated email flows.',
    },
    {
      id: 'manufacturing',
      name: 'Manufacturing',
      iconName: 'Factory',
      color: 'from-slate-600 to-slate-450',
      badge: 'B2B CONTRACTS',
      description: 'Technical CAD documentation libraries, national organic search profiles, and targeted LinkedIn lead gen.',
    },
    {
      id: 'beauty',
      name: 'Beauty',
      iconName: 'Sparkles',
      color: 'from-violet-500 to-purple-400',
      badge: 'CREATIVE BRAND',
      description: 'Visual social media booking grids, high-fidelity brand packaging, and influencer video assets.',
    },
    {
      id: 'education',
      name: 'Education',
      iconName: 'GraduationCap',
      color: 'from-sky-600 to-blue-500',
      badge: 'STUDENT REGISTRATION',
      description: 'Academic catalog interfaces, targeted program search keywords, and student intake funnel setup.',
    },
    {
      id: 'automotive',
      name: 'Automotive',
      iconName: 'Car',
      color: 'from-red-600 to-orange-500',
      badge: 'DEALERSHIP SCALE',
      description: 'Inventory web integrations, localized map ads, and high-velocity Facebook click-to-chat campaigns.',
    },
  ];

  const getIcon = (name: string, colorClass: string) => {
    const defaultClasses = `h-6 w-6 text-white`;
    switch (name) {
      case 'Heart': return <Heart className={defaultClasses} />;
      case 'Utensils': return <Utensils className={defaultClasses} />;
      case 'Building': return <Building className={defaultClasses} />;
      case 'ShieldAlert': return <ShieldAlert className={defaultClasses} />;
      case 'Home': return <Home className={defaultClasses} />;
      case 'ShoppingBag': return <ShoppingBag className={defaultClasses} />;
      case 'Factory': return <Factory className={defaultClasses} />;
      case 'Sparkles': return <Sparkles className={defaultClasses} />;
      case 'GraduationCap': return <GraduationCap className={defaultClasses} />;
      default: return <Car className={defaultClasses} />;
    }
  };

  const currentIndustryData = industries.find((ind) => ind.id === selectedIndustry) || industries[0];

  const getIndustryDetails = (id: string) => {
    switch (id) {
      case 'healthcare':
        return {
          keywords: ['"doctors near me"', '"cosmetic dentist [City]"', '"best family practice"'],
          kpis: ['Cost Per Patient Appointment', 'Organic Position for Local Maps', 'Landing Page Lead-to-Call Conversion'],
          channel: 'SEO (Local Schema) + HIPAA compliant chatbots',
        };
      case 'restaurants':
        return {
          keywords: ['"fine dining near me"', '"best pizza reservation"', '"restaurants in [City]"'],
          kpis: ['Table Reservations booked online', 'Cost per order placement', 'Map click-to-directions rate'],
          channel: 'Local SEO + TikTok dynamic video reels',
        };
      case 'ecommerce':
        return {
          keywords: ['"premium leather bags"', '"buy designer sunglasses online"', '"wholesale tech gear"'],
          kpis: ['Add-to-cart checkout rate', 'Average Order Value (AOV)', 'Customer Acquisition Cost (CAC)'],
          channel: 'Google Performance Max + Klaviyo automation',
        };
      case 'law-firms':
        return {
          keywords: ['"car accident attorney"', '"best probate lawyer near me"', '"personal injury firm"'],
          kpis: ['Cost per qualified consultation call', 'Local SEO maps 3-pack visibility', 'Lead response speed metric'],
          channel: 'Google Search Ads (Exact Match) + Local Map Optimization',
        };
      default:
        return {
          keywords: ['Industry targeted phrases', 'High intent transactional terms', 'Localized near me indicators'],
          kpis: ['General site lead increase', 'Customer acquisition value multiplier', 'Bounce-rate reduction scale'],
          channel: 'Omni-channel Search Marketing + Performance Web Layout',
        };
    }
  };

  const detailedData = getIndustryDetails(selectedIndustry);

  return (
    <section
      id="industries"
      className={`py-24 transition-colors duration-300 relative ${
        isDark ? 'bg-brand-dark text-white' : 'bg-[#FFFFFF] text-brand-primary'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-secondary text-sm font-bold uppercase tracking-widest block mb-3">Sectors We Empower</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Specialized Strategies Across 10 Key Industries
          </h2>
          <p className={`text-base ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
            We do not believe in cookie-cutter designs. We model individual keyword hierarchies, crawl configurations, and design behaviors specific to your industry standards.
          </p>
        </div>

        {/* Industry Grid cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {industries.map((ind) => (
            <button
              key={ind.id}
              onClick={() => setSelectedIndustry(ind.id)}
              className={`p-5 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 h-[160px] relative overflow-hidden ${
                selectedIndustry === ind.id
                  ? 'border-brand-secondary shadow-lg scale-[1.03] ring-1 ring-brand-secondary'
                  : isDark
                  ? 'bg-slate-900/40 border-white/5 hover:border-white/20'
                  : 'bg-brand-bg-light border-slate-200/50 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-brand-secondary/5 to-transparent rounded-bl-full pointer-events-none" />

              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${ind.color} inline-block w-fit shadow-md`}>
                {getIcon(ind.iconName, ind.color)}
              </div>

              <div>
                <span className={`text-[9px] font-bold uppercase tracking-widest block mb-1 ${
                  isDark ? 'text-white' : 'text-brand-secondary'
                }`}>
                  {ind.badge}
                </span>
                <span className={`text-sm font-bold tracking-tight block ${
                  isDark ? 'text-white' : 'text-slate-800'
                }`}>
                  {ind.name}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Detailed deep dive of currently selected industry */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndustry}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className={`p-8 rounded-3xl border text-left ${
              isDark ? 'bg-slate-900/60 border-white/10 text-white' : 'bg-brand-bg-light border-slate-200/60 shadow-md'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <span className={`text-xs font-bold uppercase tracking-widest block mb-2 ${
                  isDark ? 'text-white' : 'text-brand-secondary'
                }`}>
                  TACTICAL ARCHITECTURE
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-4 flex items-center gap-2 text-white">
                  Prima {currentIndustryData.name} Strategy
                  <span className="h-2 w-2 rounded-full bg-brand-secondary animate-pulse" />
                </h3>
                <p className={`text-sm sm:text-base mb-6 leading-relaxed ${isDark ? 'text-white' : 'text-slate-600'}`}>
                  {currentIndustryData.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-brand-secondary font-bold">✓</span>
                    <span className={`text-xs sm:text-sm ${isDark ? 'text-white' : 'text-slate-700'}`}>Structured data schemas injected on deployment.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-brand-secondary font-bold">✓</span>
                    <span className={`text-xs sm:text-sm ${isDark ? 'text-white' : 'text-slate-700'}`}>Mobile responsive viewport testing across 12 screen factors.</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-gray-700/25 pt-6 lg:pt-0 lg:pl-8 space-y-5">
                <div>
                  <p className={`text-[10px] font-extrabold tracking-widest uppercase mb-2 ${
                    isDark ? 'text-white' : 'text-brand-secondary'
                  }`}>
                    RECOMMENDED TARGETING KEYWORDS:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {detailedData.keywords.map((kw, i) => (
                      <span
                        key={i}
                        className={`text-[11px] font-mono font-bold px-3 py-1 rounded-md border ${
                          isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className={`text-[10px] font-extrabold tracking-widest uppercase mb-2 ${
                    isDark ? 'text-white' : 'text-brand-secondary'
                  }`}>
                    PRIMARY RETENTION & SCALE KPIS:
                  </p>
                  <ul className="space-y-1.5">
                    {detailedData.kpis.map((kpi, i) => (
                      <li key={i} className={`flex items-center gap-2 text-xs font-medium ${isDark ? 'text-white' : 'text-slate-700'}`}>
                        <CheckCircle className="h-4 w-4 text-brand-secondary" />
                        <span>{kpi}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className={`text-[10px] font-extrabold tracking-widest uppercase mb-1 ${
                    isDark ? 'text-white' : 'text-brand-secondary'
                  }`}>
                    PRIMARY CHANNEL:
                  </p>
                  <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>{detailedData.channel}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
