import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Calculator,
  TrendingUp,
  Briefcase,
  Landmark,
  Rocket,
  ArrowRight,
} from 'lucide-react';
import { Container, Section } from '@/components/layout/LayoutPrimitives';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { ConsultationCTA } from '@/components/common/ConsultationCTA';
import { SEO } from '@/components/seo/SEO';
import { SERVICES_DATA } from '@/content/services/servicesData';
import { IMAGES } from '@/config/images.config';

const ICON_MAP = { ShieldCheck, Calculator, TrendingUp, Briefcase, Landmark, Rocket };

export function ServicesPage() {
  return (
    <>
      <SEO
        title="Our Services"
        description="Explore our six core Chartered Accountancy and financial advisory practice areas."
        path="/services"
      />
      <section className="relative overflow-hidden bg-[#071A3E] py-16 text-white md:py-20">
        <img
          src={IMAGES.hero[0].src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071A3E]/88 via-[#0E2A5E]/65 to-[#071A3E]/38"
          aria-hidden="true"
        />
        <Container className="relative">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} light />
          <h1 className="heading-h1 max-w-3xl text-white">Our Services</h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg text-slate-200">
            Comprehensive audit, taxation, compliance, funding, Virtual CFO, and startup advisory
            engagements.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service) => {
              const Icon = ICON_MAP[service.icon] || ShieldCheck;
              const imgMeta = IMAGES.services[service.slug];
              return (
                <article
                  key={service.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#CDD9F0] bg-white transition-shadow hover:shadow-lg"
                >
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
                    <h2 className="text-xl font-bold text-[#0E2A5E]">{service.title}</h2>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#3D5080]">
                      {service.overview}
                    </p>
                    <Link
                      to={`/services/${service.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E2A5E] hover:text-[#E0650E]"
                    >
                      Explore Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <ConsultationCTA />
    </>
  );
}
