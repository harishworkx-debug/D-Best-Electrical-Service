import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import { serviceAreas, businessInfo } from '@/data/siteData';

export default function AreasWeServePage() {
  return (
    <>
      <SEO
        title="Electrical Service Areas | D Best Electrical Service"
        description="D Best Electrical Service provides expert residential electrical services in College Park, East Point, Union City, Fairburn, and surrounding South Metro Atlanta areas."
        canonicalPath="areas-we-serve"
      />
      <PageHero
        title="Areas We Serve"
        subtitle="Proudly providing top-rated residential electrical services throughout South Metro Atlanta and beyond."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Service Areas' }]}
      />

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-50 text-electric-700 border border-electric-200 text-xs font-semibold mb-4">
              <span>Dispatched from 1102 Dayna Dr, College Park, GA • Master Electrician Samuel Ware</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mb-6 leading-tight">
              South Metro Atlanta Electrical Service Areas
            </h2>
            <p className="text-lg text-charcoal-600 leading-relaxed">
              Based at 1102 Dayna Dr in College Park, GA, D Best Electrical Service provides verified residential electrical coverage throughout Fulton, Clayton, and Fayette counties, plus scheduled project trips down the I-85 South corridor. We do not make false geographical claims: every community listed below has verified arrival windows, local dispatch routes, and real project experience.
            </p>
          </div>

          <div className="space-y-8">
            {serviceAreas.map((area) => (
              <div key={area.slug} className="bg-navy-50/70 rounded-2xl p-6 sm:p-8 border border-navy-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-electric-400 text-navy-950 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h2 className="font-display font-bold text-2xl text-navy-950">
                        Electrician in {area.name}
                      </h2>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-white text-navy-800 border border-slate-200">
                        <span>{area.distanceFromHq}</span>
                        <span>&bull;</span>
                        <span>{area.typicalResponseTime} Arrival</span>
                      </div>
                    </div>
                    <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-4">
                      {area.description}
                    </p>
                    <div className="bg-white/80 p-3 rounded-lg border border-slate-200/60 mb-5 text-xs text-charcoal-600">
                      <strong>Common local requests:</strong> {area.serviceFocus}
                    </div>
                    <Link
                      to={`/${area.slug}`}
                      className="inline-flex items-center gap-2 text-electric-600 font-bold hover:text-electric-700 transition-colors group text-sm"
                    >
                      View {area.name} Local Projects &amp; Available Services
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-navy-900 text-white">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-6 leading-tight">
              Don't See Your City Listed?
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              We frequently travel throughout the South Metro Atlanta region to assist homeowners with their electrical needs. Give us a call to see if we service your specific neighborhood.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={businessInfo.phoneLink}
                className="btn-primary"
              >
                Call {businessInfo.phoneDisplay}
              </a>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-lg font-bold transition-colors bg-white/10 hover:bg-white/20 text-white"
              >
                Send a Message
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
