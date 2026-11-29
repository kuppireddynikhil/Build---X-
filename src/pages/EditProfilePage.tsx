import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Plus,
  Save,
  ShieldCheck,
  X,
} from 'lucide-react';
import { DESIGN_IMAGES } from '../assets/designImages';
import { SafeImage } from '../components/SafeImage';
import { DEPARTMENTS } from '../data/mockData';
import { DepartmentCode, UserProfile } from '../types';

interface EditProfilePageProps {
  user: UserProfile;
  focusSection?: 'profile' | 'password';
  onSaveProfile: (updated: UserProfile) => void;
  onChangePassword: () => void;
  onToast: (title: string, description?: string) => void;
}

export const EditProfilePage: React.FC<EditProfilePageProps> = ({
  user,
  focusSection = 'profile',
  onSaveProfile,
  onChangePassword,
  onToast,
}) => {
  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username);
  const [department, setDepartment] = useState<DepartmentCode>(user.department);
  const [year, setYear] = useState(user.year);
  const [bio, setBio] = useState(user.bio);
  const [githubUrl, setGithubUrl] = useState(user.githubUrl);
  const [linkedinUrl, setLinkedinUrl] = useState(user.linkedinUrl);
  const [portfolioUrl, setPortfolioUrl] = useState(user.portfolioUrl);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);
  const [skills, setSkills] = useState<string[]>(user.skills);
  const [skillInput, setSkillInput] = useState('');
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);

  // Password form
  const [currPw, setCurrPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw] = useState(false);

  const passwordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focusSection === 'password' && passwordRef.current) {
      passwordRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [focusSection]);

  const avatarOptions = [
    DESIGN_IMAGES.avatars.nikhil,
    DESIGN_IMAGES.avatars.nikhilAlt1,
    DESIGN_IMAGES.avatars.nikhilAlt2,
  ];

  const suggestedSkills = ['PyTorch', 'FastAPI', 'Kubernetes', 'Rust', 'ROS2', 'Next.js'];

  const addSkill = (value: string) => {
    const clean = value.trim();
    if (!clean || skills.includes(clean)) return;
    setSkills((prev) => [...prev, clean]);
    setSkillInput('');
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !username.trim()) {
      onToast('Missing Fields', 'Name and username are required.');
      return;
    }
    onSaveProfile({
      ...user,
      name: name.trim(),
      username: username.trim(),
      department,
      year: year.trim(),
      bio: bio.trim(),
      githubUrl: githubUrl.trim(),
      linkedinUrl: linkedinUrl.trim(),
      portfolioUrl: portfolioUrl.trim(),
      avatarUrl,
      skills,
    });
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currPw || newPw.length < 8) {
      onToast('Weak Password', 'New password must be at least 8 characters long.');
      return;
    }
    if (newPw !== confirmPw) {
      onToast('Mismatch', 'New password and confirmation do not match.');
      return;
    }
    setCurrPw('');
    setNewPw('');
    setConfirmPw('');
    onChangePassword();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0055F5]">
            <ShieldCheck className="w-4 h-4" />
            Account Settings &amp; Security
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0B1026] mt-1">
            Edit Profile &amp; Credentials
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold self-start sm:self-center">
          <CheckCircle2 className="w-4 h-4" />
          Verified Student Account
        </span>
      </div>

      {/* Profile Form */}
      <form
        onSubmit={handleProfileSave}
        className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-slate-100">
          <div className="relative w-20 h-20 shrink-0">
            <SafeImage
              src={avatarUrl}
              alt={name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-[#EBF3FF]"
            />
            <button
              type="button"
              onClick={() => setAvatarModalOpen((o) => !o)}
              className="absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-xl bg-[#0055F5] text-white flex items-center justify-center shadow-md cursor-pointer"
              aria-label="Change avatar"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div>
            <h2 className="font-display font-bold text-base text-[#0B1026]">
              Profile Photo &amp; Campus Identity
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Roll No: {user.rollNo} · Verified Email: {user.email}
            </p>
            <button
              type="button"
              onClick={() => setAvatarModalOpen((o) => !o)}
              className="mt-2 text-xs font-bold text-[#0055F5] hover:underline cursor-pointer"
            >
              {avatarModalOpen ? 'Close Photo Switcher' : 'Switch Student Avatar'}
            </button>
          </div>
        </div>

        {avatarModalOpen && (
          <div className="p-4 rounded-2xl bg-[#F8FBFF] border border-[#DCE1FF] flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold text-[#0B1026] mr-2">
              Choose Avatar:
            </span>
            {avatarOptions.map((url, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setAvatarUrl(url);
                  setAvatarModalOpen(false);
                }}
                className={`w-14 h-14 rounded-2xl overflow-hidden border-2 cursor-pointer ${
                  avatarUrl === url ? 'border-[#0055F5]' : 'border-transparent'
                }`}
              >
                <SafeImage
                  src={url}
                  alt={`Avatar preset ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Handle / Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Department
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value as DepartmentCode)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d.code} value={d.code}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Academic Year &amp; Section
            </label>
            <input
              type="text"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Bio &amp; Innovation Focus
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
        </div>

        {/* Inline Skills Editor */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-700">
            Technical Skills
          </label>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EBF3FF] text-[#0055F5] text-xs font-bold"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => setSkills((prev) => prev.filter((s) => s !== skill))}
                  className="hover:text-rose-600 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addSkill(skillInput);
                }
              }}
              placeholder="Add skill..."
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <button
              type="button"
              onClick={() => addSkill(skillInput)}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
            {suggestedSkills
              .filter((s) => !skills.includes(s))
              .slice(0, 4)
              .map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => addSkill(s)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-[#EBF3FF] text-slate-600 hover:text-[#0055F5] text-xs font-semibold cursor-pointer"
                >
                  + {s}
                </button>
              ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              GitHub URL
            </label>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Portfolio URL
            </label>
            <input
              type="url"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile Changes</span>
          </button>
        </div>
      </form>

      {/* Change Password Card */}
      <div
        ref={passwordRef}
        className={`bg-white rounded-3xl border p-6 sm:p-8 shadow-xs space-y-5 ${
          focusSection === 'password'
            ? 'border-[#0055F5] ring-2 ring-[#0055F5]/15'
            : 'border-slate-200/80'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF3FF] text-[#0055F5] flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-[#0B1026]">
                Change Account Password
              </h2>
              <p className="text-xs text-slate-500">
                Use at least 8 characters mixing letters, digits, and symbols.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowPw((p) => !p)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0055F5] cursor-pointer"
          >
            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showPw ? 'Hide' : 'Show'}</span>
          </button>
        </div>

        <form onSubmit={handlePasswordSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Current Password
            </label>
            <input
              type={showPw ? 'text' : 'password'}
              value={currPw}
              onChange={(e) => setCurrPw(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              New Password
            </label>
            <input
              type={showPw ? 'text' : 'password'}
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              placeholder="Min. 8 chars"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Confirm Password
            </label>
            <input
              type={showPw ? 'text' : 'password'}
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              placeholder="Repeat new password"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="sm:col-span-3 flex justify-end pt-1">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#0B162C] hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
            >
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
