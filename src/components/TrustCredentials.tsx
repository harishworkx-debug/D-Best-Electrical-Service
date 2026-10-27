import { ShieldCheck, Award, FileCheck, CircleDollarSign, CheckCircle2, UserCheck, Phone } from 'lucide-react';
import { businessInfo } from '@/data/siteData';

interface TrustCredentialsProps {
  className?: string;
  showBio?: boolean;
}

export default function TrustCredentials({ className = '', showBio = true }: TrustCredentialsProps) {
  const trustPillars = [
    {
      icon: ShieldCheck,
      title: 'Licensed & Code-Compliant',
      subtitle: 'Georgia Residential Electrical Standards',
      description:
        'All work complies strictly with the National Electrical Code (NEC) and municipal building regulations. We pull required city/county permits and coordinate official inspections.',
    },
    {
      icon: FileCheck,
      title: '$1,000,000+ General Liability',
      subtitle: 'Complete Homeowner Protection',
      description:
        'We carry comprehensive commercial general liability insurance on every job, ensuring your property, family, and home investment are completely protected.',
    },
    {
      icon: Award,
      title: '1-Year Workmanship Warranty',
      subtitle: '100% Labor Guarantee',
      description:
        'We stand firmly behind our craft. If any issue arises from our labor or installation within 12 months, we return and resolve it at zero cost to you.',
    },
    {
      icon: CircleDollarSign,
      title: 'Diagnostic Fee Credited to Repair',
      subtitle: 'No Surprise Invoicing',
      description:
        'Clear, flat-rate troubleshooting fee. When you approve the repair with us, 100% of the diagnostic fee is credited directly toward your total job cost.',
    },
  ];

  return (
    <section className={`section-padding bg-slate-50 border-y border-slate-200 ${className}`}>
      <div className="container-max">
        {showBio && (
          <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-slate-200 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-navy-900 to-navy-700 flex items-center justify-center text-electric-400 shadow-lg border-4 border-white">
                    <UserCheck className="w-14 h-14" />
                  </div>
                  <span className="absolute bottom-1 right-1 bg-electric-500 text-navy-950 p-1.5 rounded-full shadow" title="Verified Master Electrician">
                    <CheckCircle2 className="w-5 h-5" />
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-navy-950">
                  {businessInfo.owner}
                </h3>
                <p className="text-sm font-semibold text-electric-600 mb-2">
                  {businessInfo.ownerTitle}
                </p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-50 text-navy-800 text-xs font-semibold">
                  <span>{businessInfo.experienceYears} Years Residential Experience</span>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="inline-block text-xs font-bold uppercase tracking-wider text-electric-600 mb-2">
                  Personal Accountability & Craftsmanship
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-4 leading-tight">
                  Direct Care from a Local Master Electrician
                </h2>
                <p className="text-charcoal-700 leading-relaxed mb-4 text-base">
                  When you invite an electrician into your home, you deserve direct access to the expert doing the work. At D Best Electrical Service, you speak directly with owner <strong>Samuel Ware</strong>. We don't route your calls through third-party call centers or dispatch commissioned salespeople who inflate quotes.
                </p>
                <p className="text-charcoal-600 leading-relaxed text-sm mb-6">
                  Based in College Park, Mr. Ware personally inspects, repairs, and oversees every installation. Whether replacing a burnt main breaker in an emergency, rewiring an older home, or installing dedicated appliance circuits, our focus is absolute safety, code compliance, and treating your home with genuine care.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-100">
                  <a
                    href={businessInfo.phoneLink}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition-colors shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-electric-400" />
                    Speak with Samuel Ware: {businessInfo.phoneDisplay}
                  </a>
                  <span className="text-xs text-charcoal-500">
                    Direct Owner Consultation &bull; Upfront Honest Estimates
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4 Trust Pillars */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-electric-600 uppercase tracking-wide">
            Verified Standards
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mt-1 mb-3">
            Why South Metro Atlanta Homeowners Trust Us
          </h2>
          <p className="text-sm sm:text-base text-charcoal-600">
            Electrical work is safety-critical. We establish confidence through documented coverage, transparent pricing, and guaranteed labor.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:border-electric-300 transition-all flex flex-col h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-electric-50 text-electric-600 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-navy-950 mb-1">
                  {pillar.title}
                </h3>
                <div className="text-xs font-semibold text-electric-600 mb-2">
                  {pillar.subtitle}
                </div>
                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed mt-auto">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
