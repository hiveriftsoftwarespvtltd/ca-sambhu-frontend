import { CheckCircle2 } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/layout/LayoutPrimitives';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { ConsultationCTA } from '@/components/common/ConsultationCTA';
import { SEO } from '@/components/seo/SEO';
import { INDUSTRIES_DATA } from '@/content/industriesData';
import { SERVICES_DATA } from '@/content/services/servicesData';
import { IMAGES } from '@/config/images.config';
import BRAND from '@/config/brand.config';

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description={`Learn about ${BRAND.fullTitle}, our advisory philosophy, service expertise, and commitment to compliance.`}
        path="/about"
      />
      <section className="relative overflow-hidden bg-[#071A3E] py-16 text-white md:py-24">
        <img
          src={IMAGES.pages.aboutHero}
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
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} light />
          <h1 className="heading-h1 max-w-4xl text-balance text-white">About {BRAND.firmName}</h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-slate-200">
            Independent Chartered Accountancy practice supporting businesses with structured audit,
            taxation, compliance, and financial advisory.
          </p>
        </Container>
      </section>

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
              <h2 className="heading-h2 text-[#0E2A5E]">Firm Overview &amp; Philosophy</h2>
              <p className="mt-4 text-base leading-relaxed text-[#3D5080]">
                {BRAND.fullTitle} focuses on delivering disciplined accounting, assurance, and
                financial advisory services grounded in applicable statutory frameworks and clear
                documentation.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#3D5080]">
                {[
                  'Integrity and professional independence',
                  'Accuracy and reconciled documentation',
                  'Timely regulatory compliance awareness',
                  'Practical, business-oriented communication',
                  'Confidentiality of client records',
                ].map((val) => (
                  <li key={val} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B9A3F]" aria-hidden="true" />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Practice Scope"
            title="Six Integrated Service Lines"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service) => (
              <div key={service.slug} className="overflow-hidden rounded-2xl border border-[#CDD9F0] bg-white">
                <OptimizedImage
                  src={IMAGES.services[service.slug]?.card || IMAGES.fallbacks.service}
                  alt={service.title}
                  width={800}
                  height={450}
                  aspectRatio="16 / 9"
                />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#0E2A5E]">{service.title}</h3>
                  <p className="mt-2 text-sm text-[#3D5080]">{service.shortDescription}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHeading eyebrow="Sectors" title="Industries We Support" />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {INDUSTRIES_DATA.map((ind) => (
              <div key={ind.name} className="overflow-hidden rounded-xl border border-[#CDD9F0] bg-white">
                <OptimizedImage
                  src={ind.image}
                  alt={`${ind.name} sector`}
                  width={640}
                  height={480}
                  aspectRatio="4 / 3"
                />
                <div className="p-4">
                  <p className="text-sm font-bold text-[#0E2A5E]">{ind.name}</p>
                  <p className="mt-1 text-xs text-[#667085]">{ind.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <ConsultationCTA />
    </>
  );
}
