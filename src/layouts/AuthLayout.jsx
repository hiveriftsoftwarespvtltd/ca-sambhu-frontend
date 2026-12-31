import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BRAND from '@/config/brand.config';
import { IMAGES } from '@/config/images.config';

export function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2 bg-[#F0F5FC]">
      {/* Desktop Visual Panel */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#071A3E] p-12 text-white">
        <img
          src={IMAGES.pages.authPanel}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#071A3E] via-[#0E2A5E]/80 to-[#071A3E]/60"
          aria-hidden="true"
        />
        <div className="relative">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={BRAND.logo}
              alt={BRAND.firmName}
              className="h-11 w-auto rounded-md bg-white p-0.5 object-contain"
              width={44}
              height={44}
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
        </div>

        <div className="relative max-w-md">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4761C]">
            Administrative Portal
          </p>
          <h2 className="mt-2 font-['DM_Sans'] text-3xl font-bold leading-tight text-white">
            Manage Content, Compliance &amp; Client Enquiries
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-200">
            Secure access for authorized administrators to publish insights, review consultation
            requests, and maintain compliance schedules.
          </p>
        </div>
      </div>

      {/* Form Panel */}
      <div className="flex flex-col">
          <div className="flex items-center justify-between px-4 py-6 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5 lg:hidden">
            <img
              src={BRAND.logo}
              alt={BRAND.firmName}
              className="h-9 w-auto rounded object-contain"
              width={36}
              height={36}
            />
            <span className="font-['DM_Sans'] text-sm font-bold text-[#0E2A5E]">
              {BRAND.firmName}
            </span>
          </Link>
          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-[#0E2A5E] hover:text-[#E0650E]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to website
          </Link>
        </div>
        <main className="flex flex-1 items-center justify-center px-4 pb-16 pt-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
