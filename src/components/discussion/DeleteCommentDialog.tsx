import React from 'react';
import { Trash2, X } from 'lucide-react';

interface DeleteCommentDialogProps {
  open: boolean;
  hasReplies: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteCommentDialog: React.FC<DeleteCommentDialogProps> = ({
  open,
  hasReplies,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-comment-title"
    >
      <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_24px_60px_rgba(15,23,42,0.22)] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EEF2F7]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <h3
              id="delete-comment-title"
              className="text-sm font-bold text-[#0F172A]"
            >
              Delete Comment?
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
            {hasReplies
              ? 'This comment has student replies. Deleting it will replace your message with a neutral "Comment deleted" notice while keeping the replies intact.'
              : 'Are you sure you want to permanently delete your comment? This action cannot be undone.'}
          </p>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475569] bg-[#F1F5F9] hover:bg-[#E2E8F0] transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition-colors"
            >
              Delete Comment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
