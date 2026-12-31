import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Calculator,
  TrendingUp,
  Briefcase,
  Landmark,
  Rocket,
  ArrowRight,
  CheckCircle2,
  Building2,
  Scale,
  Compass,
  FileCheck2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/layout/LayoutPrimitives';
import { Button } from '@/components/common/Button';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { FAQAccordion } from '@/components/common/FAQAccordion';
import { ConsultationCTA } from '@/components/common/ConsultationCTA';
import { CardGridSkeleton } from '@/components/feedback/Skeleton';
import { EmptyState } from '@/components/feedback/StateBlocks';
import { ScrollReveal } from '@/components/animation/MotionPrimitives';
import { SEO } from '@/components/seo/SEO';
import { MiniGstPreview } from '@/features/calculator/MiniGstPreview';
import { SERVICES_DATA } from '@/content/services/servicesData';
import { INDUSTRIES_DATA } from '@/content/industriesData';
import { IMAGES, getArticleFallbackImage } from '@/config/images.config';
import { useArticles } from '@/features/articles/useArticles';
import { useFaqs } from '@/features/faqs/useFaqs';
import { useHeroSlides } from '@/features/hero/useHeroSlides';
import { formatDate, cn, resolveImageUrl } from '@/utils/format';
import BRAND from '@/config/brand.config';

const ICON_MAP = {
  ShieldCheck,
  Calculator,
  TrendingUp,
  Briefcase,
  Landmark,
  Rocket,
};

const VALUE_PROPS = [
  {
    icon: Compass,
    title: 'Financial Advisory',
    description: 'Structured planning, analysis, and reporting to support clear executive decisions.',
  },
  {
    icon: Scale,
    title: 'Regulatory Compliance',
    description: 'Disciplined tracking of statutory obligations across tax, GST, and corporate law.',
  },
  {
    icon: Building2,
    title: 'Strategic Business Support',
    description: 'Practical finance perspective tailored to MSMEs, startups, and growing enterprises.',
  },
  {
    icon: FileCheck2,
    title: 'Independent Assurance',
    description: 'Objective audit and verification grounded in applicable standards and ethics.',
  },
];

const WHY_CHOOSE_US = [
  { title: 'Professional Expertise', description: 'Domain-focused practice spanning audit, direct/indirect tax, and corporate finance.' },
  { title: 'Customized Advisory', description: 'Engagements structured around your entity type, industry, and stage of growth.' },
  { title: 'Data-Driven Decisions', description: 'Emphasis on reconciled records, clear ratios, and realistic financial modeling.' },
  { title: 'Regulatory Awareness', description: 'Continuous alignment with applicable statutory timelines and reporting standards.' },
  { title: 'Long-Term Planning', description: 'Focus on sustainable financial discipline rather than short-term fixes.' },
  { title: 'Transparent Engagement', description: 'Clear scope, documented deliverables, and straightforward communication.' },
];

const ADVISORY_PROCESS = [
  { step: '01', phase: 'Discovery', title: 'Initial Discussion', description: 'Understand your business model, objectives, and immediate requirements.' },
  { step: '02', phase: 'Assessment', title: 'Financial Assessment', description: 'Review current records, compliance standing, and key risk areas.' },
  { step: '03', phase: 'Planning', title: 'Strategy Development', description: 'Outline a structured plan covering scope, timelines, and deliverables.' },
  { step: '04', phase: 'Execution', title: 'Implementation Support', description: 'Execute filings, audits, reports, or advisory workflows cleanly.' },
  { step: '05', phase: 'Monitoring', title: 'Monitoring & Reporting', description: 'Track key dates, variances, and action items systematically.' },
  { step: '06', phase: 'Continuity', title: 'Ongoing Advisory', description: 'Adjust plans thoughtfully as regulations and business goals evolve.' },
];

const DEFAULT_FAQS = [
  {
    question: 'What core services does Shambhu Kumar & Co. provide?',
    answer: 'Our practice spans Audit & Assurance, Taxation Advisory, Financial Advisory, Virtual CFO services, MSME Funding Advisory, and Startup Advisory.',
  },
  {
    question: 'How can I request a consultation?',
    answer: 'Submit your requirements and preferred date/time through the Consultation page. Our team will follow up using the contact details provided.',
  },
  {
    question: 'Is the GST Calculator connected to a live government portal?',
    answer: 'No. The GST Calculator is a frontend estimation tool that computes GST-exclusive and GST-inclusive values based on the rate and supply type you select.',
  },
];

