import React, { useState } from 'react';
import {
  BarChart3,
  Code2,
  Eye,
  EyeOff,
  IdCard,
  Info,
  Lock,
  Mail,
  Rocket,
  User,
  Users,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/mockData';
import { AppRoute, DepartmentCode } from '../types';

const AUTH_STUDENTS_ASSET = '/assets/aistudio/students_group_alt_a96e9520.png';
const AUTH_CAMPUS_ASSET = '/assets/aistudio/campus_building_landscape_30d37c21.png';

interface AuthSuitePageProps {
  mode: 'login' | 'signup';
  redirectTarget?: string | null;
  onAuthenticate: (payload: {
    mode: 'login' | 'signup';
    name?: string;
    email: string;
    department?: DepartmentCode;
    rollNo?: string;
    year?: string;
  }) => void;
  onQuickDemoLogin: () => void;
  onSwitchMode: (mode: 'login' | 'signup') => void;
  onNavigate: (route: AppRoute) => void;
}

export const AuthSuitePage: React.FC<AuthSuitePageProps> = ({
  mode,
  redirectTarget,
  onAuthenticate,
  onQuickDemoLogin,
  onSwitchMode,
  onNavigate,
}) => {
  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showLoginPw, setShowLoginPw] = useState(false);

  // Sign Up state
  const [fullName, setFullName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [branch, setBranch] = useState<DepartmentCode | ''>('');
  const [year, setYear] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSignupPw, setShowSignupPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loginFeatures = [
    { label: 'Showcase Projects', icon: Code2 },
    { label: 'Collaborate with Peers', icon: Users },
    { label: 'Get Guidance from Admins', icon: Rocket },
    { label: 'Build Your Portfolio', icon: BarChart3 },
  ];

  const signupFeatures = [
    { label: 'Upload Your Projects', icon: Code2 },
    { label: 'Work in Teams', icon: Users },
    { label: 'Get Guidance from Admins', icon: Rocket },
    { label: 'Show Your Skills', icon: BarChart3 },
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setErrorMsg('Please enter your college email and password.');
      return;
    }
    onAuthenticate({ mode: 'login', email: loginEmail.trim() });
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!fullName.trim() || !rollNo.trim() || !signupEmail.trim() || !branch || !year) {
      setErrorMsg('Please complete all required student details.');
      return;
    }
    if (!signupEmail.toLowerCase().includes('.edu')) {
      setErrorMsg('Please use a valid college email ID (e.g., student@college.edu.in).');
      return;
    }
    if (signupPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    if (signupPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please re-enter your password.');
      return;
    }
    onAuthenticate({
      mode: 'signup',
      name: fullName.trim(),
      rollNo: rollNo.trim().toUpperCase(),
      email: signupEmail.trim(),
      department: branch as DepartmentCode,
      year,
    });
  };

  const isLogin = mode === 'login';
  const features = isLogin ? loginFeatures : signupFeatures;

  return (
    <div className="relative flex-1 min-h-[calc(100vh-72px)] bg-gradient-to-b from-[#EAF4FF] via-[#E5F1FF] to-[#D6E8FE] overflow-hidden flex flex-col">
      {/* Soft Illustrated Sky Clouds Backdrop (Matches Reference Canvas) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-white/40 blur-3xl" />
        <div className="absolute top-12 right-10 w-[520px] h-[520px] rounded-full bg-[#CFE4FF]/50 blur-3xl" />
        {/* Soft lower cloud bank behind campus */}
        <svg
          className="absolute bottom-[110px] left-0 w-full h-[210px] text-white/65"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,165 C90,125 180,115 270,138 C345,75 470,68 565,120 C650,92 750,98 830,136 C930,84 1070,86 1165,134 C1255,104 1360,110 1440,142 L1440,220 L0,220 Z" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-[#C7DFFE]/70 to-transparent" />
      </div>

      {/* Main Two-Column Auth Container */}
      <div className="relative z-10 max-w-[1160px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* =============================================================== */}
        {/* LEFT COLUMN: Branding, 4 Icon Features & Bottom Campus/Students */}
        {/* =============================================================== */}
        <div className="lg:col-span-5 relative flex flex-col justify-between pt-8 lg:pt-12">
          {/* Top Heading & 4 Feature Items */}
          <div className="relative z-20 space-y-4">
            {isLogin ? (
              <>
                <h1 className="font-display font-extrabold text-[40px] sm:text-[46px] text-[#0B1026] tracking-tight leading-[1.08]">
                  Welcome to
                  <br />
                  <span className="text-[#0055F5]">Build-X</span>
                </h1>
                <p className="text-[15.5px] text-[#334155] leading-relaxed max-w-[330px]">
                  A space for college students to showcase, build, and grow innovative projects.
                </p>
              </>
            ) : (
              <>
                <h1 className="font-display font-extrabold text-[38px] sm:text-[44px] text-[#0B1026] tracking-tight leading-[1.1]">
                  Join <span className="text-[#0055F5]">Build-X</span>
                </h1>
                <p className="text-[15.5px] text-[#334155] leading-relaxed max-w-[330px]">
                  Create your account and be a part of a community that builds, learns, and innovates together.
                </p>
              </>
            )}

            {/* 4 Clean Icon-Tile Feature Rows (Exact Reference Styling) */}
            <div className="pt-3 space-y-3.5">
              {features.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-[0_6px_16px_rgba(0,85,245,0.10)] border border-white flex items-center justify-center text-[#0055F5] shrink-0">
                      <Icon className="w-[18px] h-[18px]" strokeWidth={2.2} />
                    </div>
                    <span className="font-display font-bold text-[15px] text-[#0B1026] tracking-[-0.01em]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom-Anchored Campus Building + Exact 3-Student Illustration */}
          <div className="relative mt-10 lg:mt-6 min-h-[250px] sm:min-h-[295px] flex items-end justify-center lg:justify-start">
            {/* Crisp Campus Building Cutout Rising Behind the Students */}
            <img
              src={AUTH_CAMPUS_ASSET}
              alt="Build-X Campus Building"
              className="pointer-events-none select-none absolute bottom-0 -left-8 sm:-left-12 lg:-left-14 w-[124%] sm:w-[134%] lg:w-[144%] max-w-[590px] h-auto object-contain object-bottom z-0 opacity-95"
            />

            {/* Exact 3-Student Cutout Anchored Flush to Bottom */}
            <img
              src={AUTH_STUDENTS_ASSET}
              alt="Build-X College Students"
              className="relative z-10 w-[86%] sm:w-[82%] lg:w-[96%] max-w-[420px] h-auto object-contain object-bottom block select-none drop-shadow-[0_12px_22px_rgba(11,22,44,0.16)]"
            />
          </div>
        </div>

        {/* =============================================================== */}
        {/* RIGHT COLUMN: Pure White Elevated Auth Form Card                */}
        {/* =============================================================== */}
        <div className="lg:col-span-7 flex items-center justify-center lg:justify-end py-8 lg:py-10 relative z-20">
          <div
            className={`w-full ${
              isLogin ? 'max-w-[480px] p-7 sm:p-10' : 'max-w-[540px] p-7 sm:p-9'
            } bg-white rounded-[26px] shadow-[0_24px_60px_-14px_rgba(0,68,179,0.14)] border border-white/90`}
          >
            {redirectTarget && (
              <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-[#EBF3FF] border border-[#DCE1FF] text-xs font-semibold text-[#0055F5]">
                {isLogin ? 'Sign in' : 'Create your account'} to unlock the selected project details.
              </div>
            )}

            {errorMsg && (
              <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {errorMsg}
              </div>
            )}

            {isLogin ? (
              /* ---------------- SIGN IN CARD ---------------- */
              <div>
                <div className="mb-6">
                  <h2 className="font-display font-extrabold text-[28px] sm:text-[32px] text-[#0B1026] tracking-tight leading-snug">
                    Sign In to <span className="text-[#0055F5]">Build-X</span>
                  </h2>
                  <p className="text-[14.5px] text-slate-600 mt-1.5 leading-relaxed">
                    Continue to explore, upload and manage your projects.
                  </p>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="login-email"
                      className="flex items-center gap-2 text-[13.5px] font-bold text-[#0B1026] mb-1.5"
                    >
                      <Mail className="w-4 h-4 text-[#1E293B]" />
                      <span>Email</span>
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Enter your college email"
                      className="w-full h-12 px-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[14.5px] text-[#0B1026] placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5] transition-all"
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="login-password"
                      className="flex items-center gap-2 text-[13.5px] font-bold text-[#0B1026] mb-1.5"
                    >
                      <Lock className="w-4 h-4 text-[#1E293B]" />
                      <span>Password</span>
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="login-password"
                        type={showLoginPw ? 'text' : 'password'}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full h-12 px-4 pr-11 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[14.5px] text-[#0B1026] placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPw((v) => !v)}
                        className="absolute right-3.5 text-slate-500 hover:text-[#0055F5] cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showLoginPw ? (
                          <EyeOff className="w-[18px] h-[18px]" />
                        ) : (
                          <Eye className="w-[18px] h-[18px]" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between pt-1">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 accent-[#0055F5] rounded border-slate-300"
                      />
                      <span className="text-[13.5px] font-medium text-slate-700">
                        Remember me
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="text-[13.5px] font-semibold text-[#0055F5] underline underline-offset-2 hover:text-[#0043B3] cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Primary Sign In */}
                  <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-[#0055F5] hover:bg-[#0044CC] text-white font-bold text-[15px] shadow-[0_10px_22px_-6px_rgba(0,85,245,0.5)] transition-all cursor-pointer mt-2"
                  >
                    Sign In
                  </button>

                  {/* Divider */}
                  <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-200" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-white px-3.5 text-slate-400 font-medium">
                        or
                      </span>
                    </div>
                  </div>

                  {/* Secondary Sign in with Email */}
                  <button
                    type="button"
                    onClick={onQuickDemoLogin}
                    className="w-full h-12 rounded-xl bg-white border border-[#1E3A8A]/45 hover:border-[#0055F5] hover:bg-[#F0F6FF] text-[#0B1026] font-bold text-[14.5px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <Mail className="w-[18px] h-[18px] text-[#0055F5]" />
                    <span>Sign in with Email</span>
                  </button>
                </form>

                <p className="text-center text-[13.5px] text-slate-700 mt-7">
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg(null);
                      onSwitchMode('signup');
                    }}
                    className="font-bold text-[#0055F5] hover:underline ml-1 cursor-pointer"
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            ) : (
              /* ---------------- SIGN UP CARD ---------------- */
              <div>
                <div className="mb-5">
                  <h2 className="font-display font-extrabold text-[27px] sm:text-[30px] text-[#0B1026] tracking-tight leading-snug">
                    Create Your Account
                  </h2>
                  <p className="text-[14px] text-slate-600 mt-1 leading-relaxed">
                    Sign up with your college details to get started with Build-X.
                  </p>
                </div>

                <form onSubmit={handleSignUpSubmit} className="space-y-3.5">
                  {/* Full Name & Roll Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="signup-fullname"
                        className="block text-[13px] font-bold text-[#0B1026] mb-1.5"
                      >
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative flex items-center">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5" />
                        <input
                          id="signup-fullname"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full h-11 pl-10 pr-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[13.5px] text-[#0B1026] placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="signup-roll"
                        className="block text-[13px] font-bold text-[#0B1026] mb-1.5"
                      >
                        Roll Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative flex items-center">
                        <IdCard className="w-4 h-4 text-slate-400 absolute left-3.5" />
                        <input
                          id="signup-roll"
                          type="text"
                          value={rollNo}
                          onChange={(e) => setRollNo(e.target.value)}
                          placeholder="Enter roll number"
                          className="w-full h-11 pl-10 pr-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[13.5px] text-[#0B1026] placeholder-slate-400 uppercase focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="signup-email"
                      className="block text-[13px] font-bold text-[#0B1026] mb-1.5"
                    >
                      Email <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5" />
                      <input
                        id="signup-email"
                        type="email"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="Enter your college email"
                        className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[13.5px] text-[#0B1026] placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                      />
                    </div>
                  </div>

                  {/* Branch & Year */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="signup-branch"
                        className="block text-[13px] font-bold text-[#0B1026] mb-1.5"
                      >
                        Branch <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="signup-branch"
                        value={branch}
                        onChange={(e) =>
                          setBranch(e.target.value as DepartmentCode)
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[13.5px] text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                      >
                        <option value="">Select branch</option>
                        {DEPARTMENTS.map((d) => (
                          <option key={d.code} value={d.code}>
                            {d.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="signup-year"
                        className="block text-[13px] font-bold text-[#0B1026] mb-1.5"
                      >
                        Year <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="signup-year"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[13.5px] text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                      >
                        <option value="">Select year</option>
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                      </select>
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="signup-password"
                      className="block text-[13px] font-bold text-[#0B1026] mb-1.5"
                    >
                      Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5" />
                      <input
                        id="signup-password"
                        type={showSignupPw ? 'text' : 'password'}
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        placeholder="Create a password"
                        className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[13.5px] text-[#0B1026] placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignupPw((v) => !v)}
                        className="absolute right-3.5 text-slate-500 hover:text-[#0055F5] cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showSignupPw ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Re-enter Password */}
                  <div>
                    <label
                      htmlFor="signup-confirm-password"
                      className="block text-[13px] font-bold text-[#0B1026] mb-1.5"
                    >
                      Re-enter Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5" />
                      <input
                        id="signup-confirm-password"
                        type={showConfirmPw ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[13.5px] text-[#0B1026] placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPw((v) => !v)}
                        className="absolute right-3.5 text-slate-500 hover:text-[#0055F5] cursor-pointer"
                        aria-label="Toggle confirm password visibility"
                      >
                        {showConfirmPw ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Primary Sign Up */}
                  <button
                    type="submit"
                    className="w-full h-11 rounded-xl bg-[#0055F5] hover:bg-[#0044CC] text-white font-bold text-[14.5px] shadow-[0_10px_22px_-6px_rgba(0,85,245,0.5)] transition-all cursor-pointer mt-1"
                  >
                    Sign Up
                  </button>

                  {/* Divider */}
                  <div className="relative py-1">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-200" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-white px-3.5 text-slate-400 font-medium">
                        or
                      </span>
                    </div>
                  </div>

                  {/* Secondary Sign up with College Email */}
                  <button
                    type="button"
                    onClick={onQuickDemoLogin}
                    className="w-full h-11 rounded-xl bg-white border border-[#1E3A8A]/45 hover:border-[#0055F5] hover:bg-[#F0F6FF] text-[#0B1026] font-bold text-[13.5px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#0055F5]" />
                    <span>Sign up with College Email</span>
                  </button>
                </form>

                {/* College Email Notice */}
                <div className="flex items-center gap-2 mt-4 px-0.5 text-slate-600 text-[12px] leading-snug">
                  <Info className="w-4 h-4 text-[#0055F5] shrink-0" />
                  <span>
                    Only college email IDs are allowed (e.g., student@college.edu.in).
                  </span>
                </div>

                <p className="text-center text-[13.5px] text-slate-700 mt-4">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg(null);
                      onSwitchMode('login');
                    }}
                    className="font-bold text-[#0055F5] hover:underline ml-1 cursor-pointer"
                  >
                    Sign In
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
