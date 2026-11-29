import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppRoute } from '../types';
import { BuildXLogo } from './BuildXLogo';

interface PublicHeaderProps {
  currentRoute: AppRoute;
  activeAnchor?: string | null;
  onNavigate: (
    route: AppRoute,
    options?: { scrollToSection?: string; redirect?: string }
  ) => void;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  currentRoute,
  activeAnchor,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: {
    label: string;
    route: AppRoute;
    section?: string;
    isActive: boolean;
  }[] = [
    {
      label: 'Home',
      route: 'landing',
      isActive: currentRoute === 'landing' && !activeAnchor,
    },
    {
      label: 'About',
      route: 'landing',
      section: 'about',
      isActive: currentRoute === 'landing' && activeAnchor === 'about',
    },
    {
      label: 'Projects',
      route: 'landing',
      section: 'projects',
      isActive:
        (currentRoute === 'landing' && activeAnchor === 'projects') ||
        currentRoute === 'projects',
    },
    {
      label: 'Explore',
      route: 'explore',
      isActive: currentRoute === 'explore',
    },
    {
      label: 'Contact',
      route: 'landing',
      section: 'contact',
      isActive: currentRoute === 'landing' && activeAnchor === 'contact',
    },
  ];

  const handleLinkClick = (route: AppRoute, section?: string) => {
    setMobileOpen(false);
    onNavigate(route, { scrollToSection: section });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
        <BuildXLogo onClick={() => handleLinkClick('landing')} />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 h-full" aria-label="Public Navigation">
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.route, item.section)}
              className={`relative h-full inline-flex items-center px-0.5 text-[15px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                item.isActive
                  ? 'text-[#0055F5]'
                  : 'text-[#334155] hover:text-[#0055F5]'
              }`}
            >
              {item.label}
              {item.isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-t-full bg-[#0055F5]" />
              )}
            </button>
          ))}
        </nav>

        {/* Auth Actions */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className={`px-5 py-2 rounded-xl text-[14px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
              currentRoute === 'login'
                ? 'border-[#0055F5] bg-[#EBF3FF] text-[#0055F5]'
                : 'border-[#0055F5]/60 text-[#0B1026] bg-white hover:bg-[#F0F6FF] hover:text-[#0055F5]'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => onNavigate('signup')}
            className="px-5 py-2 rounded-xl text-[14px] font-semibold text-white bg-[#0055F5] hover:bg-[#0043B3] shadow-sm shadow-blue-500/20 transition-all whitespace-nowrap cursor-pointer"
          >
            Sign Up
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-2 shadow-lg">
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.route, item.section)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-[15px] font-semibold ${
                item.isActive
                  ? 'bg-[#EBF3FF] text-[#0055F5]'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 flex items-center gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('login');
              }}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-[#0055F5] border border-[#0055F5]/50 bg-white"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('signup');
              }}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0055F5]"
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
