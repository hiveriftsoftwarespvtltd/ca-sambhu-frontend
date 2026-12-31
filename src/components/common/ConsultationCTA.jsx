import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/LayoutPrimitives';
import { Button } from '@/components/common/Button';
import { IMAGES } from '@/config/images.config';

export function ConsultationCTA({
  title = 'Looking for Structured Financial & Tax Guidance?',
  description = 'Discuss your audit, taxation, compliance, or advisory requirements with our team through a confidential consultation request.',
  serviceSlug,
}) {
  const consultationUrl = serviceSlug
    ? `/consultation?service=${encodeURIComponent(serviceSlug)}`
    : '/consultation';

  return (
    <section className="relative overflow-hidden bg-[#071A3E] py-16 md:py-20 text-white">
      <img
        src={IMAGES.home.consultationCta.src}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#071A3E]/95 via-[#0E2A5E]/88 to-[#071A3E]/85"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4761C]">
              Professional Advisory
            </p>
            <h2 className="mt-2 heading-h2 text-white">{title}</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">{description}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button variant="primary" size="lg" to={consultationUrl}>
              Request Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="outlineLight" size="lg" to="/contact">
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
