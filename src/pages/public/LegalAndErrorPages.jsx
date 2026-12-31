import { Container, Section } from '@/components/layout/LayoutPrimitives';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { Button } from '@/components/common/Button';
import { SEO } from '@/components/seo/SEO';
import BRAND from '@/config/brand.config';

function LegalShell({ title, path, children }) {
  return (
    <>
      <SEO title={title} path={path} />
      <section className="bg-[#071A3E] py-12 text-white">
        <Container>
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: title }]} light />
          <h1 className="heading-h2 text-white">{title}</h1>
        </Container>
      </section>
      <Section>
        <Container className="max-w-4xl">
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <strong>Draft Notice:</strong> This legal page is a placeholder draft and requires review
            and formal approval by {BRAND.fullTitle} before production release.
          </div>
          <div className="prose-article rounded-2xl border border-[#CDD9F0] bg-white p-7 md:p-10">
            {children}
          </div>
        </Container>
      </Section>
    </>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy" path="/privacy-policy">
      <h2>Information We Collect</h2>
      <p>
        When you submit a consultation request through this website, we collect your name, email
        address, phone number, selected topic, preferred date and time, and any optional message
        you choose to share.
      </p>
      <h2>How Information Is Used</h2>
      <p>
        Submitted details are used solely to review and respond to your inquiry. Please do not
        submit sensitive identifiers such as PAN, Aadhaar, or banking credentials via general forms.
      </p>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell title="Terms & Conditions" path="/terms-and-conditions">
      <h2>General Information</h2>
      <p>
        Content on this website is provided for general informational purposes only and does not
        constitute professional accounting, tax, or legal advice.
      </p>
      <h2>Engagement Terms</h2>
      <p>
        A formal client-advisor relationship begins only upon execution of a written engagement
        letter accepted by both parties.
      </p>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  return (
    <LegalShell title="Professional Disclaimer" path="/disclaimer">
      <h2>Informational Purpose</h2>
      <p>
        {BRAND.fullTitle} publishes financial calculators, articles, and service summaries for
        general awareness. Users should obtain specific professional advice before acting on any
        regulatory or tax matter.
      </p>
      <h2>Calculator Estimates</h2>
      <p>
        The GST Calculator provides arithmetic estimates strictly based on the values, rate, and
        supply type entered by the user. It does not determine statutory GST applicability, cess,
        exemptions, or place-of-supply rules.
      </p>
    </LegalShell>
  );
}

export function NotFoundPage() {
  return (
    <Section className="min-h-[60vh] flex items-center">
      <Container className="text-center">
        <SEO title="Page Not Found" path="/404" noIndex />
        <p className="text-sm font-bold uppercase tracking-widest text-[#F4761C]">Error 404</p>
        <h1 className="mt-2 heading-h1 text-[#0E2A5E]">Page Not Found</h1>
        <p className="mx-auto mt-3 max-w-md text-[#3D5080]">
          The page you are looking for may have been moved or does not exist.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Button variant="primary" to="/">Go to Homepage</Button>
          <Button variant="secondary" to="/services">Explore Services</Button>
        </div>
      </Container>
    </Section>
  );
}

export function ForbiddenPage() {
  return (
    <Section className="min-h-[60vh] flex items-center">
      <Container className="text-center">
        <SEO title="Access Denied" path="/403" noIndex />
        <p className="text-sm font-bold uppercase tracking-widest text-[#DC2626]">Error 403</p>
        <h1 className="mt-2 heading-h1 text-[#0E2A5E]">Access Forbidden</h1>
        <p className="mx-auto mt-3 max-w-md text-[#3D5080]">
          You do not have permission to view this page. Please sign in with an authorized account.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Button variant="primary" to="/login">Sign In</Button>
          <Button variant="secondary" to="/">Return Home</Button>
        </div>
      </Container>
    </Section>
  );
}
