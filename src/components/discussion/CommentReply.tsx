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

interface CommentReplyProps {
  project: Project;
  reply: ProjectComment;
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

export const CommentReply: React.FC<CommentReplyProps> = ({
  project,
  reply,
  currentUser,
  isHighlighted = false,
  onToggleLike,
  onReplyClick,
  onEditSave,
  onDeleteRequest,
  onReportRequest,
}) => {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(reply.text);
  const [editError, setEditError] = useState<string | null>(null);

  const authorIdentity = formatStudentCommentIdentity(
    reply.authorName,
    reply.authorRollNo
  );
  const roleBadge = getProjectRoleBadge(
    project,
    reply.authorName,
    reply.authorRollNo
  );
  const isOwner = reply.authorStudentId === currentUser.id;
  const liked = reply.likedByStudentIds.includes(currentUser.id);
  const alreadyReported = reply.reports.some(
    (r) => r.reporterStudentId === currentUser.id
  );

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validatePlainTextComment(editText);
    if (!validation.valid) {
      setEditError(validation.error || 'Unable to save comment.');
      return;
    }
    const result = onEditSave(reply.id, validation.sanitized);
    if (result && result.ok === false) {
      setEditError(result.error || 'Could not update reply.');
      return;
    }
    setEditing(false);
    setEditError(null);
  };

  return (
    <div
      id={`comment-${reply.id}`}
      className={`rounded-xl px-3.5 py-3 transition-all duration-500 ${
        isHighlighted
          ? 'bg-[#EEF5FF] ring-2 ring-[#0055F5]/40'
          : 'bg-[#F8FAFF]/80 hover:bg-[#F4F8FF]'
      }`}
    >
      <div className="flex items-start gap-2.5">
        {reply.authorAvatar ? (
          <img
            src={reply.authorAvatar}
            alt={authorIdentity}
            className="w-8 h-8 rounded-full object-cover border border-[#CFE0FF] shrink-0 mt-0.5"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-[#DCE8FF] text-[#0055F5] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
            {reply.authorName.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="flex-1 min-w-0">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
              <span className="text-xs sm:text-[13px] font-bold text-[#0F172A] break-all">
                {authorIdentity}
              </span>
              {roleBadge && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#E6F0FF] text-[#0055F5] border border-[#CFE0FF]">
                  {roleBadge}
                </span>
              )}
              <span className="text-[11px] font-medium text-[#64748B]">
                {formatRelativeTimestamp(reply.createdAt)}
              </span>
              {reply.edited && (
                <span className="text-[11px] font-medium text-[#94A3B8]">
                  (Edited)
                </span>
              )}
              {alreadyReported && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-md">
                  <Flag className="w-2.5 h-2.5" aria-hidden="true" />
                  Reported
                </span>
              )}
            </div>

            {!editing && (
              <CommentOptionsMenu
                isOwner={isOwner}
                alreadyReported={alreadyReported}
                onEdit={() => {
                  setEditText(reply.text);
                  setEditError(null);
                  setEditing(true);
                }}
                onDelete={() => onDeleteRequest(reply)}
                onReport={() => onReportRequest(reply, authorIdentity)}
              />
            )}
          </div>

          {/* Body or Inline Edit Form */}
          {editing ? (
            <form onSubmit={handleSaveEdit} className="mt-2 space-y-2">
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
                className="w-full rounded-xl border border-[#0055F5] bg-white px-3 py-2 text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 resize-y"
              />
              {editError && (
                <p className="flex items-center gap-1.5 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {editError}
                </p>
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-[#64748B] tabular-nums">
                  {editText.length} / {MAX_COMMENT_LENGTH}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(false);
                      setEditError(null);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#475569] hover:bg-[#E2E8F0]/60 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={
                      !editText.trim() || editText.length > MAX_COMMENT_LENGTH
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#0055F5] hover:bg-[#0044CC] disabled:bg-[#94A3B8] transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Save Changes
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <p className="mt-1.5 text-[13px] sm:text-sm text-[#1E293B] leading-relaxed whitespace-pre-wrap break-words">
              {reply.replyToIdentity && (
                <span className="inline-block mr-1.5 text-xs font-semibold text-[#0055F5]">
                  @{reply.replyToIdentity}
                </span>
              )}
              {reply.text}
            </p>
          )}

          {/* Action Row */}
          {!editing && (
            <div className="mt-2 flex items-center gap-2">
              <CommentLikeButton
                liked={liked}
                count={reply.likedByStudentIds.length}
                onToggle={() => onToggleLike(reply.id)}
                size="sm"
              />
              <button
                type="button"
                onClick={() => onReplyClick(reply.id, authorIdentity)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold text-[#64748B] hover:text-[#0055F5] hover:bg-[#EEF4FF] transition-colors"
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
