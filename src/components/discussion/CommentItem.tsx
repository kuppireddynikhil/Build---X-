import React, { useState } from 'react';
import { AlertCircle, Check, CornerDownRight, Flag, X } from 'lucide-react';
import { Project, ProjectComment, UserProfile } from '../../types';
import {
  MAX_COMMENT_LENGTH,
  formatRelativeTimestamp,
  formatStudentCommentIdentity,
  getProjectRoleBadge,
  validatePlainTextComment,
} from '../../services/discussionService';
import { CommentLikeButton } from './CommentLikeButton';
import { CommentOptionsMenu } from './CommentOptionsMenu';

interface CommentItemProps {
  project: Project;
  comment: ProjectComment;
  currentUser: UserProfile;
  isHighlighted?: boolean;
  onToggleLike: (commentId: string) => void;
  onReplyClick: (replyToCommentId: string, replyToIdentity: string) => void;
  onEditSave: (
    commentId: string,
    newText: string
  ) => { ok: boolean; error?: string } | void;
  onDeleteRequest: (comment: ProjectComment) => void;
  onReportRequest: (comment: ProjectComment, authorIdentity: string) => void;
}

export const CommentItem: React.FC<CommentItemProps> = ({
  project,
  comment,
  currentUser,
  isHighlighted = false,
  onToggleLike,
  onReplyClick,
  onEditSave,
  onDeleteRequest,
  onReportRequest,
}) => {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(comment.text);
  const [editError, setEditError] = useState<string | null>(null);

  // Neutral placeholder when a parent comment with active replies was deleted
  if (comment.deleted) {
    return (
      <div
        id={`comment-${comment.id}`}
        className="rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] px-4 py-3 text-xs sm:text-[13px] italic text-[#64748B]"
      >
        Comment deleted
      </div>
    );
  }

  const authorIdentity = formatStudentCommentIdentity(
    comment.authorName,
    comment.authorRollNo
  );
  const roleBadge = getProjectRoleBadge(
    project,
    comment.authorName,
    comment.authorRollNo
  );
  const isOwner = comment.authorStudentId === currentUser.id;
  const liked = comment.likedByStudentIds.includes(currentUser.id);
  const alreadyReported = comment.reports.some(
    (r) => r.reporterStudentId === currentUser.id
  );

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validatePlainTextComment(editText);
    if (!validation.valid) {
      setEditError(validation.error || 'Unable to save changes.');
      return;
    }
    const result = onEditSave(comment.id, validation.sanitized);
    if (result && result.ok === false) {
      setEditError(result.error || 'Could not update comment.');
      return;
    }
    setEditing(false);
    setEditError(null);
  };

  return (
    <div
      id={`comment-${comment.id}`}
      className={`rounded-2xl px-4 py-3.5 transition-all duration-500 ${
        isHighlighted
          ? 'bg-[#EEF5FF] ring-2 ring-[#0055F5]/40'
          : 'bg-white border border-[#E6EFFC] hover:border-[#CFE0FF]'
      }`}
    >
      <div className="flex items-start gap-3">
        {comment.authorAvatar ? (
          <img
            src={comment.authorAvatar}
            alt={authorIdentity}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-[#CFE0FF] shrink-0 mt-0.5"
          />
        ) : (
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#DCE8FF] text-[#0055F5] text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
            {comment.authorName.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="flex-1 min-w-0">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
              <span className="text-[13px] sm:text-sm font-bold text-[#0F172A] break-all">
                {authorIdentity}
              </span>
              {roleBadge && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#EEF4FF] text-[#0055F5] border border-[#CFE0FF]">
                  {roleBadge}
                </span>
              )}
              <span className="text-xs font-medium text-[#64748B]">
                {formatRelativeTimestamp(comment.createdAt)}
              </span>
              {comment.edited && (
                <span className="text-xs font-medium text-[#94A3B8]">
                  (Edited)
                </span>
              )}
              {alreadyReported && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-md">
                  <Flag className="w-3 h-3" aria-hidden="true" />
                  Reported
                </span>
              )}
            </div>

            {!editing && (
              <CommentOptionsMenu
                isOwner={isOwner}
                alreadyReported={alreadyReported}
                onEdit={() => {
                  setEditText(comment.text);
                  setEditError(null);
                  setEditing(true);
                }}
                onDelete={() => onDeleteRequest(comment)}
                onReport={() => onReportRequest(comment, authorIdentity)}
              />
            )}
          </div>

          {/* Comment Text or Inline Edit Form */}
          {editing ? (
            <form onSubmit={handleSaveEdit} className="mt-2.5 space-y-2">
              <textarea
                rows={3}
                value={editText}
                onChange={(e) => {
                  setEditText(e.target.value);
                  if (editError) setEditError(null);
                }}
                onPaste={(e) => {
                  const hasMedia =
                    (e.clipboardData?.files && e.clipboardData.files.length > 0) ||
                    Array.from(e.clipboardData?.items || []).some(
                      (i) => i.kind === 'file' || i.type.startsWith('image/')
                    );
                  if (hasMedia) {
                    e.preventDefault();
                    setEditError(
                      'Media attachments and images are not permitted. Use plain text only.'
                    );
                  }
                }}
                className="w-full rounded-xl border border-[#0055F5] bg-[#FBFDFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 resize-y"
              />
              {editError && (
                <p className="flex items-center gap-1.5 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {editError}
                </p>
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#64748B] tabular-nums">
                  {editText.length} / {MAX_COMMENT_LENGTH} characters
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(false);
                      setEditError(null);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#475569] hover:bg-[#F1F5F9] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={
                      !editText.trim() || editText.length > MAX_COMMENT_LENGTH
                    }
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#0055F5] hover:bg-[#0044CC] disabled:bg-[#94A3B8] transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Save Changes
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <p className="mt-2 text-sm text-[#1E293B] leading-relaxed whitespace-pre-wrap break-words">
              {comment.text}
            </p>
          )}

          {/* Action Row */}
          {!editing && (
            <div className="mt-2.5 flex items-center gap-2">
              <CommentLikeButton
                liked={liked}
                count={comment.likedByStudentIds.length}
                onToggle={() => onToggleLike(comment.id)}
              />
              <button
                type="button"
                onClick={() => onReplyClick(comment.id, authorIdentity)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#64748B] hover:text-[#0055F5] hover:bg-[#EEF4FF] transition-colors"
              >
                <CornerDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                Reply
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
