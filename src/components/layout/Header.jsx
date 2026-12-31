import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Calculator,
  TrendingUp,
  Briefcase,
  Landmark,
  Rocket,
} from 'lucide-react';
import BRAND from '@/config/brand.config';
import { SERVICE_NAV_ITEMS, TOOL_NAV_ITEMS } from '@/config/navigation.config';
import { IMAGES } from '@/config/images.config';
import { Button } from '@/components/common/Button';
import { cn } from '@/utils/format';

const SERVICE_ICON_MAP = {
  'audit-assurance': ShieldCheck,
  'taxation-advisory': Calculator,
  'financial-advisory': TrendingUp,
  'virtual-cfo': Briefcase,
  'msme-funding-advisory': Landmark,
  'startup-advisory': Rocket,
};

export function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinkClass = ({ isActive }) =>
    cn(
      'relative inline-flex items-center whitespace-nowrap px-1 py-2 text-[14px] xl:text-[15px] font-medium transition-colors',
      isActive ? 'text-[#0E2A5E] font-semibold' : 'text-[#3D5080] hover:text-[#0E2A5E]',
      isActive &&
        'after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-[#F4761C]',
    );

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md transition-shadow duration-200',
        scrolled ? 'border-[#CDD9F0] shadow-sm' : 'border-[#CDD9F0]/60',
      )}
    >
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <div className="mx-auto flex h-[72px] lg:h-[82px] w-full max-w-[1500px] items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-12">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label={`${BRAND.firmName} Home`}>
          <img
            src={BRAND.logo}
            alt={BRAND.firmName}
            className="h-11 sm:h-12 w-auto rounded-md object-contain"
            width={48}
            height={48}
          />
          <div className="flex flex-col leading-tight">
            <span className="font-['DM_Sans'] text-[17px] sm:text-lg font-extrabold text-[#0E2A5E]">
              {BRAND.firmName}
            </span>
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C6B8A]">
              {BRAND.firmSubtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="menu"
              onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
              className={cn(
                'inline-flex items-center gap-1 px-1 py-2 text-sm font-medium transition-colors cursor-pointer',
                pathname.startsWith('/services')
                  ? 'text-[#0E2A5E] font-semibold'
                  : 'text-[#3D5080] hover:text-[#0E2A5E]',
              )}
            >
              Services
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform duration-150',
                  openDropdown === 'services' && 'rotate-180',
                )}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'services' ? (
              <div
                role="menu"
                className="absolute left-1/2 top-full w-[760px] -translate-x-1/3 pt-2.5"
              >
                <div className="grid grid-cols-[1fr_240px] overflow-hidden rounded-2xl border border-[#CDD9F0] bg-white shadow-2xl">
                  <div className="p-5">
                    <p className="mb-3 px-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#667085]">
                      Core Practice Areas
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {SERVICE_NAV_ITEMS.map((item) => {
                        const Icon = SERVICE_ICON_MAP[item.slug] || ShieldCheck;
                        return (
                          <Link
                            key={item.slug}
                            to={`/services/${item.slug}`}
                            role="menuitem"
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F0F5FC]"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0F5FC] text-[#0E2A5E] transition-colors group-hover:bg-[#0E2A5E] group-hover:text-white">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#0E2A5E] group-hover:text-[#E0650E]">
                                {item.title}
                              </p>
                              <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-[#667085]">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="mt-4 border-t border-[#CDD9F0] pt-3 px-2">
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E2A5E] hover:text-[#E0650E]"
                      >
                        View all six practice areas
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                  <div className="relative flex flex-col justify-end overflow-hidden bg-[#071A3E] p-5 text-white">
                    <img
                      src={IMAGES.home.whyChooseUs.src}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover opacity-30"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071A3E] via-[#0E2A5E]/80 to-[#071A3E]/50" aria-hidden="true" />
                    <div className="relative">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#F4761C]">
                        Advisory Desk
                      </p>
                      <p className="mt-1.5 text-sm font-bold leading-snug text-white">
                        Need help choosing the right service?
                      </p>
                      <Link
                        to="/consultation"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4761C] hover:text-white"
                      >
                        Schedule Consultation
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <NavLink to="/industries" className={navLinkClass}>
            Industries
          </NavLink>
          <NavLink to="/blog" className={navLinkClass}>
            Insights
          </NavLink>

          {/* Tools Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('tools')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'tools'}
              aria-haspopup="menu"
              onClick={() => setOpenDropdown(openDropdown === 'tools' ? null : 'tools')}
              className={cn(
                'inline-flex items-center gap-1 px-1 py-2 text-sm font-medium transition-colors cursor-pointer',
                pathname.startsWith('/tools')
                  ? 'text-[#0E2A5E] font-semibold'
                  : 'text-[#3D5080] hover:text-[#0E2A5E]',
              )}
            >
              Tools
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform duration-150',
                  openDropdown === 'tools' && 'rotate-180',
                )}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'tools' ? (
              <div role="menu" className="absolute right-0 top-full w-[300px] pt-2">
                <div className="rounded-2xl border border-[#CDD9F0] bg-white p-3 shadow-xl">
                  {TOOL_NAV_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      role="menuitem"
                      className="block rounded-xl p-3 transition-colors hover:bg-[#F0F5FC]"
                    >
                      <p className="text-sm font-semibold text-[#0E2A5E]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#667085]">{item.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="primary" size="sm" to="/consultation">
            Schedule Consultation
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#CDD9F0] text-[#0E2A5E] lg:hidden cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Full-Screen Slide-In Drawer via Portal (escapes header backdrop-blur containing block) */}
      {mobileOpen && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="fixed inset-0 z-[100] flex justify-end lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              {/* Backdrop */}
              <div
                className="fixed inset-0 bg-[#071A3E]/60 backdrop-blur-[2px]"
                onClick={() => setMobileOpen(false)}
                aria-hidden="true"
              />

              {/* Drawer Panel */}
              <div className="relative z-10 flex h-full max-h-dvh w-full max-w-[340px] flex-col bg-white shadow-2xl overflow-hidden">
                <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-[#CDD9F0] px-4">
                  <Link
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5"
                  >
                    <img
                      src={BRAND.logo}
                      alt={BRAND.firmName}
                      className="h-10 w-auto rounded object-contain"
                      width={40}
                      height={40}
                    />
                    <div className="leading-tight">
                      <p className="font-['DM_Sans'] text-[16px] font-extrabold text-[#0E2A5E]">
                        {BRAND.firmName}
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6B8A]">
                        {BRAND.firmSubtitle}
                      </p>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CDD9F0] text-[#0E2A5E] hover:bg-[#F0F5FC] cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-4 py-5"
                  style={{ WebkitOverflowScrolling: 'touch' }}
                  aria-label="Mobile navigation"
                >
                  <div className="flex flex-col gap-1">
                    <NavLink
                      to="/"
                      end
                      className={({ isActive }) =>
                        cn(
                          'min-h-[46px] flex items-center rounded-xl px-3.5 text-[15px] font-medium transition-colors',
                          isActive
                            ? 'bg-[#F0F5FC] font-semibold text-[#0E2A5E]'
                            : 'text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E]',
                        )
                      }
                    >
                      Home
                    </NavLink>
                    <NavLink
                      to="/about"
                      className={({ isActive }) =>
                        cn(
                          'min-h-[46px] flex items-center rounded-xl px-3.5 text-[15px] font-medium transition-colors',
                          isActive
                            ? 'bg-[#F0F5FC] font-semibold text-[#0E2A5E]'
                            : 'text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E]',
                        )
                      }
                    >
                      About Us
                    </NavLink>

                    <div>
                      <button
                        type="button"
                        className="w-full min-h-[46px] flex items-center justify-between rounded-xl px-3.5 text-[15px] font-medium text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E] cursor-pointer"
                        aria-expanded={mobileExpanded === 'services'}
                        onClick={() =>
                          setMobileExpanded(mobileExpanded === 'services' ? null : 'services')
                        }
                      >
                        <span>Services</span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 transition-transform duration-200',
                            mobileExpanded === 'services' && 'rotate-180 text-[#F4761C]',
                          )}
                        />
                      </button>
                      {mobileExpanded === 'services' ? (
                        <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-[#CDD9F0] pl-3">
                          {SERVICE_NAV_ITEMS.map((item) => (
                            <Link
                              key={item.slug}
                              to={`/services/${item.slug}`}
                              className="min-h-[42px] flex items-center rounded-lg px-2.5 text-sm text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E]"
                            >
                              {item.title}
                            </Link>
                          ))}
                          <Link
                            to="/services"
                            className="min-h-[42px] flex items-center rounded-lg px-2.5 text-sm font-semibold text-[#E0650E]"
                          >
                            View all services →
                          </Link>
                        </div>
                      ) : null}
                    </div>

                    <NavLink
                      to="/industries"
                      className={({ isActive }) =>
                        cn(
                          'min-h-[46px] flex items-center rounded-xl px-3.5 text-[15px] font-medium transition-colors',
                          isActive
                            ? 'bg-[#F0F5FC] font-semibold text-[#0E2A5E]'
                            : 'text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E]',
                        )
                      }
                    >
                      Industries
                    </NavLink>
                    <NavLink
                      to="/blog"
                      className={({ isActive }) =>
                        cn(
                          'min-h-[46px] flex items-center rounded-xl px-3.5 text-[15px] font-medium transition-colors',
                          isActive
                            ? 'bg-[#F0F5FC] font-semibold text-[#0E2A5E]'
                            : 'text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E]',
                        )
                      }
                    >
                      Insights &amp; Blog
                    </NavLink>

                    <div>
                      <button
                        type="button"
                        className="w-full min-h-[46px] flex items-center justify-between rounded-xl px-3.5 text-[15px] font-medium text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E] cursor-pointer"
                        aria-expanded={mobileExpanded === 'tools'}
                        onClick={() =>
                          setMobileExpanded(mobileExpanded === 'tools' ? null : 'tools')
                        }
                      >
                        <span>Financial Tools</span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 transition-transform duration-200',
                            mobileExpanded === 'tools' && 'rotate-180 text-[#F4761C]',
                          )}
                        />
                      </button>
                      {mobileExpanded === 'tools' ? (
                        <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-[#CDD9F0] pl-3">
                          {TOOL_NAV_ITEMS.map((item) => (
                            <Link
                              key={item.href}
                              to={item.href}
                              className="min-h-[42px] flex items-center rounded-lg px-2.5 text-sm text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E]"
                            >
                              {item.title}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <NavLink
                      to="/contact"
                      className={({ isActive }) =>
                        cn(
                          'min-h-[46px] flex items-center rounded-xl px-3.5 text-[15px] font-medium transition-colors',
                          isActive
                            ? 'bg-[#F0F5FC] font-semibold text-[#0E2A5E]'
                            : 'text-[#3D5080] hover:bg-[#F0F5FC] hover:text-[#0E2A5E]',
                        )
                      }
                    >
                      Contact
                    </NavLink>
                  </div>
                </nav>

                <div className="shrink-0 border-t border-[#CDD9F0] bg-[#F8FBFF] p-4">
                  <Button variant="primary" to="/consultation" className="w-full">
                    Schedule Consultation
                  </Button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </header>
  );
}
