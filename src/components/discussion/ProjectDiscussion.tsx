import React, { useEffect, useMemo, useState } from 'react';
import { MessageSquare, MessagesSquare } from 'lucide-react';
import {
  CommentReportReason,
  CommentSortOption,
  Project,
  ProjectComment,
  UserProfile,
} from '../../types';
import {
  formatStudentCommentIdentity,
  getProjectRoleBadge,
} from '../../services/discussionService';
import { CommentComposer } from './CommentComposer';
import { CommentSortDropdown } from './CommentSortDropdown';
import { CommentThread } from './CommentThread';
import { DeleteCommentDialog } from './DeleteCommentDialog';
import { ReportCommentDialog } from './ReportCommentDialog';

interface ProjectDiscussionProps {
  project: Project;
  currentUser: UserProfile;
  comments: ProjectComment[];
  highlightedCommentId?: string | null;
  onPostComment: (params: {
    projectId: string;
    text: string;
    parentCommentId?: string | null;
    replyToCommentId?: string | null;
    replyToIdentity?: string | null;
  }) => { ok: boolean; error?: string } | void;
  onToggleLike: (commentId: string) => void;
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
}

export const ProjectDiscussion: React.FC<ProjectDiscussionProps> = ({
  project,
  currentUser,
  comments,
  highlightedCommentId = null,
  onPostComment,
  onToggleLike,
  onEditComment,
  onDeleteComment,
  onReportComment,
  onClearHighlightedComment,
}) => {
  const [sortOption, setSortOption] = useState<CommentSortOption>('top');
  const [isLoadingProject, setIsLoadingProject] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProjectComment | null>(null);
  const [reportTarget, setReportTarget] = useState<{
    comment: ProjectComment;
    authorIdentity: string;
  } | null>(null);

  // Brief clean skeleton transition when switching projects
  useEffect(() => {
    setIsLoadingProject(true);
    const timer = window.setTimeout(() => setIsLoadingProject(false), 180);
    return () => window.clearTimeout(timer);
  }, [project.id]);

  // Smooth scroll to deep-linked notification target comment
  useEffect(() => {
    if (!highlightedCommentId || isLoadingProject) return;
    const scrollTimer = window.setTimeout(() => {
      const el = document.getElementById(`comment-${highlightedCommentId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 240);

    const clearTimer = window.setTimeout(() => {
      onClearHighlightedComment?.();
    }, 4500);

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(clearTimer);
    };
  }, [highlightedCommentId, isLoadingProject, onClearHighlightedComment]);

  const currentUserIdentity = formatStudentCommentIdentity(
    currentUser.name,
    currentUser.rollNo
  );
  const currentUserRoleBadge = getProjectRoleBadge(
    project,
    currentUser.name,
    currentUser.rollNo
  );

  // Strict per-project isolation
  const projectComments = useMemo(
    () => comments.filter((c) => c.projectId === project.id),
    [comments, project.id]
  );

  const visibleCount = useMemo(
    () => projectComments.filter((c) => !c.deleted).length,
    [projectComments]
  );

  // Group replies by parentCommentId, chronologically oldest -> newest inside thread
  const repliesByParent = useMemo(() => {
    const map = new Map<string, ProjectComment[]>();
    projectComments
      .filter((c) => c.parentCommentId !== null)
      .sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      )
      .forEach((reply) => {
        if (!reply.parentCommentId) return;
        const list = map.get(reply.parentCommentId) || [];
        list.push(reply);
        map.set(reply.parentCommentId, list);
      });
    return map;
  }, [projectComments]);

  // Top-level comments sorted cleanly according to user choice
  const sortedParentComments = useMemo(() => {
    const parents = projectComments.filter((c) => {
      if (c.parentCommentId !== null) return false;
      if (!c.deleted) return true;
      // Only retain a deleted parent placeholder if active replies exist
      const childReplies = repliesByParent.get(c.id) || [];
      return childReplies.some((r) => !r.deleted);
    });

    return [...parents].sort((a, b) => {
      if (sortOption === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortOption === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      // Top Comments: likes desc -> reply count desc -> newest desc
      const likeDiff = b.likedByStudentIds.length - a.likedByStudentIds.length;
      if (likeDiff !== 0) return likeDiff;
      const replyDiff =
        (repliesByParent.get(b.id)?.filter((r) => !r.deleted).length || 0) -
        (repliesByParent.get(a.id)?.filter((r) => !r.deleted).length || 0);
      if (replyDiff !== 0) return replyDiff;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [projectComments, repliesByParent, sortOption]);

  const deleteTargetHasReplies = Boolean(
    deleteTarget &&
      deleteTarget.parentCommentId === null &&
      (repliesByParent.get(deleteTarget.id) || []).some((r) => !r.deleted)
  );

  return (
    <section
      id="project-discussion"
      aria-labelledby="project-discussion-heading"
      className="pt-8 border-t border-[#E6EFFC]"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FF] border border-[#CFE0FF] flex items-center justify-center text-[#0055F5] shrink-0">
              <MessageSquare className="w-4.5 h-4.5" strokeWidth={2} aria-hidden="true" />
            </div>
            <h2
              id="project-discussion-heading"
              className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight"
            >
              Project Discussion{' '}
              <span className="text-[#0055F5] tabular-nums">
                ({visibleCount})
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed max-w-2xl">
            Share your thoughts, appreciate the work and suggest improvements to
            help fellow students innovate.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start shrink-0">
          <CommentSortDropdown value={sortOption} onChange={setSortOption} />
        </div>
      </div>

      {/* Main Comment Composer */}
      <CommentComposer
        avatarUrl={currentUser.avatarUrl}
        studentIdentity={currentUserIdentity}
        roleBadge={currentUserRoleBadge}
        showVisibilityNotice
        onSubmit={(sanitizedText) =>
          onPostComment({
            projectId: project.id,
            text: sanitizedText,
            parentCommentId: null,
          })
        }
      />

      {/* Discussion Thread List / Loading / Empty State */}
      <div className="mt-6">
        {isLoadingProject ? (
          <div className="space-y-3" aria-busy="true" aria-label="Loading discussion">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#E6EFFC] p-4 animate-pulse"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E6EFFC] shrink-0" />
                  <div className="flex-1 space-y-2.5 pt-1">
                    <div className="h-3.5 w-44 rounded bg-[#E6EFFC]" />
                    <div className="h-3 w-full rounded bg-[#F1F5F9]" />
                    <div className="h-3 w-3/4 rounded bg-[#F1F5F9]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : sortedParentComments.length === 0 ? (
          <div className="rounded-2xl bg-[#F8FAFF] border border-dashed border-[#CFE0FF] px-6 py-10 text-center">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#DCE8FF] text-[#0055F5] flex items-center justify-center mx-auto shadow-xs">
              <MessagesSquare className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="mt-3.5 text-base font-extrabold text-[#0F172A]">
              Start the Conversation
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#64748B] max-w-md mx-auto leading-relaxed">
              No student comments on this project yet. Be the first to share
              constructive feedback, ask a technical question, or appreciate the
              team&apos;s effort.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedParentComments.map((parent) => (
              <CommentThread
                key={parent.id}
                project={project}
                parentComment={parent}
                replies={repliesByParent.get(parent.id) || []}
                currentUser={currentUser}
                highlightedCommentId={highlightedCommentId}
                onPostReply={({
                  parentCommentId,
                  replyToCommentId,
                  replyToIdentity,
                  text,
                }) =>
                  onPostComment({
                    projectId: project.id,
                    parentCommentId,
                    replyToCommentId,
                    replyToIdentity,
                    text,
                  })
                }
                onToggleLike={onToggleLike}
                onEditSave={onEditComment}
                onDeleteRequest={(target) => setDeleteTarget(target)}
                onReportRequest={(target, identity) =>
                  setReportTarget({ comment: target, authorIdentity: identity })
                }
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteCommentDialog
        open={Boolean(deleteTarget)}
        hasReplies={deleteTargetHasReplies}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDeleteComment(deleteTarget.id);
          }
          setDeleteTarget(null);
        }}
      />

      {/* Report Comment Modal */}
      <ReportCommentDialog
        open={Boolean(reportTarget)}
        targetAuthorIdentity={reportTarget?.authorIdentity || ''}
        onClose={() => setReportTarget(null)}
        onSubmit={(reason, details) => {
          if (reportTarget) {
            onReportComment(reportTarget.comment.id, reason, details);
          }
          setReportTarget(null);
        }}
      />
    </section>
  );
};
