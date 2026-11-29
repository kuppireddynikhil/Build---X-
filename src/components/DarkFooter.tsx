import React from 'react';
import { Github, Globe, Linkedin, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { AppRoute } from '../types';
import { BuildXLogo } from './BuildXLogo';

interface DarkFooterProps {
  isAuthenticated: boolean;
  onNavigate: (
    route: AppRoute,
    options?: { scrollToSection?: string }
  ) => void;
  onToast: (title: string, description?: string) => void;
}

export const DarkFooter: React.FC<DarkFooterProps> = ({
  isAuthenticated,
  onNavigate,
  onToast,
}) => {
  return (
    <footer className="bg-[#0B162C] text-slate-300 border-t border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-4 space-y-4">
            <BuildXLogo
              variant="dark"
              onClick={() => onNavigate(isAuthenticated ? 'dashboard' : 'landing')}
            />
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              A college project platform to showcase, discover, collaborate and grow student innovations with Build-X admin verification and project guidance.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/70 border border-slate-700/80 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#5A9BFF]" />
              <span>Admin-Verified Student Repository</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display font-semibold text-white text-sm tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate(isAuthenticated ? 'dashboard' : 'landing')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              {!isAuthenticated && (
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('landing', { scrollToSection: 'about' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About
                  </button>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={() =>
                    isAuthenticated
                      ? onNavigate('projects')
                      : onNavigate('landing', { scrollToSection: 'projects' })
                  }
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Platform / Student Hub */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-semibold text-white text-sm tracking-wide uppercase">
              {isAuthenticated ? 'Student Hub' : 'Discover'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate(isAuthenticated ? 'projects' : 'explore')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {isAuthenticated ? 'Browse Projects' : 'Explore Projects'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate(isAuthenticated ? 'upload' : 'signup')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Upload Project
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(isAuthenticated ? 'guidance-request' : 'login')
                  }
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Request Guidance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onToast(
                      'Admin Verification Policy',
                      'All Build-X submissions are reviewed and verified by Build-X Administrators each semester.'
                    )
                  }
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Verification Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-semibold text-white text-sm tracking-wide uppercase">
              Contact Us
            </h4>
            <div className="space-y-2.5 text-sm text-slate-400">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#5A9BFF] shrink-0" />
                <span>buildx-support@svce.edu.in</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#5A9BFF] shrink-0" />
                <span>+91 9391353310</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#5A9BFF] mt-0.5 shrink-0" />
                <span>Sri Venkateswara College of Engineering, Tirupati</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 pt-2">
              {[
                { icon: Github, label: 'GitHub Organization' },
                { icon: Linkedin, label: 'Campus LinkedIn' },
                { icon: Globe, label: 'Campus Portal' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() =>
                    onToast(label, 'Opened campus link preview inside Build-X.')
                  }
                  className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#0055F5] text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Build-X Innovation Hub. Built for student creators.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() =>
                onToast(
                  'Privacy Policy',
                  'Student project metadata is shared strictly within verified campus networks.'
                )
              }
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() =>
                onToast(
                  'Campus Terms',
                  'Projects remain the intellectual property of their student creators.'
                )
              }
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
