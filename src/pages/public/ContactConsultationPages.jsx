import { useSearchParams } from 'react-router-dom';
import { Mail, Clock, ShieldAlert } from 'lucide-react';
import { Container, Section } from '@/components/layout/LayoutPrimitives';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { ConsultationForm } from '@/features/consultations/ConsultationForm';
import { SEO } from '@/components/seo/SEO';
import { IMAGES } from '@/config/images.config';
import BRAND from '@/config/brand.config';

export function ContactPage() {
  const [params] = useSearchParams();
  const serviceSlug = params.get('service') || '';

  return (
    <>
      <SEO
        title="Contact Us"
        description={`Send an inquiry to ${BRAND.fullTitle}.`}
        path="/contact"
      />
      <section className="relative overflow-hidden bg-[#071A3E] py-14 text-white md:py-20">
        <img
          src={IMAGES.pages.contactHero}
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
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} light />
          <h1 className="heading-h1 max-w-3xl text-white">Contact Our Practice</h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg text-slate-200">
            Have a question about audit, taxation, compliance, or advisory services? Submit your
            inquiry below.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
            <div className="rounded-2xl border border-[#CDD9F0] bg-white p-6 md:p-8">
              <h2 className="heading-h3 mb-6 text-[#0E2A5E]">Send an Enquiry</h2>
              <ConsultationForm preselectedServiceSlug={serviceSlug} />
            </div>
            <aside className="space-y-6">
              <div className="rounded-2xl border border-[#CDD9F0] bg-white p-6">
                <h3 className="text-lg font-bold text-[#0E2A5E]">Contact Details</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#3D5080]">
                  <li className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F4761C]" aria-hidden="true" />
                    <a href={`mailto:${BRAND.email}`} className="hover:text-[#0E2A5E] break-all">
                      {BRAND.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F4761C]" aria-hidden="true" />
                    <span>{BRAND.officeHours}</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>
                    For your security, do not share PAN numbers, Aadhaar details, bank passwords, or
                    confidential tax documents through this web form.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}

export function ConsultationPage() {
  const [params] = useSearchParams();
  const serviceSlug = params.get('service') || '';

  return (
    <>
      <SEO
        title="Schedule a Consultation"
        description={`Request a consultation with ${BRAND.fullTitle}.`}
        path="/consultation"
      />
      <section className="relative overflow-hidden bg-[#071A3E] py-14 text-white md:py-20">
        <img
          src={IMAGES.pages.contactHero}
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
            items={[{ label: 'Home', to: '/' }, { label: 'Consultation' }]}
            light
          />
          <h1 className="heading-h1 max-w-3xl text-white">Schedule a Consultation</h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg text-slate-200">
            Select your topic and preferred date/time. Submitting this form records your request for
            follow-up by our advisory team.
          </p>
        </Container>
      </section>

      <Section>
        <Container className="max-w-3xl">
          <div className="rounded-2xl border border-[#CDD9F0] bg-white p-6 md:p-10 shadow-sm">
            <ConsultationForm preselectedServiceSlug={serviceSlug} />
          </div>
        </Container>
      </Section>
    </>
  );
}
