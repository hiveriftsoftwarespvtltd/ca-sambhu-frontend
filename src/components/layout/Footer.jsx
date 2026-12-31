import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import BRAND from '@/config/brand.config';
import { FOOTER_QUICK_LINKS, LEGAL_LINKS, SERVICE_NAV_ITEMS } from '@/config/navigation.config';
import { Container } from './LayoutPrimitives';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071A3E] text-slate-200">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img
                src={BRAND.logo}
                alt={BRAND.firmName}
                className="h-12 w-auto rounded-md bg-white p-0.5 object-contain"
                width={48}
                height={48}
              />
              <div>
                <p className="font-['DM_Sans'] text-base font-bold text-white">
                  {BRAND.firmName}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-slate-300">
                  {BRAND.firmSubtitle}
                </p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Independent Chartered Accountancy and financial advisory firm supporting businesses
              with audit, taxation, compliance, Virtual CFO, funding, and startup advisory.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-300 transition-colors hover:text-[#F4761C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Core Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_NAV_ITEMS.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/services/${item.slug}`}
                    className="text-slate-300 transition-colors hover:text-[#F4761C]"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {BRAND.email ? (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F4761C]" aria-hidden="true" />
                  <a href={`mailto:${BRAND.email}`} className="hover:text-white break-all">
                    {BRAND.email}
                  </a>
                </li>
              ) : null}
              {BRAND.phone ? (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F4761C]" aria-hidden="true" />
                  <a href={`tel:${BRAND.phone}`} className="hover:text-white">
                    {BRAND.phone}
                  </a>
                </li>
              ) : null}
              {BRAND.address ? (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F4761C]" aria-hidden="true" />
                  <span>{BRAND.address}</span>
                </li>
              ) : null}
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F4761C]" aria-hidden="true" />
                <span>{BRAND.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            © {year} {BRAND.fullTitle}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-xs">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-slate-300 transition-colors hover:text-[#F4761C]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
