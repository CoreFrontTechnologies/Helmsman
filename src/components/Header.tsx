import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SERVICES } from '../data/services';

export const Header: React.FC = () => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isServicesActive = location.pathname.startsWith('/services');

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[14px] font-medium transition-colors py-1.5 ${
      isActive
        ? 'text-navy underline decoration-terracotta decoration-2 underline-offset-[6px]'
        : 'text-ink/80 hover:text-navy'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 group"
          aria-label="Helmsman home"
        >
          <BrandMark className="w-7 h-7 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-serif text-[23px] leading-none text-navy tracking-tight">
            Helmsman
          </span>
        </Link>

        {/* Center/Right: Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {/* Services Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 text-[14px] font-medium py-1.5 transition-colors ${
                isServicesActive
                  ? 'text-navy underline decoration-terracotta decoration-2 underline-offset-[6px]'
                  : 'text-ink/80 hover:text-navy'
              }`}
            >
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-[380px] rounded-xl bg-paper border border-border shadow-xl p-3 z-50"
              >
                <div className="px-3 py-2 border-b border-border mb-1.5 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate">
                    Advisory Services
                  </span>
                  <Link
                    to="/services"
                    className="text-xs font-medium text-terracotta hover:underline"
                  >
                    View overview →
                  </Link>
                </div>
                <div className="space-y-0.5">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      role="menuitem"
                      className="flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-ivory transition-colors group"
                    >
                      <span className="font-mono text-[11px] text-brass font-medium mt-0.5">
                        {service.number}
                      </span>
                      <div>
                        <div className="text-[13.5px] font-medium text-navy group-hover:text-terracotta transition-colors">
                          {service.title}
                        </div>
                        <div className="text-[12px] text-slate line-clamp-1 mt-0.5">
                          {service.shortDescription}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/industries" className={navLinkClass}>
            Industries &amp; use cases
          </NavLink>
          <NavLink to="/approach" className={navLinkClass}>
            Our approach
          </NavLink>
          <NavLink to="/work" className={navLinkClass}>
            Work
          </NavLink>
          <NavLink to="/insights" className={navLinkClass}>
            Insights
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/faqs" className={navLinkClass}>
            FAQs
          </NavLink>
        </nav>

        {/* Right: Primary Pill CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-terracotta hover:bg-[#9F4620] text-paper text-[13.5px] font-medium px-5 py-2.5 transition-colors shadow-sm"
          >
            Discuss a strategic challenge
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-paper text-navy hover:bg-ivory transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-border bg-paper px-4 py-5 space-y-3 max-h-[calc(100vh-72px)] overflow-y-auto">
          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              aria-expanded={mobileServicesOpen}
              className="w-full flex items-center justify-between py-2 text-[15px] font-medium text-navy"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileServicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="pl-3 mt-1 space-y-1 border-l border-border">
                <Link
                  to="/services"
                  className="block py-1.5 text-[14px] font-medium text-terracotta"
                >
                  Services overview
                </Link>
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="block py-1.5 text-[14px] text-ink/85 hover:text-navy"
                  >
                    {s.number}. {s.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/industries" className="block py-2 text-[15px] font-medium text-navy">
            Industries and use cases
          </Link>
          <Link to="/approach" className="block py-2 text-[15px] font-medium text-navy">
            Our approach
          </Link>
          <Link to="/work" className="block py-2 text-[15px] font-medium text-navy">
            Work
          </Link>
          <Link to="/insights" className="block py-2 text-[15px] font-medium text-navy">
            Insights
          </Link>
          <Link to="/about" className="block py-2 text-[15px] font-medium text-navy">
            About
          </Link>
          <Link to="/faqs" className="block py-2 text-[15px] font-medium text-navy">
            FAQs
          </Link>

          <div className="pt-3 border-t border-border">
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center rounded-full bg-terracotta hover:bg-[#9F4620] text-paper text-[14px] font-medium px-5 py-3 transition-colors"
            >
              Discuss a strategic challenge
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
