import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Eye,
  FolderGit2,
  MessageSquareMore,
  Plus,
  Search,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { DESIGN_IMAGES } from '../assets/designImages';
import { SafeImage } from '../components/SafeImage';
import { CATEGORIES, DEPARTMENTS } from '../data/mockData';
import { AppRoute, DepartmentCode, Project, ProjectCategory, UserProfile } from '../types';

interface DashboardHomePageProps {
  user: UserProfile;
  projects: Project[];
  onNavigate: (route: AppRoute, options?: { projectId?: string }) => void;
  onToggleBookmark: (projectId: string) => void;
}

export const DashboardHomePage: React.FC<DashboardHomePageProps> = ({
  user,
  projects,
  onNavigate,
  onToggleBookmark,
}) => {
  const [selectedDept, setSelectedDept] = useState<'ALL' | DepartmentCode>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ProjectCategory>('ALL');
  const [verifiedOnly, setVerifiedOnly] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return projects
      .filter((p) => (verifiedOnly ? p.verified : true))
      .filter((p) => (selectedDept === 'ALL' ? true : p.department === selectedDept))
      .filter((p) => (selectedCategory === 'ALL' ? true : p.category === selectedCategory))
      .filter((p) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.uploadedBy.toLowerCase().includes(q)
        );
      });
  }, [projects, verifiedOnly, selectedDept, selectedCategory, searchQuery]);

  const draftProject = projects.find((p) => p.status === 'In-Progress') ?? projects[0];
  const myProjectsCount = projects.filter(
    (p) => p.uploadedBy === user.name || p.teamMembers.some((m) => m.name === user.name)
  ).length;

  return (
    <div className="min-h-screen bg-[#F3F7FC] pb-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-7">
        {/* Welcome Hero Banner */}
        <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0B162C] via-[#003194] to-[#0055F5] text-white p-6 sm:p-8 lg:p-10 shadow-xl shadow-blue-950/10">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <SafeImage
              src={DESIGN_IMAGES.dashboardCampusBg}
              alt="Campus Panorama"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-bold text-blue-100">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{user.department} Student Hub · Academic Year 2024–25</span>
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight">
                Welcome back, {user.name}!
              </h1>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                Browse admin-verified student builds across campus, resume your in-progress drafts, or submit a new project for Admin Verification.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('upload')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0055F5] hover:bg-blue-50 font-bold text-xs sm:text-sm shadow-md transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Upload Project</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('guidance-request')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <MessageSquareMore className="w-4 h-4" />
                  <span>Request Guidance</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('my-projects')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-transparent hover:bg-white/10 text-blue-100 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>My Projects ({myProjectsCount})</span>
                </button>
              </div>
            </div>

            {/* Right Quick Stat Stack */}
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 lg:w-64 shrink-0">
              <div className="rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 px-4 py-3">
                <p className="text-[11px] font-semibold text-blue-100">Readiness Score</p>
                <p className="font-display font-extrabold text-2xl tabular-nums">
                  {user.verificationScore}%
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 px-4 py-3">
                <p className="text-[11px] font-semibold text-blue-100">Verified Builds</p>
                <p className="font-display font-extrabold text-2xl tabular-nums">
                  {projects.filter((p) => p.verified).length}
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 px-4 py-3">
                <p className="text-[11px] font-semibold text-blue-100">Campus Network</p>
                <p className="font-display font-extrabold text-2xl tabular-nums">
                  {user.followingCount} Peers
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Live Filter Bar */}
        <section className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-[0_4px_18px_rgba(11,16,38,0.03)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search project title, tag, or creator..."
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value as 'ALL' | DepartmentCode)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
              >
                <option value="ALL">All Departments (9)</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.code} value={d.code}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as 'ALL' | ProjectCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
              >
                <option value="ALL">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-2">
              <button
                type="button"
                onClick={() => setVerifiedOnly((v) => !v)}
                className={`w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  verifiedOnly
                    ? 'bg-[#EBF3FF] border-[#DCE1FF] text-[#0055F5]'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Only</span>
              </button>
            </div>
          </div>
        </section>

        {/* Verified Projects Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-extrabold text-xl text-[#0B1026]">
                {verifiedOnly ? 'Verified Projects' : 'All Campus Projects'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Showing {Math.min(5, filteredProjects.length)} of {filteredProjects.length} projects
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0055F5] hover:underline cursor-pointer"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
              <p className="font-display font-bold text-base text-[#0B1026]">
                No projects match these filters
              </p>
              <p className="text-xs text-slate-500">
                Try clearing your department filter or disabling Verified Only.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDept('ALL');
                  setSelectedCategory('ALL');
                  setSearchQuery('');
                  setVerifiedOnly(false);
                }}
                className="px-4 py-2 rounded-xl bg-[#0055F5] text-white text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {filteredProjects.slice(0, 5).map((project) => (
                <div
                  key={project.id}
                  className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-[#0055F5]/40 hover:shadow-xl hover:shadow-blue-900/5 transition-all flex flex-col"
                >
                  <div
                    onClick={() =>
                      onNavigate('project-details', { projectId: project.id })
                    }
                    className="relative h-36 bg-slate-100 overflow-hidden cursor-pointer"
                  >
                    <SafeImage
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {project.verified ? (
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold shadow-sm">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified
                      </span>
                    ) : (
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold shadow-sm">
                        <Clock className="w-3 h-3" />
                        {project.status}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(project.id);
                      }}
                      className={`absolute top-2.5 right-2.5 w-7 h-7 rounded-lg flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                        project.isBookmarked
                          ? 'bg-[#0055F5] text-white'
                          : 'bg-white/90 text-slate-600 hover:text-[#0055F5]'
                      }`}
                      aria-label="Bookmark project"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold text-[#0055F5] bg-[#EBF3FF] px-2 py-0.5 rounded-md">
                        {project.department}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 tabular-nums">
                        <Eye className="w-3 h-3" />
                        {project.views}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('project-details', { projectId: project.id })
                      }
                      className="text-left font-display font-bold text-sm text-[#0B1026] group-hover:text-[#0055F5] transition-colors cursor-pointer"
                    >
                      {project.title}
                    </button>

                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed flex-1">
                      {project.shortDesc}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-600 truncate">
                        {project.uploadedBy}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('project-details', { projectId: project.id })
                        }
                        className="text-[11px] font-bold text-[#0055F5] hover:underline cursor-pointer"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Continue Your Work + Showcase Your Innovation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Continue Your Work */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-[0_4px_20px_rgba(11,16,38,0.03)] flex flex-col sm:flex-row items-center gap-6">
            <div className="w-full sm:w-44 h-36 rounded-2xl overflow-hidden bg-[#F0F6FF] border border-blue-100 shrink-0">
              <SafeImage
                src={DESIGN_IMAGES.codingDraftThumb}
                alt={draftProject.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                  <Clock className="w-3.5 h-3.5" />
                  Continue Your Work · Draft
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {draftProject.lastUpdated ?? 'Saved recently'}
                </span>
              </div>
              <h3 className="font-display font-extrabold text-lg text-[#0B1026]">
                {draftProject.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                {draftProject.shortDesc}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('upload', { projectId: draftProject.id })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>Resume Draft</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('my-projects')}
                  className="text-xs font-bold text-slate-600 hover:text-[#0055F5] cursor-pointer"
                >
                  View All My Projects
                </button>
              </div>
            </div>
          </div>

          {/* Showcase Your Innovation */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#EBF3FF] via-[#F5F9FF] to-white rounded-3xl border border-[#DCE1FF] p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0055F5]">
                  <UploadCloud className="w-3.5 h-3.5" />
                  Showcase Your Innovation
                </span>
                <h3 className="font-display font-extrabold text-xl text-[#0B1026]">
                  Built Something New in the Lab?
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Submit a completed project for Admin Verification or request Project Guidance on an active prototype.
                </p>
              </div>
              <SafeImage
                src={DESIGN_IMAGES.step2Upload}
                alt="Upload Innovation"
                className="w-16 h-16 object-contain rounded-2xl bg-white p-1.5 border border-blue-100 shrink-0"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('upload')}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold text-center transition-colors cursor-pointer"
              >
                Upload Complete Project
              </button>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 text-[#0B1026] border border-slate-200 text-xs font-bold transition-colors cursor-pointer"
              >
                Browse Projects
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
