import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  FolderGit2,
  Plus,
  Search,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { DESIGN_IMAGES } from '../assets/designImages';
import { SafeImage } from '../components/SafeImage';
import { AppRoute, Project, ProjectStatus, UserProfile } from '../types';

interface MyProjectsPageProps {
  user: UserProfile;
  projects: Project[];
  onNavigate: (route: AppRoute, options?: { projectId?: string }) => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (projectId: string) => void;
}

export const MyProjectsPage: React.FC<MyProjectsPageProps> = ({
  user,
  projects,
  onNavigate,
  onEditProject,
  onDeleteProject,
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const myProjects = useMemo(
    () =>
      projects.filter(
        (p) =>
          p.uploadedBy === user.name ||
          p.teamMembers.some((m) => m.name === user.name)
      ),
    [projects, user.name]
  );

  const filtered = useMemo(() => {
    return myProjects
      .filter((p) => (statusFilter === 'All' ? true : p.status === statusFilter))
      .filter((p) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      });
  }, [myProjects, statusFilter, searchQuery]);

  const verifiedCount = myProjects.filter((p) => p.status === 'Verified').length;
  const draftCount = myProjects.filter((p) => p.status === 'In-Progress').length;
  const unverifiedCount = myProjects.filter((p) => p.status === 'Unverified').length;

  return (
    <div className="space-y-6">
      {/* Banner Hero */}
      <div className="relative rounded-3xl overflow-hidden bg-[#0B162C] text-white p-6 sm:p-8 shadow-md">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <SafeImage
            src={DESIGN_IMAGES.myProjectsBanner}
            alt="My Projects Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
              My Projects &amp; Drafts
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 mt-1">
              Manage your verified submissions, resume saved drafts, and track Admin Verification status.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('upload')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold shadow-lg cursor-pointer self-start sm:self-center"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Project</span>
          </button>
        </div>
      </div>

      {/* 3 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Verified</p>
            <p className="font-display font-extrabold text-2xl text-[#0B1026] tabular-nums">
              {verifiedCount}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">In-Progress / Drafts</p>
            <p className="font-display font-extrabold text-2xl text-[#0B1026] tabular-nums">
              {draftCount}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 text-[#0055F5] flex items-center justify-center">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Awaiting Verification</p>
            <p className="font-display font-extrabold text-2xl text-[#0B1026] tabular-nums">
              {unverifiedCount}
            </p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {(['All', 'Verified', 'In-Progress', 'Unverified'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#0055F5] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search my projects..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0055F5]"
          />
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
          <FolderGit2 className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="font-display font-bold text-base text-[#0B1026]">
            No projects in this filter
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-[#0055F5] text-white text-xs font-bold cursor-pointer"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <div className="h-40 bg-slate-100 relative">
                <SafeImage
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white ${
                    project.status === 'Verified'
                      ? 'bg-emerald-500'
                      : project.status === 'In-Progress'
                        ? 'bg-amber-500'
                        : 'bg-slate-700'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#0055F5]">
                    <span>{project.department} · {project.category}</span>
                    <span className="text-slate-400">{project.uploadedAt}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0B1026] mt-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('project-details', { projectId: project.id })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EBF3FF] text-[#0055F5] text-xs font-bold hover:bg-[#DCE8FF] cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEditProject(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{project.status === 'In-Progress' ? 'Resume' : 'Edit'}</span>
                    </button>
                    {!project.verified && (
                      <button
                        type="button"
                        onClick={() => onDeleteProject(project.id)}
                        className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 cursor-pointer"
                        aria-label="Delete draft"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
