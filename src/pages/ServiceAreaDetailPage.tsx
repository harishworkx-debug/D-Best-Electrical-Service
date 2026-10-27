import { useParams, Link, Navigate } from 'react-router-dom';
import {
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle,
  Clock,
  ShieldCheck,
  Award,
  Navigation,
  FileCheck2,
  Star,
  Quote,
  Wrench,
  AlertCircle
} from 'lucide-react';
import SEO from '@/components/SEO';
import CallToAction from '@/components/CallToAction';
import FAQAccordion from '@/components/FAQAccordion';
import TrustCredentials from '@/components/TrustCredentials';
import { serviceAreas, services, businessInfo } from '@/data/siteData';
import { areaSeoContent } from '@/data/seoData';

export default function ServiceAreaDetailPage({ staticSlug }: { staticSlug?: string }) {
  const params = useParams<{ slug: string }>();
  const slug = staticSlug || params.slug;
  const area = serviceAreas.find((a) => a.slug === slug);

  if (!area) return <Navigate to="/" replace />;

  const areaIndex = serviceAreas.findIndex((a) => a.slug === slug);
  const heroImages = [
    'https://images.pexels.com/photos/17842832/pexels-photo-17842832.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/3615735/pexels-photo-3615735.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/28950842/pexels-photo-28950842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/27928760/pexels-photo-27928760.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/5691494/pexels-photo-5691494.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/7518747/pexels-photo-7518747.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/4933643/pexels-photo-4933643.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/6835102/pexels-photo-6835102.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ];
  const heroImage = heroImages[areaIndex % heroImages.length];

  const primaryService = services.find((s) => s.slug === area.primaryService);

  return (
    <>
      <SEO
        title={area.metaTitle}
        description={area.metaDescription}
        canonicalPath={area.slug}
        breadcrumbs={[
          { name: 'Home', url: 'https://www.dbestelectricalservice.com/' },
          { name: 'Areas We Serve', url: 'https://www.dbestelectricalservice.com/areas-we-serve' },
          { name: area.name, url: `https://www.dbestelectricalservice.com/${area.slug}` }
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-navy-950 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt={`Electrician working on a project in ${area.name}`}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/95 to-navy-900/80" />
        </div>
        <div className="container-max relative z-10 px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/50">
            <Link to="/" className="hover:text-electric-400 transition-colors">Home</Link>
            <span className="text-[10px]">&gt;</span>
            <Link to="/areas-we-serve" className="hover:text-electric-400 transition-colors">Areas We Serve</Link>
            <span className="text-[10px]">&gt;</span>
            <span className="text-white/90 font-medium">{area.name}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-400/10 border border-electric-400/30 text-electric-400 text-xs font-semibold mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>{area.distanceFromHq} &bull; {area.typicalResponseTime} Arrival Window</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              Electrician in {area.name}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
              Professional residential electrical services in {area.name}. Directly managed by <strong>Master Electrician Samuel Ware</strong> with upfront pricing, 1-year workmanship warranty, and full code compliance.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a href={businessInfo.phoneLink} className="btn-primary">
                <Phone className="w-4 h-4" />
                Call Samuel Ware: {businessInfo.phoneDisplay}
              </a>
              <Link to="/contact" className="btn-secondary text-center">
                Request an Estimate
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quick Badges */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-white/70 text-xs">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-electric-400 flex-shrink-0" />
                <span>$1M+ Insured</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-electric-400 flex-shrink-0" />
                <span>1-Yr Warranty</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-electric-400 flex-shrink-0" />
                <span>{area.typicalResponseTime}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-electric-400 flex-shrink-0" />
                <span>Permit Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dispatch & Travel Coverage Box */}
      <section className="bg-navy-900 border-b border-navy-800 py-6 text-white text-sm">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div className="flex items-start gap-3">
              <Navigation className="w-5 h-5 text-electric-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white">Dispatch Origin</div>
                <div className="text-white/60 text-xs">{businessInfo.address}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-electric-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white">Typical Arrival Time</div>
                <div className="text-white/60 text-xs">{area.typicalResponseTime} ({area.distanceFromHq})</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-electric-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white">Primary Routes</div>
                <div className="text-white/60 text-xs">{area.dispatchCorridors}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-electric-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white">Urgent Hazard Priority</div>
                <div className="text-white/60 text-xs">Same-day daytime response for burning/sparking panels</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left 2 Cols: Service Details & Projects */}
            <div className="lg:col-span-2 space-y-12">
              
              {/* Introduction & Realistic Capabilities */}
              <div>
                <div className="inline-block text-xs font-bold uppercase tracking-wider text-electric-600 mb-2">
                  Local Service Profile
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-950 mb-4 leading-tight">
                  Residential Electrical Work in {area.name}
                </h2>
                <p className="text-base text-charcoal-700 leading-relaxed mb-6">
                  {area.description}
                </p>
                <div className="bg-slate-50 border-l-4 border-electric-500 p-4 rounded-r-lg text-sm text-charcoal-700 leading-relaxed">
                  <strong>Service Coverage Note:</strong> {area.coverageNotes}
                </div>
              </div>

              {/* Actually Available Services List */}
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-navy-950 mb-4">
                  Actually Available Services for {area.cityName} Homeowners
                </h3>
                <p className="text-sm text-charcoal-600 mb-6">
                  We don't publish generic lists. Here are the core residential services we actively perform in {area.cityName}, matched to the specific housing stock and common electrical demands in this community:
                </p>

                <div className="grid grid-cols-1 gap-4">
                  {area.availableServicesList.map((srv) => (
                    <div
                      key={srv.slug}
                      className="p-5 rounded-xl border border-slate-200 hover:border-electric-300 hover:shadow-sm transition-all bg-white"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h4 className="font-display font-bold text-base text-navy-900 mb-1">
                            {srv.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed mb-3">
                            {srv.context}
                          </p>
                          <Link
                            to={`/${srv.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-electric-600 hover:text-electric-700 transition-colors"
                          >
                            {srv.anchorText || `View ${srv.name}`}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-electric-50 text-electric-600 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3 text-xs text-charcoal-600 flex items-center justify-between">
                  <span>Need an electrical service not listed above?</span>
                  <Link
                    to="/electrical-services"
                    className="font-semibold text-electric-600 hover:text-electric-700 inline-flex items-center gap-1"
                  >
                    <span>View all residential electrical services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Real Local Projects & Case Studies */}
              {area.localProjects && area.localProjects.length > 0 && (
                <div>
                  <div className="inline-block text-xs font-bold uppercase tracking-wider text-electric-600 mb-2">
                    Verified Work
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-navy-950 mb-3">
                    Recent Electrical Jobs Completed in {area.cityName}
                  </h3>
                  <p className="text-sm text-charcoal-600 mb-6">
                    Real proof of craftsmanship. Below are actual residential electrical challenges diagnosed and resolved for homeowners in {area.name}:
                  </p>

                  <div className="space-y-6">
                    {area.localProjects.map((project, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50/50 hover:border-slate-300 transition-all shadow-sm"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6">
                          {project.image && (
                            <div className="md:col-span-4 rounded-xl overflow-hidden aspect-video md:aspect-auto h-48 md:h-full relative shadow-sm">
                              <img
                                src={project.image}
                                alt={project.imageAlt || project.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy-900/80 text-[10px] font-semibold text-white tracking-wide">
                                Verified Project
                              </div>
                            </div>
                          )}

                          <div className={project.image ? 'md:col-span-8' : 'md:col-span-12'}>
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                              <span className="text-xs font-semibold text-electric-600 uppercase tracking-wide">
                                {project.neighborhood}
                              </span>
                              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                Code Compliant
                              </span>
                            </div>

                            <h4 className="font-display font-bold text-lg text-navy-950 mb-3">
                              {project.title}
                            </h4>

                            <div className="space-y-2 text-xs sm:text-sm text-charcoal-700 leading-relaxed mb-4">
                              <p>
                                <strong className="text-navy-900">The Problem:</strong> {project.challenge}
                              </p>
                              <p>
                                <strong className="text-navy-900">Samuel's Solution:</strong> {project.solution}
                              </p>
                              <p className="text-emerald-800 bg-emerald-50/60 p-2 rounded border border-emerald-100">
                                <strong>Outcome:</strong> {project.outcome}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Local Testimonial */}
              {area.localTestimonial && (
                <div className="bg-navy-900 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg">
                  <Quote className="absolute top-4 right-4 w-12 h-12 text-white/10 rotate-180" />
                  <div className="flex items-center gap-1 text-electric-400 mb-3">
                    {[...Array(area.localTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-electric-400" />
                    ))}
                    <span className="text-xs text-white/70 ml-2 font-medium">Verified Local Review</span>
                  </div>
                  <p className="text-base sm:text-lg text-white/90 italic leading-relaxed mb-4">
                    "{area.localTestimonial.quote}"
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs">
                    <div>
                      <span className="font-bold text-white text-sm">{area.localTestimonial.author}</span>
                      <span className="text-white/60 ml-2">({area.localTestimonial.location})</span>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-white/10 text-electric-300 font-semibold text-[11px]">
                      Job: {area.localTestimonial.jobScope}
                    </span>
                  </div>
                </div>
              )}

              {/* Location Specific FAQs */}
              <div>
                <div className="inline-block text-xs font-bold uppercase tracking-wider text-electric-600 mb-2">
                  Frequently Asked Questions
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-navy-950 mb-4">
                  {area.cityName} Electrical Service FAQs
                </h3>
                <FAQAccordion faqs={area.localFaqs} />
              </div>

              {/* In-depth SEO Context Block */}
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
                <h3 className="font-display font-bold text-xl text-navy-950 mb-4">
                  About Our Electrical Work in {area.name}
                </h3>
                <div className="prose prose-slate max-w-none text-charcoal-700 leading-relaxed text-sm sm:text-base space-y-4">
                  {areaSeoContent[area.slug]?.map((paragraph, index) => (
                    <p key={index} dangerouslySetInnerHTML={{ __html: paragraph }} />
                  )) || (
                    <p>
                      When it comes to maintaining a safe home in {area.name}, having a reliable local electrician is essential. At D Best Electrical Service, we understand the unique electrical infrastructure of homes in this community.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Sidebar: Contact, Owner, Nearby Areas */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                
                {/* Contact Card */}
                <div className="card p-6 bg-white border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
                    <div className="w-10 h-10 rounded-full bg-electric-400 text-navy-950 flex items-center justify-center font-bold text-sm">
                      SW
                    </div>
                    <div>
                      <div className="font-display font-bold text-navy-950 text-sm">Samuel Ware</div>
                      <div className="text-xs text-charcoal-500">Master Electrician &bull; 15+ Yrs</div>
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-lg text-navy-950 mb-2">
                    {area.featuredCta?.headline || `Need Service in ${area.cityName}?`}
                  </h3>
                  <p className="text-xs text-charcoal-600 mb-4 leading-relaxed">
                    {area.featuredCta?.subheadline || `Call directly to speak with Samuel Ware. We will schedule a visit, explain the work clearly, and provide upfront pricing.`}
                  </p>

                  <div className="space-y-3 mb-5 text-xs text-charcoal-700">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-electric-600 flex-shrink-0 mt-0.5" />
                      <span>{businessInfo.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-electric-600 flex-shrink-0" />
                      <span>Response: {area.typicalResponseTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-electric-600 flex-shrink-0" />
                      <a href={businessInfo.phoneLink} className="font-bold text-navy-900 hover:text-electric-600 transition-colors">
                        {businessInfo.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <a href={businessInfo.phoneLink} className="btn-primary w-full text-center mb-3">
                    <Phone className="w-4 h-4" />
                    {area.featuredCta?.buttonText || `Call ${businessInfo.phoneDisplay}`}
                  </a>
                  <Link
                    to="/contact"
                    className="block text-center text-xs font-bold text-navy-700 hover:text-navy-900 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Send Message Online
                  </Link>

                  {/* Pricing disclosure */}
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-charcoal-500 leading-normal flex items-start gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-electric-600 flex-shrink-0 mt-0.5" />
                    <span>
                      100% of our diagnostic assessment fee is credited toward your repair if you approve the work.
                    </span>
                  </div>
                </div>

                {/* Nearby Areas */}
                <div className="card p-6 bg-slate-50 border border-slate-200">
                  <h3 className="font-display font-bold text-sm text-navy-950 mb-3 uppercase tracking-wider">
                    Nearby Service Areas
                  </h3>
                  <ul className="space-y-2 text-xs">
                    {serviceAreas
                      .filter((a) => a.slug !== area.slug)
                      .map((a) => (
                        <li key={a.slug}>
                          <Link
                            to={`/${a.slug}`}
                            className="flex items-center justify-between p-2 rounded hover:bg-white hover:text-electric-600 text-charcoal-700 transition-colors"
                          >
                            <span className="flex items-center gap-2">
                              <MapPin className="w-3 h-3 text-electric-500" />
                              {a.name}
                            </span>
                            <span className="text-[11px] text-charcoal-400">{a.distanceFromHq}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & E-E-A-T Guarantee Section */}
      <TrustCredentials />

      {/* Final Call to Action */}
      <CallToAction
        title={area.featuredCta?.headline || `Ready to Book Your Electrician in ${area.cityName}?`}
        description={area.featuredCta?.subheadline || `Call Samuel Ware at D Best Electrical Service (${businessInfo.phoneDisplay}) today. We deliver safe, licensed electrical work backed by a 1-year workmanship warranty.`}
        buttonText={area.featuredCta?.buttonText}
      />
    </>
  );
}
