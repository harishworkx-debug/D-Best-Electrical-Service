import { useParams, Link, Navigate } from 'react-router-dom';
import { Phone, CheckCircle, ArrowRight, Plug, Wrench, Cable, LayoutGrid, ToggleLeft, PlugZap, Lightbulb, Sun, Fan, ShieldCheck, MapPin } from 'lucide-react';
import SEO from '@/components/SEO';
import CallToAction from '@/components/CallToAction';
import FAQAccordion from '@/components/FAQAccordion';
import { services, serviceAreas, businessInfo } from '@/data/siteData';
import { serviceSeoContent } from '@/data/seoData';

const iconMap: Record<string, any> = {
  Plug, Wrench, Cable, LayoutGrid, ToggleLeft, PlugZap, Lightbulb, Sun, Fan, ShieldCheck,
};

export default function ServiceDetailPage({ staticSlug }: { staticSlug?: string }) {
  const params = useParams<{ slug: string }>();
  const slug = staticSlug || params.slug;
  const service = services.find((s) => s.slug === slug);

  if (!service) return <Navigate to="/" replace />;

  const relatedServices = service.relatedServices
    .map((rSlug) => services.find((s) => s.slug === rSlug))
    .filter(Boolean);

  return (
    <>
      <SEO
        title={service.metaTitle}
        description={service.metaDescription}
        canonicalPath={service.slug}
        breadcrumbs={[
          { name: 'Home', url: 'https://www.dbestelectricalservice.com/' },
          { name: 'Electrical Services', url: 'https://www.dbestelectricalservice.com/electrical-services' },
          { name: service.shortTitle, url: `https://www.dbestelectricalservice.com/${service.slug}` },
          { name: 'College Park Electrician Hub', url: `https://www.dbestelectricalservice.com/electrician-college-park-ga` }
        ]}
      />

      {/* Hero */}
      <section className="relative bg-navy-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.heroImage}
            alt={service.heroAlt}
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/95 to-navy-900/70" />
        </div>
        <div className="container-max relative z-10 px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/50">
            <Link to="/" className="hover:text-electric-400 transition-colors">Home</Link>
            <span className="text-[10px]">&gt;</span>
            <Link to="/electrical-services" className="hover:text-electric-400 transition-colors">Electrical Services</Link>
            <span className="text-[10px]">&gt;</span>
            <span className="text-white/70">{service.shortTitle}</span>
            <span className="text-[10px]">&gt;</span>
            <Link to="/electrician-college-park-ga" className="text-electric-300 hover:text-white transition-colors font-medium">
              College Park Hub
            </Link>
          </nav>
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-electric-400 flex items-center justify-center flex-shrink-0">
              {(() => {
                const Icon = iconMap[service.icon] || Plug;
                return <Icon className="w-7 h-7 text-navy-900" />;
              })()}
            </div>
            <div>
              {service.searchIntent && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-electric-400/20 text-electric-300 border border-electric-400/30 mb-3">
                  <span>Search Intent: {service.searchIntent}</span>
                </div>
              )}
              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                {service.title} in {businessInfo.city}, GA
              </h1>
              <p className="mt-3 text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
                {service.shortDescription}
              </p>
              {service.targetQueryFocus && (
                <p className="mt-2 text-xs sm:text-sm text-electric-300/90 font-medium">
                  Primary Scope: {service.targetQueryFocus}
                </p>
              )}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href={businessInfo.phoneLink} className="btn-primary">
              <Phone className="w-4 h-4" />
              {service.customCta?.buttonText || `Call ${businessInfo.phoneDisplay}`}
            </a>
            <span className="text-xs text-white/60">
              Direct with Master Electrician Samuel Ware • Lic #EN213601 • Dispatched from{' '}
              <Link to="/electrician-college-park-ga" className="text-electric-300 hover:underline">
                College Park HQ
              </Link>
            </span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-6 leading-tight">
                Professional {service.title} in {businessInfo.city}, GA
              </h2>
              <p className="text-base text-charcoal-600 leading-relaxed mb-6">
                {service.overview}
              </p>

              {/* Technical Standards & Code Compliance Block */}
              {service.technicalStandards && service.technicalStandards.length > 0 && (
                <div className="my-8 p-6 bg-navy-900/5 rounded-2xl border border-navy-100">
                  <div className="flex items-center gap-2 mb-4">
                    <ShieldCheck className="w-5 h-5 text-electric-600" />
                    <h3 className="font-display font-bold text-lg text-navy-900">
                      Technical Standards & Diagnostic Benchmarks
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {service.technicalStandards.map((std, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl border border-charcoal-100 shadow-sm">
                        <span className="text-[11px] font-bold tracking-wider uppercase text-electric-600 block mb-1">
                          {std.code}
                        </span>
                        <div className="font-semibold text-sm text-navy-900 mb-1">{std.spec}</div>
                        <p className="text-xs text-charcoal-600 leading-relaxed">{std.benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <h3 className="font-display font-bold text-xl text-navy-900 mb-4 mt-10">
                Common {service.title.toLowerCase().includes('installation') ? 'projects' : 'problems'} we handle
              </h3>
              <div className="space-y-6">
                {service.problems.map((problem) => (
                  <div key={problem.title} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-electric-400/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-5 h-5 text-electric-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-base text-navy-900 mb-1">{problem.title}</h4>
                      <p className="text-sm text-charcoal-600 leading-relaxed">{problem.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="card p-6 border-t-4 border-electric-400">
                  <span className="text-[11px] font-bold text-electric-600 tracking-wider uppercase block mb-1">
                    Master Electrician Direct
                  </span>
                  <h3 className="font-display font-bold text-lg text-navy-900 mb-2">
                    {service.customCta?.headline || `Schedule ${service.shortTitle}`}
                  </h3>
                  <p className="text-sm text-charcoal-600 mb-4 leading-relaxed">
                    {service.customCta?.subheadline || `Speak directly with Master Electrician Samuel Ware for upfront diagnostic pricing and code-compliant repairs.`}
                  </p>
                  <a href={businessInfo.phoneLink} className="btn-primary w-full justify-center">
                    <Phone className="w-4 h-4" />
                    {service.customCta?.buttonText || `Call ${businessInfo.phoneDisplay}`}
                  </a>
                  {service.customCta?.sidebarTip && (
                    <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-navy-950 leading-relaxed">
                      <strong className="text-amber-800 font-semibold block mb-0.5">Technician Field Note:</strong>
                      {service.customCta.sidebarTip}
                    </div>
                  )}
                  <Link
                    to="/contact"
                    className="block text-center mt-3 text-sm font-semibold text-navy-700 hover:text-navy-900 transition-colors"
                  >
                    Or request an appointment online
                  </Link>
                </div>

                <div className="card p-6">
                  <h3 className="font-display font-bold text-base text-navy-900 mb-3">
                    Our Process
                  </h3>
                  <ol className="space-y-3">
                    {service.process.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-navy-100 text-navy-700 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-navy-900">{step.title}</div>
                          <div className="text-xs text-charcoal-500 mt-0.5 leading-relaxed">
                            {step.description}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Gallery / Image */}
      {service.gallery && service.gallery.length > 0 ? (
        <section className="section-padding bg-charcoal-50">
          <div className="container-max">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-8 leading-tight text-center">
              Real Project Photos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.gallery.map((img: string, i: number) => (
                <div key={i} className="rounded-2xl overflow-hidden shadow-xl aspect-video">
                  <img src={img} alt={`${service.shortTitle} project photo ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-charcoal-50 py-12">
          <div className="container-max">
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-navy-900/10">
              <img
                src={service.heroImage}
                alt={service.heroAlt}
                className="w-full h-[300px] sm:h-[400px] object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <span className="text-sm font-bold text-electric-600 uppercase tracking-wide">
                Questions
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mt-2 mb-4 leading-tight">
                {service.shortTitle} FAQs
              </h2>
              <p className="text-base text-charcoal-600 leading-relaxed">
                Common questions about {service.title.toLowerCase()}. Have a question that is not
                answered here? Call us.
              </p>
            </div>
            <div className="lg:col-span-2">
              <FAQAccordion faqs={service.faqs} />
            </div>
          </div>

          {/* SEO Content Block */}
          <div className="mt-16 bg-navy-50 rounded-2xl p-8 lg:p-12 border border-navy-100">
            <h2 className="font-display font-bold text-2xl text-navy-900 mb-4">
              Why High-Quality {service.title} Matters
            </h2>
            <div className="prose prose-navy max-w-none text-charcoal-600 leading-relaxed space-y-4">
              {serviceSeoContent[service.slug]?.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              )) || (
                <>
                  <p>
                    Your home's electrical system is a complex and crucial component of your daily life. Opting for professional {service.title.toLowerCase()} not only ensures that your devices and appliances operate at peak efficiency, but it also safeguards your property against potential hazards like electrical fires or shocks.
                  </p>
                  <p>
                    Modern homes demand more power than ever before. Whether it's to support new smart home technologies, heavy-duty appliances, or a growing family, ensuring that your system can handle the load is paramount.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="section-padding bg-charcoal-50">
          <div className="container-max">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-8 leading-tight text-center">
              Related Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedServices.map((rs) => {
                if (!rs) return null;
                const Icon = iconMap[rs.icon] || Plug;
                return (
                  <Link
                    key={rs.slug}
                    to={`/${rs.slug}`}
                    className="card card-hover p-6 group block"
                  >
                    <div className="w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center mb-3 group-hover:bg-electric-400 transition-colors">
                      <Icon className="w-5 h-5 text-navy-700 group-hover:text-navy-900 transition-colors" />
                    </div>
                    <h3 className="font-semibold text-sm text-navy-900 mb-2">{rs.shortTitle}</h3>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-electric-600">
                      Learn more
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

        {/* Relevant Service Locations */}
        <section className="section-padding bg-charcoal-50">
          <div className="container-max">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold text-electric-600 uppercase tracking-wider block mb-1">
                Local Coverage
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 leading-tight">
                {service.shortTitle} Service Coverage
              </h2>
              <p className="text-sm text-charcoal-600 mt-2">
                Available throughout College Park and neighboring South Metro Atlanta communities with direct dispatch from 1102 Dayna Dr:
              </p>
            </div>

            <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {serviceAreas.slice(0, 6).map((area) => (
                <li key={area.slug}>
                  <Link
                    to={`/${area.slug}`}
                    className="flex items-center justify-between p-4 rounded-xl bg-white border border-charcoal-100 hover:border-electric-400 hover:shadow-sm transition-all group min-h-[52px]"
                    aria-label={`${service.shortTitle} in ${area.name}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-electric-500 group-hover:scale-110 transition-transform flex-shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-navy-900 group-hover:text-electric-600 transition-colors">
                          {area.name}
                        </div>
                        <div className="text-[11px] text-charcoal-500">
                          {area.distanceFromHq} &bull; {area.typicalResponseTime}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-charcoal-400 group-hover:text-electric-600 group-hover:translate-x-1 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="text-center mt-8">
              <Link
                to="/areas-we-serve"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-electric-600 transition-colors"
              >
                <span>View all 9 service areas & dispatch corridors</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      <CallToAction
        title={service.customCta?.headline || `Need expert ${service.title.toLowerCase()}?`}
        description={service.customCta?.subheadline || `Call Samuel Ware at D Best Electrical Service (${businessInfo.phoneDisplay}) for upfront pricing, thorough diagnostic testing, and guaranteed code compliance.`}
        buttonText={service.customCta?.buttonText}
      />
    </>
  );
}
