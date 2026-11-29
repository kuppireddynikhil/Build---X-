import React from 'react';
import { Lock, X } from 'lucide-react';
import { BuildXLogo } from './BuildXLogo';

interface AuthRequiredModalProps {
  isOpen: boolean;
  projectTitle?: string;
  onClose: () => void;
  onSignUp: () => void;
  onLogin: () => void;
}

export const AuthRequiredModal: React.FC<AuthRequiredModalProps> = ({
  isOpen,
  projectTitle,
  onClose,
  onSignUp,
  onLogin,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] bg-[#0B162C]/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unlock-project-heading"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl border border-slate-200/90 shadow-2xl shadow-blue-950/20 p-7 sm:p-8 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Brand & Lock Emblem */}
        <div className="flex flex-col items-center gap-3 mb-5">
          <BuildXLogo size="sm" />
          <div className="w-14 h-14 rounded-2xl bg-[#EBF3FF] border border-[#DCE1FF] text-[#0055F5] flex items-center justify-center shadow-xs">
            <Lock className="w-6 h-6" />
          </div>
        </div>

        <h2
          id="unlock-project-heading"
          className="font-display font-extrabold text-2xl text-[#0B1026] tracking-tight"
        >
          Unlock the Complete Project
        </h2>

        {projectTitle && (
          <p className="mt-1.5 text-xs font-bold text-[#0055F5] bg-[#F0F6FF] inline-block px-3 py-1 rounded-full">
            {projectTitle}
          </p>
        )}

        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          Join Build-X to explore complete project details, discover technologies, watch project demos and connect with student innovators.
        </p>

        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={onSignUp}
            className="w-full py-3 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white font-bold text-sm shadow-md shadow-blue-500/25 transition-all cursor-pointer"
          >
            Sign Up
          </button>

          <button
            type="button"
            onClick={onLogin}
            className="w-full py-3 rounded-xl bg-white hover:bg-[#F0F6FF] text-[#0055F5] border border-[#0055F5]/40 font-bold text-sm transition-colors cursor-pointer"
          >
            Login
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 text-xs font-semibold text-slate-500 hover:text-[#0B1026] underline-offset-4 hover:underline cursor-pointer"
        >
          Continue Browsing
        </button>
      </div>
    </div>
  );
};
