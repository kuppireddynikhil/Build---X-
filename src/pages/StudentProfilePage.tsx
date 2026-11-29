import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  FolderGit2,
  Github,
  Linkedin,
  MessageSquareMore,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { DESIGN_IMAGES } from '../assets/designImages';
import { SafeImage } from '../components/SafeImage';
import { AppRoute, GuidanceRequest, Project, UserProfile } from '../types';

interface StudentProfilePageProps {
  user: UserProfile;
  projects: Project[];
  guidanceRequests: GuidanceRequest[];
  onNavigate: (route: AppRoute, options?: { projectId?: string }) => void;
  onToast: (title: string, description?: string) => void;
}

export const StudentProfilePage: React.FC<StudentProfilePageProps> = ({
  user,
  projects,
  guidanceRequests,
  onNavigate,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'guidance'>('projects');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Verified' | 'In-Progress' | 'Unverified'>('All');

  const myProjects = projects.filter(
    (p) =>
      p.uploadedBy === user.name ||
      p.teamMembers.some((m) => m.name === user.name)
  );

  const filteredProjects = myProjects.filter((p) =>
    statusFilter === 'All' ? true : p.status === statusFilter
  );

  const verifiedCount = myProjects.filter((p) => p.verified).length;

  return (
    <div className="space-y-6">
      {/* Hero Profile Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
        <div className="h-36 sm:h-44 relative bg-[#0B162C]">
          <SafeImage
            src={DESIGN_IMAGES.dashboardCampusBg}
            alt="Campus Banner"
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B162C]/70 via-transparent to-transparent" />
        </div>

        <div className="px-6 pb-6 sm:px-8 sm:pb-8 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 mb-5">
            <div className="flex items-end gap-4">
              <SafeImage
                src={user.avatarUrl}
                alt={user.name}
                className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white shadow-lg bg-white shrink-0"
              />
              <div className="pt-12 sm:pt-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display font-extrabold text-2xl text-[#0B1026]">
                    {user.name}
                  </h1>
                  {user.verified && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified Student
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  @{user.username} · {user.department} · {user.rollNo} · {user.year}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('edit-profile')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold shadow-sm cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('following')}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0B1026] tabular-nums cursor-pointer"
              >
                {user.followingCount} Following
              </button>
              <button
                type="button"
                onClick={() => onNavigate('followers')}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0B1026] tabular-nums cursor-pointer"
              >
                {user.followersCount} Followers
              </button>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            {user.bio}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {user.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-lg bg-[#EBF3FF] text-[#0055F5] text-xs font-bold"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {[
                { icon: Github, label: 'GitHub', url: user.githubUrl },
                { icon: Linkedin, label: 'LinkedIn', url: user.linkedinUrl },
                { icon: ExternalLink, label: 'Portfolio', url: user.portfolioUrl },
              ].map(({ icon: Icon, label, url }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onToast(`${label} Profile`, url)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-[#0055F5] text-xs font-semibold text-slate-600 hover:text-[#0055F5] cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Projects', val: myProjects.length, icon: FolderGit2, color: 'text-[#0055F5] bg-[#EBF3FF]' },
          { label: 'Verified Builds', val: verifiedCount, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Guidance Tickets', val: guidanceRequests.length, icon: MessageSquareMore, color: 'text-violet-600 bg-violet-50' },
          { label: 'Readiness Score', val: `${user.verificationScore}%`, icon: Award, color: 'text-amber-600 bg-amber-50' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs flex items-center gap-3.5"
            >
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                <p className="font-display font-extrabold text-xl text-[#0B1026] tabular-nums">
                  {stat.val}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Portfolio Tabs */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 pt-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveTab('projects')}
              className={`pb-3.5 text-sm font-bold border-b-2 cursor-pointer ${
                activeTab === 'projects'
                  ? 'border-[#0055F5] text-[#0055F5]'
                  : 'border-transparent text-slate-500 hover:text-[#0B1026]'
              }`}
            >
              Portfolio Projects ({myProjects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('guidance')}
              className={`pb-3.5 text-sm font-bold border-b-2 cursor-pointer ${
                activeTab === 'guidance'
                  ? 'border-[#0055F5] text-[#0055F5]'
                  : 'border-transparent text-slate-500 hover:text-[#0B1026]'
              }`}
            >
              Guidance History ({guidanceRequests.length})
            </button>
          </div>

          {activeTab === 'projects' && (
            <div className="flex items-center gap-1.5 pb-2 overflow-x-auto">
              {(['All', 'Verified', 'In-Progress', 'Unverified'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    statusFilter === st
                      ? 'bg-[#0055F5] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-6">
          {activeTab === 'projects' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() =>
                    onNavigate('project-details', { projectId: project.id })
                  }
                  className="group rounded-2xl border border-slate-200/80 overflow-hidden hover:border-[#0055F5]/40 hover:shadow-lg transition-all cursor-pointer flex flex-col"
                >
                  <div className="h-36 bg-slate-100 relative overflow-hidden">
                    <SafeImage
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span
                      className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white ${
                        project.status === 'Verified'
                          ? 'bg-emerald-500'
                          : project.status === 'In-Progress'
                            ? 'bg-amber-500'
                            : 'bg-slate-600'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#0055F5]">
                        <span>{project.department}</span>
                        <span className="text-slate-400">{project.category}</span>
                      </div>
                      <h3 className="font-display font-bold text-base text-[#0B1026] mt-1 group-hover:text-[#0055F5]">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                        {project.shortDesc}
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {project.teamSize}
                      </span>
                      <span className="font-bold text-[#0055F5]">Open →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {guidanceRequests.map((req) => (
                <div
                  key={req.id}
                  onClick={() => onNavigate('guidance-requests')}
                  className="p-4 rounded-2xl border border-slate-200/80 bg-[#F8FBFF] hover:border-[#0055F5]/40 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-bold">
                      <span className="text-[#0055F5]">{req.ticketCode}</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">{req.category}</span>
                    </div>
                    <h4 className="font-display font-bold text-sm text-[#0B1026] mt-0.5">
                      {req.projectTitle}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 self-start sm:self-center">
                    <Clock className="w-3.5 h-3.5 text-[#0055F5]" />
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
