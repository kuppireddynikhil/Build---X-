import React, { useEffect, useRef, useState } from 'react';
import { Flag, MoreVertical, Pencil, Trash2 } from 'lucide-react';

interface CommentOptionsMenuProps {
  isOwner: boolean;
  alreadyReported: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onReport: () => void;
}

export const CommentOptionsMenu: React.FC<CommentOptionsMenuProps> = ({
  isOwner,
  alreadyReported,
  onEdit,
  onDelete,
  onReport,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Comment options"
        className="w-7 h-7 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
      >
        <MoreVertical className="w-4 h-4" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-1.5 w-44 rounded-xl bg-white border border-[#E2E8F0] shadow-[0_12px_28px_rgba(15,23,42,0.12)] py-1.5 z-30"
        >
          {isOwner ? (
            <>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onEdit();
                }}
                className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#1E293B] hover:bg-[#F4F8FF] hover:text-[#0055F5] flex items-center gap-2.5 transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                Edit Comment
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onDelete();
                }}
                className="w-full px-3.5 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Delete Comment
              </button>
            </>
          ) : (
            <button
              type="button"
              role="menuitem"
              disabled={alreadyReported}
              onClick={() => {
                setOpen(false);
                onReport();
              }}
              className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#334155] hover:bg-amber-50 hover:text-amber-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2.5 transition-colors"
            >
              <Flag className="w-3.5 h-3.5" aria-hidden="true" />
              {alreadyReported ? 'Already Reported' : 'Report Comment'}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
