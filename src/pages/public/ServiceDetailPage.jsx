import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Calculator } from 'lucide-react';
import { Container, Section } from '@/components/layout/LayoutPrimitives';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { Button } from '@/components/common/Button';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { FAQAccordion } from '@/components/common/FAQAccordion';
import { ConsultationCTA } from '@/components/common/ConsultationCTA';
import { SEO } from '@/components/seo/SEO';
import { getRelatedServices, getServiceBySlug } from '@/content/services/servicesData';
import { IMAGES } from '@/config/images.config';
import { cn } from '@/utils/format';

const TOC_SECTIONS = [
  { id: 'overview', label: 'Executive Overview' },
  { id: 'offerings', label: 'Specialized Services' },
  { id: 'benefits', label: 'Business Benefits' },
  { id: 'audience', label: 'Who Needs This' },
  { id: 'process', label: 'Engagement Process' },
  { id: 'industries', label: 'Industries Served' },
  { id: 'faqs', label: 'FAQs' },
];

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const [activeId, setActiveId] = useState('overview');

  useEffect(() => {
    if (!service) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-100px 0px -65% 0px', threshold: 0.05 },
    );

    TOC_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [service]);

  if (!service) {
    return (
      <Section>
        <Container className="py-12 text-center">
          <h1 className="heading-h2 text-[#0E2A5E]">Service Not Found</h1>
          <p className="mt-3 text-[#3D5080]">
            The requested service page could not be found.
          </p>
          <Button variant="primary" className="mt-6" to="/services">
            View All Services
          </Button>
        </Container>
      </Section>
    );
  }

  const related = getRelatedServices(service.slug, 3);
  const imgMeta = IMAGES.services[service.slug];

  return (
    <>
      <SEO
        title={service.title}
        description={service.shortDescription}
        path={`/services/${service.slug}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.overview,
        }}
      />

      {/* Full-Width Service Banner */}
      <section className="relative overflow-hidden bg-[#071A3E] py-16 text-white md:py-24">
        <img
          src={imgMeta?.banner || IMAGES.fallbacks.service}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071A3E]/88 via-[#0E2A5E]/65 to-[#071A3E]/38"
          aria-hidden="true"
        />
        <Container className="relative">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: service.title },
            ]}
            light
          />
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4761C]">
            {service.category}
          </p>
          <h1 className="mt-2 heading-h1 max-w-3xl text-white">{service.title}</h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-slate-200">
            {service.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              variant="primary"
              to={`/consultation?service=${encodeURIComponent(service.slug)}`}
            >
              Request Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {service.slug === 'taxation-advisory' ? (
              <Button variant="outlineLight" to="/tools/gst-calculator">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                GST Calculator
              </Button>
            ) : null}
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
            {/* Main Content */}
            <div className="min-w-0 space-y-12">
              <div id="overview" className="scroll-mt-28 overflow-hidden rounded-2xl border border-[#CDD9F0] bg-white">
                <div className="grid md:grid-cols-2">
                  <div className="p-7 md:p-9">
                    <h2 className="heading-h3 text-[#0E2A5E]">Executive Overview</h2>
                    <p className="mt-4 text-sm md:text-base leading-relaxed text-[#3D5080]">
                      {service.overview}
                    </p>
                    <div className="mt-6 rounded-xl border-l-4 border-[#F4761C] bg-[#F0F5FC] p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0E2A5E]">
                        Strategic Value Proposition
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#3D5080]">
                        {service.valueProposition}
                      </p>
                    </div>
                  </div>
                  <OptimizedImage
                    src={imgMeta?.overview || IMAGES.fallbacks.service}
                    alt={imgMeta?.alt || service.title}
                    width={1000}
                    height={750}
                    aspectRatio="4 / 3"
                    className="h-full w-full"
                  />
                </div>
              </div>

              <div id="offerings" className="scroll-mt-28">
                <h2 className="heading-h3 mb-5 text-[#0E2A5E]">Specialized Service Portfolio</h2>
                <div className="divide-y divide-[#CDD9F0] border-t border-b border-[#CDD9F0] bg-white rounded-2xl overflow-hidden">
                  {service.offerings.map((item, idx) => (
                    <div
                      key={item.title}
                      className="grid gap-2 px-6 py-5 sm:grid-cols-[44px_260px_1fr] sm:items-baseline"
                    >
                      <span className="font-['DM_Sans'] text-xs font-extrabold text-[#F4761C] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-base font-bold text-[#0E2A5E]">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-[#3D5080]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div id="benefits" className="scroll-mt-28 rounded-2xl border border-[#CDD9F0] bg-white p-7 md:p-9">
                <h2 className="heading-h3 text-[#0E2A5E]">Business Benefits</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#3D5080]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B9A3F]" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div id="audience" className="scroll-mt-28 rounded-2xl border border-[#CDD9F0] bg-white p-7 md:p-9">
                <h2 className="heading-h3 text-[#0E2A5E]">Who Needs This Service</h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 text-sm text-[#3D5080]">
                  {service.whoNeedsIt.map((aud) => (
                    <li key={aud} className="flex items-center gap-2 rounded-lg bg-[#F8FBFF] px-3.5 py-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#F4761C]" aria-hidden="true" />
                      {aud}
                    </li>
                  ))}
                </ul>
              </div>

              <div id="process" className="scroll-mt-28">
                <h2 className="heading-h3 mb-5 text-[#0E2A5E]">Engagement Process</h2>
                <ol className="relative space-y-5 border-l-2 border-[#CDD9F0] pl-8 pt-1">
                  {service.process.map((st) => (
                    <li key={st.step} className="relative">
                      <span
                        className="absolute -left-[43px] top-0.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F4761C] bg-white font-['DM_Sans'] text-xs font-extrabold text-[#0E2A5E] tabular-nums"
                        aria-hidden="true"
                      >
                        {st.step}
                      </span>
                      <h3 className="text-base font-bold text-[#0E2A5E]">{st.title}</h3>
                      <p className="mt-1 text-sm text-[#3D5080]">{st.description}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div id="industries" className="scroll-mt-28 rounded-2xl border border-[#CDD9F0] bg-white p-7">
                <h2 className="heading-h3 text-[#0E2A5E]">Industries Served</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {service.industries.map((ind) => (
                    <div key={ind} className="overflow-hidden rounded-xl border border-[#CDD9F0]">
                      <OptimizedImage
                        src={IMAGES.industries[ind] || IMAGES.fallbacks.service}
                        alt={`${ind} industry`}
                        width={640}
                        height={480}
                        aspectRatio="4 / 3"
                      />
                      <p className="px-3 py-2 text-xs font-semibold text-[#0E2A5E]">{ind}</p>
                    </div>
                  ))}
                </div>
              </div>

              {service.faqs?.length > 0 ? (
                <div id="faqs" className="scroll-mt-28">
                  <h2 className="heading-h3 mb-4 text-[#0E2A5E]">Frequently Asked Questions</h2>
                  <FAQAccordion items={service.faqs} />
                </div>
              ) : null}
            </div>

            {/* Sticky Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-[#CDD9F0] bg-white p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#667085]">
                  On This Page
                </p>
                <nav className="flex flex-col gap-1" aria-label="Service sections">
                  {TOC_SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className={cn(
                        'rounded-lg px-3 py-2 text-sm transition-colors',
                        activeId === sec.id
                          ? 'bg-[#F0F5FC] font-semibold text-[#0E2A5E]'
                          : 'text-[#667085] hover:bg-[#F8FBFF] hover:text-[#0E2A5E]',
                      )}
                    >
                      {sec.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl bg-[#0E2A5E] p-6 text-white">
                <h3 className="text-lg font-bold text-white">Need Guidance?</h3>
                <p className="mt-2 text-sm text-slate-200">
                  Submit your requirements for {service.title} and schedule a discussion with our team.
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  className="mt-4 w-full"
                  to={`/consultation?service=${encodeURIComponent(service.slug)}`}
                >
                  Schedule Consultation
                </Button>
              </div>

              <div className="rounded-2xl border border-[#CDD9F0] bg-white p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#667085]">
                  Related Services
                </p>
                <ul className="space-y-2">
                  {related.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        to={`/services/${rel.slug}`}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#0E2A5E] hover:bg-[#F0F5FC]"
                      >
                        <span>{rel.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <ConsultationCTA serviceSlug={service.slug} />
    </>
  );
}
