import { Container, Section } from '@/components/layout/LayoutPrimitives';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { ConsultationCTA } from '@/components/common/ConsultationCTA';
import { SEO } from '@/components/seo/SEO';
import { INDUSTRIES_DATA } from '@/content/industriesData';
import { IMAGES } from '@/config/images.config';

export function IndustriesPage() {
  return (
    <>
      <SEO
        title="Industries We Serve"
        description="Audit, taxation, compliance, and financial advisory tailored to key business sectors."
        path="/industries"
      />
      <section className="relative overflow-hidden bg-[#071A3E] py-16 text-white md:py-20">
        <img
          src={IMAGES.hero[2].src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071A3E]/88 via-[#0E2A5E]/65 to-[#071A3E]/38"
          aria-hidden="true"
        />
        <Container className="relative">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Industries' }]} light />
          <h1 className="heading-h1 max-w-3xl text-white">Industries We Serve</h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg text-slate-200">
            Sector-aware accounting, audit, and tax advisory built around the operational realities
            of each business vertical.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_DATA.map((industry) => (
              <div
                key={industry.name}
                className="group overflow-hidden rounded-2xl border border-[#CDD9F0] bg-white transition-shadow hover:shadow-md"
              >
                <OptimizedImage
                  src={industry.image}
                  alt={`${industry.name} industry advisory`}
                  width={640}
                  height={480}
                  aspectRatio="4 / 3"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                />
                <div className="p-6">
                  <h2 className="text-lg font-bold text-[#0E2A5E]">{industry.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D5080]">
                    {industry.description}
                  </p>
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
