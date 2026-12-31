import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  HelpCircle,
  CalendarClock,
  Download,
  User,
  LogOut,
  Menu,
  X,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  Images,
} from 'lucide-react';
import BRAND from '@/config/brand.config';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils/format';

const ADMIN_NAV = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Hero Slides', to: '/admin/hero-slides', icon: Images },
  { label: 'Articles', to: '/admin/articles', icon: FileText },
  { label: 'Consultations', to: '/admin/consultations', icon: MessageSquare },
  { label: 'FAQs', to: '/admin/faqs', icon: HelpCircle },
  { label: 'Compliance', to: '/admin/compliance', icon: CalendarClock },
  { label: 'Downloads', to: '/admin/downloads', icon: Download },
  { label: 'Profile', to: '/admin/profile', icon: User },
];

export function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const mainRef = useRef(null);

  // Scroll admin main content to top on route change (never scrolls sidebar/header)
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
    setSidebarOpen(false);
  }, [pathname]);

  // Escape key closes mobile drawer
  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [sidebarOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const currentNavItem =
    ADMIN_NAV.find((item) => (item.end ? pathname === item.to : pathname.startsWith(item.to))) ||
    ADMIN_NAV[0];

  const renderSidebarContent = ({ isMobile = false } = {}) => {
    const isCollapsed = !isMobile && collapsed;
    return (
      <div className="flex h-full flex-col bg-[#071A3E] text-slate-200">
        {/* Stationary Sidebar Brand */}
        <div
          className={cn(
            'flex h-[68px] shrink-0 items-center border-b border-white/10',
            isCollapsed ? 'justify-center px-2' : 'justify-between px-5',
          )}
        >
          <Link to="/admin" className="flex items-center gap-2.5 min-w-0" title="Admin Console">
            <img
              src={BRAND.logo}
              alt={BRAND.firmName}
              className="h-9 w-auto shrink-0 rounded bg-white p-0.5 object-contain"
              width={36}
              height={36}
            />
            {!isCollapsed ? (
              <div className="min-w-0 leading-tight">
                <p className="truncate font-['DM_Sans'] text-sm font-bold text-white">
                  Admin Console
                </p>
                <p className="truncate text-[11px] text-slate-400">{BRAND.firmName}</p>
              </div>
            ) : null}
          </Link>
          {isMobile ? (
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label="Close navigation menu"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          ) : null}
        </div>

        {/* Independently Scrollable Sidebar Nav */}
        <nav
          className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 py-4"
          aria-label="Admin navigation"
        >
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={isCollapsed ? item.label : undefined}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-[44px] items-center rounded-xl text-sm font-medium transition-colors',
                    isCollapsed ? 'justify-center px-2' : 'gap-3 px-3.5',
                    isActive
                      ? 'bg-[#F4761C] text-white font-semibold shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white',
                  )
                }
              >
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                {!isCollapsed ? <span className="truncate">{item.label}</span> : null}
              </NavLink>
            );
          })}
        </nav>

        {/* Stationary Sidebar Footer */}
        <div className="shrink-0 space-y-1 border-t border-white/10 p-3">
          <Link
            to="/"
            title={isCollapsed ? 'View Public Website' : undefined}
            className={cn(
              'flex min-h-[40px] items-center rounded-lg text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white',
              isCollapsed ? 'justify-center px-2' : 'gap-2.5 px-3',
            )}
          >
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!isCollapsed ? <span className="truncate">View Public Website</span> : null}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? 'Sign Out' : undefined}
            className={cn(
              'flex w-full min-h-[40px] items-center rounded-lg text-xs font-medium text-red-300 hover:bg-red-500/15 hover:text-red-200 cursor-pointer',
              isCollapsed ? 'justify-center px-2' : 'gap-2.5 px-3',
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!isCollapsed ? <span className="truncate">Sign Out</span> : null}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-[#F8FBFF]">
      {/* Desktop Stationary Sidebar */}
      <aside
        className={cn(
          'hidden shrink-0 flex-col border-r border-white/10 transition-[width] duration-200 lg:flex',
          collapsed ? 'w-[76px]' : 'w-64',
        )}
      >
        {renderSidebarContent()}
      </aside>

      {/* Mobile Off-Canvas Sidebar Drawer */}
      {sidebarOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation drawer"
        >
          <div
            className="fixed inset-0 bg-[#071A3E]/60 backdrop-blur-[1px]"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-[290px] max-w-[85vw] shadow-2xl">
            {renderSidebarContent({ isMobile: true })}
          </aside>
        </div>
      ) : null}

      {/* Right Column: Persistent Admin Header + Independently Scrollable Main Content */}
      <div className="flex min-w-0 min-h-0 flex-1 flex-col">
        <header className="flex h-[60px] shrink-0 items-center justify-between gap-3 border-b border-[#CDD9F0] bg-white px-4 sm:px-6 lg:h-[68px] lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            {/* Mobile drawer toggle */}
            <button
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#CDD9F0] text-[#0E2A5E] hover:bg-[#F0F5FC] lg:hidden cursor-pointer"
              aria-label="Open admin navigation menu"
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Desktop collapse toggle */}
            <button
              type="button"
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#CDD9F0] text-[#0E2A5E] hover:bg-[#F0F5FC] lg:inline-flex cursor-pointer"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>

            <div className="min-w-0">
              <p className="truncate font-['DM_Sans'] text-sm sm:text-base font-bold text-[#0E2A5E]">
                {currentNavItem.label}
              </p>
              <p className="hidden truncate text-[11px] text-[#667085] sm:block">
                {BRAND.fullTitle}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-[#0E2A5E] leading-tight">
                {user?.name || 'Admin'}
              </p>
              <p className="text-xs text-[#667085] leading-tight">{user?.email}</p>
            </div>
            <Link
              to="/admin/profile"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E2A5E] text-sm font-bold text-white hover:bg-[#143B82]"
              aria-label="Admin profile"
            >
              {(user?.name || 'A').charAt(0).toUpperCase()}
            </Link>
          </div>
        </header>

        {/* Primary Vertical Scroll Container */}
        <main
          ref={mainRef}
          id="admin-main-content"
          className={cn(
            'min-w-0 min-h-0 flex-1 p-4 sm:p-6 lg:p-8',
            sidebarOpen ? 'overflow-hidden lg:overflow-y-auto' : 'overflow-y-auto',
          )}
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
