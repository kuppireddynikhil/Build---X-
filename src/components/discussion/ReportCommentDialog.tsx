import React, { useState } from 'react';
import { Flag, X } from 'lucide-react';
import { CommentReportReason } from '../../types';

const REPORT_REASONS: CommentReportReason[] = [
  'Abusive language',
  'Harassment',
  'Spam',
  'Inappropriate content',
  'Irrelevant content',
  'Other',
];

interface ReportCommentDialogProps {
  open: boolean;
  targetAuthorIdentity: string;
  onClose: () => void;
  onSubmit: (reason: CommentReportReason, details?: string) => void;
}

export const ReportCommentDialog: React.FC<ReportCommentDialogProps> = ({
  open,
  targetAuthorIdentity,
  onClose,
  onSubmit,
}) => {
  const [selectedReason, setSelectedReason] =
    useState<CommentReportReason>('Spam');
  const [details, setDetails] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(selectedReason, details.trim() || undefined);
    setDetails('');
    setSelectedReason('Spam');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-comment-title"
    >
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#DCE8FF] shadow-[0_24px_60px_rgba(15,23,42,0.22)] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EEF2F7] bg-[#F8FAFF]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <Flag className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="report-comment-title"
                className="text-sm font-bold text-[#0F172A]"
              >
                Report Comment
              </h3>
              <p className="text-[11px] text-[#64748B]">
                Flagged for Build-X Administrator review
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close report dialog"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:bg-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <p className="text-xs text-[#475569] leading-relaxed">
            Why are you reporting the comment by{' '}
            <span className="font-semibold text-[#0F172A] break-all">
              {targetAuthorIdentity}
            </span>
            ? Reported comments are queued for admin moderation without
            immediately removing the discussion.
          </p>

          <fieldset className="space-y-2">
            <legend className="text-xs font-bold text-[#334155] mb-1">
              Select a reason
            </legend>
            {REPORT_REASONS.map((reason) => (
              <label
                key={reason}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                  selectedReason === reason
                    ? 'border-[#0055F5] bg-[#EEF4FF] text-[#0F172A]'
                    : 'border-[#E2E8F0] hover:border-[#CBD5E1] text-[#334155]'
                }`}
              >
                <input
                  type="radio"
                  name="report-reason"
                  value={reason}
                  checked={selectedReason === reason}
                  onChange={() => setSelectedReason(reason)}
                  className="accent-[#0055F5]"
                />
                <span>{reason}</span>
              </label>
            ))}
          </fieldset>

          <div>
            <label
              htmlFor="report-extra-details"
              className="block text-xs font-bold text-[#334155] mb-1.5"
            >
              Additional context (optional)
            </label>
            <textarea
              id="report-extra-details"
              rows={2}
              maxLength={300}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Add any helpful details for Build-X administrators..."
              className="w-full rounded-xl border border-[#DCE8FF] bg-[#F8FAFF] px-3 py-2 text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0055F5]/25 focus:border-[#0055F5] resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475569] bg-[#F1F5F9] hover:bg-[#E2E8F0] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#0055F5] hover:bg-[#0044CC] shadow-sm transition-colors"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
