import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Eye,
  FileText,
  Github,
  Heart,
  Layers,
  MessageSquare,
  Pause,
  Play,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
  Video,
} from 'lucide-react';
import { DESIGN_IMAGES } from '../assets/designImages';
import { SafeImage } from '../components/SafeImage';
import { ProjectDiscussion } from '../components/discussion/ProjectDiscussion';
import {
  AppRoute,
  CommentReportReason,
  Project,
  ProjectComment,
  UserProfile,
} from '../types';

interface ProjectDetailsPageProps {
  project: Project;
  currentUser: UserProfile;
  projectComments: ProjectComment[];
  highlightedCommentId?: string | null;
  onBack: () => void;
  onNavigate: (
    route: AppRoute,
    options?: { projectId?: string; commentId?: string }
  ) => void;
  onToggleBookmark: (projectId: string) => void;
  onToggleFollowProject: (projectId: string) => void;
  onToggleLikeProject: (projectId: string) => void;
  onToggleFollowMember: (projectId: string, memberId: string) => void;
  onPostComment: (params: {
    projectId: string;
    text: string;
    parentCommentId?: string | null;
    replyToCommentId?: string | null;
    replyToIdentity?: string | null;
  }) => { ok: boolean; error?: string } | void;
  onToggleCommentLike: (commentId: string) => void;
  onEditComment: (
    commentId: string,
    newText: string
  ) => { ok: boolean; error?: string } | void;
  onDeleteComment: (commentId: string) => void;
  onReportComment: (
    commentId: string,
    reason: CommentReportReason,
    details?: string
  ) => void;
  onClearHighlightedComment?: () => void;
  onToast: (title: string, description?: string) => void;
}