export function HomePage() {
  const articlesQuery = useArticles({});
  const faqsQuery = useFaqs({});
  const heroSlidesQuery = useHeroSlides();

  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const apiSlides = Array.isArray(heroSlidesQuery.data) ? heroSlidesQuery.data : [];
  const slides =
    apiSlides.length > 0
      ? apiSlides.map((s) => ({
          src: resolveImageUrl(s.imageUrl),
          alt: s.altText || s.title,
          eyebrow: s.eyebrow,
          title: s.title,
          description: s.description,
          primaryCtaLabel: s.primaryCtaLabel || 'Schedule Consultation',
          primaryCtaLink: s.primaryCtaLink || '/consultation',
          secondaryCtaLabel: s.secondaryCtaLabel || 'Explore Our Services',
          secondaryCtaLink: s.secondaryCtaLink || '/services',
        }))
      : IMAGES.hero.map((s) => ({
          ...s,
          primaryCtaLabel: 'Schedule Consultation',
          primaryCtaLink: '/consultation',
          secondaryCtaLabel: 'Explore Our Services',
          secondaryCtaLink: '/services',
        }));

  useEffect(() => {
    if (slideIndex >= slides.length) setSlideIndex(0);
  }, [slideIndex, slides.length]);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let timer = null;
    const start = () => {
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        setSlideIndex((prev) => (prev + 1) % slides.length);
      }, 8000);
    };
    const onVisibility = () => {
      if (document.hidden) {
        if (timer) clearInterval(timer);
      } else {
        start();
      }
    };

    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      if (timer) clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [isPaused, slides.length]);

  const latestArticles = Array.isArray(articlesQuery.data) ? articlesQuery.data.slice(0, 3) : [];
  const faqItems =
    Array.isArray(faqsQuery.data) && faqsQuery.data.length > 0 ? faqsQuery.data : DEFAULT_FAQS;

  return (
    <>
      <SEO
        title="Chartered Accountants & Financial Advisory"
        description="Strategic financial solutions in audit & assurance, taxation advisory, financial advisory, Virtual CFO, MSME funding, and startup advisory."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AccountingService',
          name: BRAND.fullTitle,
          url: `https://${BRAND.domain}`,
        }}
      />

      {/* Section 1: Horizontal Hero Slider (Swiper-style slide + fadeInLeft text) */}
      <section
        className="relative overflow-hidden bg-[#071A3E] text-white min-h-[540px] md:min-h-[600px] lg:min-h-[650px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-roledescription="carousel"
        aria-label="Featured advisory services"
      >
        {/* Sliding Track */}
        <div
          className="hero-track min-h-[540px] md:min-h-[600px] lg:min-h-[650px]"
          style={{ transform: `translate3d(-${slideIndex * 100}%, 0, 0)` }}
        >
          {slides.map((slide, idx) => {
            const isActive = idx === slideIndex;
            return (
              <div
                key={slide.title}
                className={cn(
                  'hero-slide flex items-center min-h-[540px] md:min-h-[600px] lg:min-h-[650px]',
                  isActive && 'hero-slide-active',
                )}
                aria-hidden={!isActive}
              >
                <img
                  src={slide.src}
                  alt={isActive ? slide.alt : ''}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  decoding={idx === 0 ? 'sync' : 'async'}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#071A3E]/95 via-[#0E2A5E]/78 to-[#071A3E]/30"
                  aria-hidden="true"
                />

                <Container className="relative z-[2] py-16 pb-24 md:py-24 md:pb-28">
                  <div className="max-w-2xl px-1 sm:px-10 lg:px-12">
                    <p className="hero-anim-1 mb-4 inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4761C] backdrop-blur-sm">
                      {slide.eyebrow}
                    </p>
                    <h1 className="hero-anim-2 heading-h1 text-white">{slide.title}</h1>
                    <p className="hero-anim-3 mt-5 max-w-xl text-base md:text-lg leading-relaxed text-slate-100">
                      {slide.description}
                    </p>
                    <div className="hero-anim-4 mt-8 flex flex-wrap gap-3.5">
                      <Button variant="primary" size="lg" to={slide.primaryCtaLink} tabIndex={isActive ? 0 : -1}>
                        {slide.primaryCtaLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button variant="outlineLight" size="lg" to={slide.secondaryCtaLink} tabIndex={isActive ? 0 : -1}>
                        {slide.secondaryCtaLabel}
                      </Button>
                    </div>
                  </div>
                </Container>
              </div>
            );
          })}
        </div>

        {/* Vertically Centered Edge Arrows */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)}
          className="hero-nav-btn left-3 sm:left-5 lg:left-8"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setSlideIndex((prev) => (prev + 1) % slides.length)}
          className="hero-nav-btn right-3 sm:right-5 lg:right-8"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Centered Bottom Pill Pagination with Active Ring */}
        <div className="hero-pagination-pill" role="tablist" aria-label="Hero slides">
          {slides.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={idx === slideIndex}
              aria-label={`Slide ${idx + 1}: ${s.title}`}
              onClick={() => setSlideIndex(idx)}
              className="hero-pagination-dot"
            />
          ))}
        </div>
      </section>

      {/* Section 2: Professional Value Propositions (Structured Pillar Strip) */}
      <section className="relative z-10 border-b border-[#CDD9F0] bg-white">
        <Container className="py-0">
          <div className="grid divide-y divide-[#CDD9F0] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {VALUE_PROPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative flex items-start gap-4 px-2 py-7 sm:px-6 lg:py-9 transition-colors hover:bg-[#F8FBFF]"
                >
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#F4761C] transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0F5FC] text-[#0E2A5E] ring-1 ring-[#CDD9F0]/70 transition-colors duration-200 group-hover:bg-[#0E2A5E] group-hover:text-white group-hover:ring-[#0E2A5E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-['DM_Sans'] text-[11px] font-bold text-[#F4761C] tabular-nums">
                        0{idx + 1}
                      </span>
                      <h2 className="font-['DM_Sans'] text-[16px] font-bold text-[#0E2A5E] leading-snug">
                        {item.title}
                      </h2>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3D5080]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Section 3: Our Core Services (Image-Based 16:9 Cards) */}
      <Section id="services">
        <Container>
          <SectionHeading
            eyebrow="Practice Areas"
            title="Our Core Services"
            description="Structured Chartered Accountancy and advisory services tailored to businesses, startups, and MSMEs."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service, idx) => {
              const Icon = ICON_MAP[service.icon] || ShieldCheck;
              const imgMeta = IMAGES.services[service.slug];
              return (
                <ScrollReveal key={service.slug} delay={idx * 0.04}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#CDD9F0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E2A5E]/30 hover:shadow-lg">
                    <OptimizedImage
                      src={imgMeta?.card || IMAGES.fallbacks.service}
                      alt={imgMeta?.alt || service.title}
                      width={800}
                      height={450}
                      aspectRatio="16 / 9"
                      imgClassName="transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="flex flex-1 flex-col p-6">
                      <div className="mb-3 flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F0F5FC] text-[#0E2A5E]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                          {service.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-[#0E2A5E]">{service.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#3D5080]">
                        {service.shortDescription}
                      </p>
                      <Link
                        to={`/services/${service.slug}`}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E2A5E] transition-colors group-hover:text-[#E0650E]"
                      >
                        Explore Service
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Section 4: About the Firm (Image Left / Text Right) */}
      <Section tone="white">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <OptimizedImage
              src={IMAGES.home.aboutFirm.src}
              alt={IMAGES.home.aboutFirm.alt}
              width={1000}
              height={800}
              aspectRatio="5 / 4"
              className="rounded-2xl border border-[#CDD9F0] shadow-md"
            />
            <div>
              <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#E0650E]">
                About The Firm
              </p>
              <h2 className="heading-h2 text-[#0E2A5E]">
                Disciplined Financial Advisory Rooted in Compliance &amp; Integrity
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3D5080]">
                {BRAND.fullTitle} provides structured audit, taxation, compliance, and financial
                advisory services designed to help founders, directors, and business owners make
                informed decisions with clear, reconciled financial information.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#3D5080]">
                {[
                  'Objective financial reporting aligned with applicable standards',
                  'Proactive compliance tracking to avoid preventable delays',
                  'Clear communication of assumptions, risks, and trade-offs',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1B9A3F]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Button variant="navy" className="mt-7" to="/about">
                Learn About Our Firm
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 5: Why Choose Us (Refined Editorial List + Image) */}
      <Section tone="soft">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#F4761C]">
                Working With Us
              </p>
              <h2 className="heading-h2 text-[#0E2A5E]">
                Why Businesses Partner With Our Practice
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#3D5080]">
                Clear methodology, disciplined compliance calendars, and practical financial
                reporting aligned to your business goals.
              </p>
              <dl className="mt-7 divide-y divide-[#CDD9F0] border-t border-b border-[#CDD9F0]">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <div key={item.title} className="flex items-start gap-4 py-4">
                    <span className="font-['DM_Sans'] text-sm font-extrabold text-[#F4761C] tabular-nums pt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <dt className="text-[15px] font-bold text-[#0E2A5E]">{item.title}</dt>
                      <dd className="mt-0.5 text-sm leading-relaxed text-[#3D5080]">
                        {item.description}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
            <OptimizedImage
              src={IMAGES.home.whyChooseUs.src}
              alt={IMAGES.home.whyChooseUs.alt}
              width={1000}
              height={800}
              aspectRatio="5 / 4"
              className="rounded-2xl border border-[#CDD9F0] shadow-md"
            />
          </div>
        </Container>
      </Section>

      {/* Section 6: Industries We Serve (8 Featured on Home + Explore All CTA) */}
      <Section tone="white">
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F4761C]">
                Sector Experience
              </p>
              <h2 className="heading-h2 text-[#0E2A5E]">Industry-Focused Financial Advisory</h2>
              <p className="mt-2 max-w-2xl text-base text-[#3D5080]">
                Our advisory approach considers the financial, operational, and regulatory
                requirements of different business sectors.
              </p>
            </div>
            <Button variant="secondary" size="sm" to="/industries">
              Explore All {INDUSTRIES_DATA.length} Industries
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES_DATA.slice(0, 8).map((industry) => (
              <div
                key={industry.name}
                className="group overflow-hidden rounded-2xl border border-[#CDD9F0] bg-white transition-all hover:-translate-y-0.5 hover:border-[#0E2A5E]/30 hover:shadow-md"
              >
                <OptimizedImage
                  src={industry.image}
                  alt={`${industry.name} sector advisory`}
                  width={640}
                  height={480}
                  aspectRatio="4 / 3"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                />
                <div className="p-4">
                  <h3 className="text-[15px] font-bold text-[#0E2A5E]">{industry.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C6B8A]">
                    {industry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 7: Our Advisory Process (Balanced 12-Col Split + 2x3 Step Grid) */}
      <Section tone="soft">
        <Container>
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left Intro + Full-Color Visual Card */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F4761C]">
                  How We Work
                </p>
                <h2 className="heading-h2 text-[#0E2A5E]">Our Advisory Process</h2>
                <p className="mt-3 text-base leading-relaxed text-[#3D5080]">
                  A structured six-stage engagement model designed for clarity, accountability, and
                  timely delivery across every assignment.
                </p>
              </div>

              <div className="relative mt-6 overflow-hidden rounded-2xl border border-[#CDD9F0] shadow-md">
                <OptimizedImage
                  src={IMAGES.home.advisoryProcess.src}
                  alt={IMAGES.home.advisoryProcess.alt}
                  width={1000}
                  height={750}
                  aspectRatio="4 / 3"
                  className="w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071A3E]/90 via-[#071A3E]/55 to-transparent p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#FF944D]">
                    Structured Methodology
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    From initial scoping to ongoing compliance and advisory review.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Balanced 2x3 Connected Process Grid */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <ol className="grid flex-1 gap-4 sm:grid-cols-2 lg:gap-5">
                {ADVISORY_PROCESS.map((stage) => (
                  <li
                    key={stage.step}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#CDD9F0] bg-white p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4761C]/60 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2A5E] font-['DM_Sans'] text-sm font-extrabold text-white tabular-nums transition-colors group-hover:bg-[#F4761C]">
                          {stage.step}
                        </span>
                        <span className="rounded-full bg-[#F0F5FC] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0E2A5E]">
                          {stage.phase}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-[#0E2A5E]">{stage.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3D5080]">
                        {stage.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#CDD9F0] bg-white px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-sm font-medium text-[#3D5080]">
                  Have a specific audit, tax, or advisory requirement?
                </p>
                <Button variant="primary" size="sm" to="/consultation">
                  Start With Step 01
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 8: Financial Tools Spotlight (Interactive Mini GST Calculator) */}
      <Section tone="white">
        <Container>
          <div className="grid items-center gap-10 rounded-2xl border border-[#CDD9F0] bg-[#F0F5FC] p-6 sm:p-8 lg:grid-cols-2 lg:p-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4761C]">
                Financial Tools
              </p>
              <h2 className="mt-2 heading-h2 text-[#0E2A5E]">Interactive GST Calculator</h2>
              <p className="mt-3 text-base leading-relaxed text-[#3D5080]">
                Instantly estimate GST-exclusive and GST-inclusive amounts with automatic CGST and
                SGST splits right here. For inter-state IGST, custom rates, copy, and print support,
                open the full calculator.
              </p>
              <OptimizedImage
                src={IMAGES.home.financialTools.src}
                alt={IMAGES.home.financialTools.alt}
                width={1000}
                height={800}
                aspectRatio="16 / 9"
                className="mt-6 rounded-xl border border-[#CDD9F0]"
              />
            </div>
            <MiniGstPreview />
          </div>
        </Container>
      </Section>

      {/* Section 9: Latest Insights */}
      <Section>
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#E0650E]">
                Knowledge Center
              </p>
              <h2 className="heading-h2 text-[#0E2A5E]">Latest Insights &amp; Articles</h2>
            </div>
            <Button variant="secondary" size="sm" to="/blog">
              View All Articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          {articlesQuery.isLoading ? (
            <CardGridSkeleton count={3} />
          ) : articlesQuery.isError ? (
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#CDD9F0] bg-white px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-[#0E2A5E]">
                  Latest insights are temporarily unavailable.
                </p>
                <p className="mt-0.5 text-xs text-[#5C6B8A]">
                  Please retry in a moment or visit the Insights page.
                </p>
              </div>
              <Button variant="secondary" size="sm" onClick={() => articlesQuery.refetch()}>
                Retry
              </Button>
            </div>
          ) : latestArticles.length === 0 ? (
            <EmptyState
              title="No published articles yet"
              message="Check back soon for tax, GST, audit, and corporate compliance insights."
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {latestArticles.map((article) => (
                <article
                  key={article._id || article.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#CDD9F0] bg-white transition-shadow hover:shadow-md"
                >
                  <OptimizedImage
                    src={resolveImageUrl(article.featuredImage) || getArticleFallbackImage(article.category)}
                    fallbackSrc={getArticleFallbackImage(article.category)}
                    alt={article.title}
                    width={800}
                    height={450}
                    aspectRatio="16 / 9"
                    imgClassName="transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded-full bg-[#F0F5FC] px-2.5 py-0.5 font-semibold text-[#0E2A5E]">
                        {article.category}
                      </span>
                      <span className="text-[#667085]">{article.date || formatDate(article.createdAt)}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-[#0E2A5E]">
                      <Link to={`/blog/${article.slug}`} className="hover:text-[#E0650E]">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm text-[#3D5080]">
                      {article.excerpt}
                    </p>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E2A5E] hover:text-[#E0650E]"
                    >
                      Read Article
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </Section>

      {/* Section 10: FAQ (Two-Column with Support Image) */}
      <Section tone="white">
        <Container>
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
          />
          <div className="grid items-start gap-10 lg:grid-cols-[380px_1fr]">
            <OptimizedImage
              src={IMAGES.home.faqSupport.src}
              alt={IMAGES.home.faqSupport.alt}
              width={900}
              height={720}
              aspectRatio="5 / 4"
              className="rounded-2xl border border-[#CDD9F0] shadow-sm"
            />
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </Section>

      {/* Section 11: Full-Width Image Consultation CTA */}
      <ConsultationCTA />
    </>
  );
}
