import { motion } from 'motion/react';

interface ClientsLogosProps {
  isDark: boolean;
}

export default function ClientsLogos({ isDark }: ClientsLogosProps) {
  // Mock company logos representing diverse fields: Tech, Healthcare, Restaurants, Law, Real Estate
  const companies = [
    { name: 'AURA HEAL', category: 'Healthcare' },
    { name: 'APEX DIGITAL', category: 'SaaS Tech' },
    { name: 'STREAMSIDE', category: 'Real Estate' },
    { name: 'BEACON LAW', category: 'Legal Corp' },
    { name: 'VINTAGE GRILL', category: 'Restaurants' },
    { name: 'NEXTGEN INC', category: 'Manufacturing' },
  ];

  return (
    <section
      id="clients-logos"
      className={`py-10 border-y ${
        isDark ? 'bg-brand-dark/40 border-white/10 text-white' : 'bg-white border-slate-100 text-brand-primary'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <p className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-white' : 'text-slate-500'}`}>
            Trusted by 500+ High-Growth Enterprises Across USA, Canada, UK & Australia
          </p>
        </div>

        {/* Sliding Carousel / Smooth flex row */}
        <div className="relative overflow-hidden w-full">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center justify-center min-w-[120px]"
              >
                <div className="flex items-center gap-1">
                  <span className={`text-sm md:text-base font-black tracking-widest ${
                    isDark ? 'text-white hover:text-brand-secondary' : 'text-slate-600 hover:text-brand-primary'
                  } transition-colors duration-200`}>
                    {company.name}
                  </span>
                </div>
                <span className="text-[9px] text-brand-secondary font-semibold uppercase tracking-wider">
                  {company.category}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