export const ProjectDetailsPage: React.FC<ProjectDetailsPageProps> = ({
  project,
  currentUser,
  projectComments,
  highlightedCommentId = null,
  onBack,
  onNavigate,
  onToggleBookmark,
  onToggleFollowProject,
  onToggleLikeProject,
  onToggleFollowMember,
  onPostComment,
  onToggleCommentLike,
  onEditComment,
  onDeleteComment,
  onReportComment,
  onClearHighlightedComment,
  onToast,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'demo' | 'team'>('overview');
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(28);

  const visibleDiscussionCount = projectComments.filter(
    (c) => c.projectId === project.id && !c.deleted
  ).length;

  useEffect(() => {
    setActiveSlide(0);
    setActiveTab('overview');
    setIsPlaying(false);
    setVideoProgress(28);
  }, [project.id]);

  // Ensure Overview tab is active when deep-linking to a comment from notifications
  useEffect(() => {
    if (highlightedCommentId) {
      setActiveTab('overview');
    }
  }, [highlightedCommentId]);

  const handleJumpToDiscussion = () => {
    setActiveTab('overview');
    window.setTimeout(() => {
      const el = document.getElementById('project-discussion');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setVideoProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 350);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const gallery = project.images.length > 0 ? project.images : [DESIGN_IMAGES.projects.campusAssist[0]];

  return (
    <div className="min-h-screen bg-[#F3F7FC] pb-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="hover:text-[#0055F5] cursor-pointer"
            >
              Projects
            </button>
            <span>/</span>
            <span className="text-[#0055F5]">{project.department}</span>
            <span>/</span>
            <span className="text-[#0B1026] font-bold">{project.title}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('guidance-request', { projectId: project.id })}
            className="text-xs font-bold text-[#0055F5] hover:underline cursor-pointer"
          >
            Request Admin Guidance for Similar Build →
          </button>
        </div>

        {/* Hero Section: Gallery + Metadata Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Gallery */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-4 shadow-[0_4px_20px_rgba(11,16,38,0.03)] space-y-3">
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-[16/10]">
              <SafeImage
                src={gallery[activeSlide]}
                alt={`${project.title} slide ${activeSlide + 1}`}
                className="w-full h-full object-cover"
              />

              {project.verified && (
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-md">
                  <ShieldCheck className="w-4 h-4" />
                  Admin Verified
                </span>
              )}

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((s) => (s - 1 + gallery.length) % gallery.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center cursor-pointer"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((s) => (s + 1) % gallery.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center cursor-pointer"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none pb-1">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activeSlide === idx
                      ? 'border-[#0055F5] ring-2 ring-[#0055F5]/20'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setActiveTab('demo')}
                className="h-14 px-3.5 rounded-xl bg-[#EBF3FF] text-[#0055F5] border border-[#DCE1FF] flex items-center gap-1.5 text-xs font-bold shrink-0 cursor-pointer hover:bg-[#DCE8FF]"
              >
                <Video className="w-4 h-4" />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>

          {/* Right Summary Metadata Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-[0_4px_20px_rgba(11,16,38,0.03)] flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#EBF3FF] text-[#0055F5] text-xs font-bold">
                  {project.department}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                  {project.category}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                  {project.teamType} ({project.teamSize})
                </span>
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0B1026]">
                {project.title}
              </h1>

              <p className="text-sm text-slate-600 leading-relaxed">
                {project.shortDesc}
              </p>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-[#F8FBFF] border border-slate-100 p-3">
                  <p className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Uploaded
                  </p>
                  <p className="text-xs font-bold text-[#0B1026] mt-0.5">
                    {project.uploadedAt}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F8FBFF] border border-slate-100 p-3">
                  <p className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Readiness
                  </p>
                  <p className="text-xs font-bold text-emerald-600 mt-0.5 tabular-nums">
                    {project.verificationScore ?? 90}% Verified
                  </p>
                </div>
                <div className="col-span-2 rounded-xl bg-[#F8FBFF] border border-slate-100 p-3">
                  <p className="text-[11px] font-semibold text-slate-400">
                    Verified By
                  </p>
                  <p className="text-xs font-bold text-[#0B1026] mt-0.5">
                    {project.verifiedBy ?? 'Build-X Admin Review Panel'}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Social & Link Actions */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => onToggleLikeProject(project.id)}
                  className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-rose-50 border border-slate-200 text-xs font-bold text-slate-700 hover:text-rose-600 flex items-center justify-center gap-1.5 tabular-nums cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-rose-500" />
                  <span>{project.likes}</span>
                </button>
                <button
                  type="button"
                  onClick={handleJumpToDiscussion}
                  aria-label={`Jump to project discussion (${visibleDiscussionCount} comments)`}
                  className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-[#EBF3FF] border border-slate-200 hover:border-[#0055F5]/40 text-xs font-bold text-slate-700 hover:text-[#0055F5] flex items-center justify-center gap-1.5 tabular-nums cursor-pointer transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#0055F5]" />
                  <span>{visibleDiscussionCount}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(project.id)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    project.isBookmarked
                      ? 'bg-[#EBF3FF] border-[#0055F5]/40 text-[#0055F5]'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Bookmark className="w-4 h-4" />
                  <span>{project.isBookmarked ? 'Saved' : 'Save'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleFollowProject(project.id)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    project.isFollowed
                      ? 'bg-[#0055F5] border-[#0055F5] text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {project.isFollowed ? (
                    <>
                      <UserCheck className="w-4 h-4" />
                      <span>Following</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      <span>Follow</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onToast(
                      'GitHub Repository Preview',
                      project.githubUrl || 'Repository link ready for inspection.'
                    )
                  }
                  className="py-3 px-4 rounded-xl bg-[#0B162C] hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Code</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onToast(
                      'Live Campus Deployment',
                      project.deployedUrl || 'Interactive demo sandbox launched.'
                    )
                  }
                  className="py-3 px-4 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_4px_20px_rgba(11,16,38,0.03)] overflow-hidden">
          <div className="px-6 pt-4 border-b border-slate-100 flex items-center gap-6 overflow-x-auto scrollbar-none">
            {[
              { id: 'overview', label: 'Project Overview & Architecture', icon: FileText },
              { id: 'demo', label: 'Interactive Demo Video', icon: Video },
              { id: 'team', label: `Team Members (${project.teamMembers.length})`, icon: Users },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as 'overview' | 'demo' | 'team')}
                  className={`pb-3.5 inline-flex items-center gap-2 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0055F5] text-[#0055F5]'
                      : 'border-transparent text-slate-500 hover:text-[#0B1026]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-8 space-y-6">
                    <div>
                      <h2 className="font-display font-bold text-lg text-[#0B1026] mb-2">
                        Problem Statement
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {project.problemStatement}
                      </p>
                    </div>

                    <div>
                      <h2 className="font-display font-bold text-lg text-[#0B1026] mb-2">
                        Technical Abstract &amp; Solution
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {project.abstract}
                      </p>
                    </div>

                    <div>
                      <h2 className="font-display font-bold text-lg text-[#0B1026] mb-3">
                        Technologies &amp; Stack
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#F0F6FF] text-[#0055F5] text-xs font-bold border border-[#DCE1FF]"
                          >
                            <Code2 className="w-3.5 h-3.5" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Engagement & Repo Cards */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="rounded-2xl bg-[#F8FBFF] border border-slate-200/80 p-5 space-y-3">
                      <h3 className="font-display font-bold text-sm text-[#0B1026]">
                        Repository &amp; Verification Metrics
                      </h3>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                          <span className="text-slate-500">Total Views</span>
                          <span className="font-bold text-[#0B1026] tabular-nums inline-flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5 text-[#0055F5]" />
                            {project.views}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                          <span className="text-slate-500">Project Followers</span>
                          <span className="font-bold text-[#0B1026] tabular-nums">
                            {project.followersCount}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5">
                          <span className="text-slate-500">Academic Year</span>
                          <span className="font-bold text-[#0B1026]">
                            {project.academicYear}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-gradient-to-br from-[#EBF3FF] to-white border border-[#DCE1FF] p-5 space-y-2.5">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0055F5]">
                        <Layers className="w-4 h-4" />
                        <span>Team Attribution</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Built collaboratively by {project.teamMembers.length} verified student contributor(s). Switch to the Team Members tab to follow individual creators.
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveTab('team')}
                        className="text-xs font-bold text-[#0055F5] hover:underline cursor-pointer"
                      >
                        Inspect Team Profiles →
                      </button>
                    </div>
                  </div>
                </div>

                {/* Interactive Project Discussion Section (Authenticated Students Only) */}
                <ProjectDiscussion
                  project={project}
                  currentUser={currentUser}
                  comments={projectComments}
                  highlightedCommentId={highlightedCommentId}
                  onPostComment={onPostComment}
                  onToggleLike={onToggleCommentLike}
                  onEditComment={onEditComment}
                  onDeleteComment={onDeleteComment}
                  onReportComment={onReportComment}
                  onClearHighlightedComment={onClearHighlightedComment}
                />
              </div>
            )}

            {activeTab === 'demo' && (
              <div className="max-w-4xl mx-auto space-y-4">
                <div className="relative rounded-2xl overflow-hidden bg-[#0B162C] aspect-video shadow-xl">
                  <SafeImage
                    src={project.demoVideoUrl ?? DESIGN_IMAGES.campusDemoVideoBg}
                    alt={`${project.title} Demo Video`}
                    className={`w-full h-full object-cover transition-opacity duration-300 ${
                      isPlaying ? 'opacity-90' : 'opacity-65'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B162C]/90 via-transparent to-black/30 flex flex-col justify-between p-5">
                    <div className="flex items-center justify-between text-white">
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold">
                        {project.title} — Walkthrough Demo
                      </span>
                      <span className="text-xs font-semibold tabular-nums bg-black/40 px-2.5 py-1 rounded-lg">
                        Duration {project.demoDuration ?? '03:45'}
                      </span>
                    </div>

                    <div className="flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        className="w-16 h-16 rounded-full bg-[#0055F5] hover:bg-[#0043B3] text-white flex items-center justify-center shadow-2xl shadow-blue-600/40 transition-transform hover:scale-105 cursor-pointer"
                        aria-label={isPlaying ? 'Pause demo' : 'Play demo'}
                      >
                        {isPlaying ? (
                          <Pause className="w-7 h-7" />
                        ) : (
                          <Play className="w-7 h-7 ml-0.5" />
                        )}
                      </button>
                    </div>

                    <div className="space-y-2">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={videoProgress}
                        onChange={(e) => setVideoProgress(Number(e.target.value))}
                        className="w-full accent-[#0055F5] cursor-pointer"
                      />
                      <div className="flex items-center justify-between text-xs text-slate-300 tabular-nums">
                        <span>{isPlaying ? 'Playing walkthrough...' : 'Paused'}</span>
                        <span>{videoProgress}% complete</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'team' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {project.teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="rounded-2xl border border-slate-200/80 p-5 bg-[#F8FBFF] flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <SafeImage
                        src={member.avatarUrl}
                        alt={member.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 ring-2 ring-white"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="font-display font-bold text-sm text-[#0B1026] truncate">
                            {member.name}
                          </p>
                          {member.isLead && (
                            <span className="px-1.5 py-0.5 rounded-md bg-[#EBF3FF] text-[#0055F5] text-[10px] font-bold">
                              Lead
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 truncate">{member.role}</p>
                        <p className="text-[11px] text-slate-400">
                          {member.department} · {member.rollNo}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFollowMember(project.id, member.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 cursor-pointer transition-colors ${
                        member.isFollowing
                          ? 'bg-[#EBF3FF] text-[#0055F5]'
                          : 'bg-[#0055F5] text-white hover:bg-[#0043B3]'
                      }`}
                    >
                      {member.isFollowing ? 'Following' : 'Follow'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
