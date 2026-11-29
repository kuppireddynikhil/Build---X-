import React, { useState } from 'react';
import { ThumbsUp } from 'lucide-react';

interface CommentLikeButtonProps {
  liked: boolean;
  count: number;
  onToggle: () => void;
  size?: 'sm' | 'md';
}

export const CommentLikeButton: React.FC<CommentLikeButtonProps> = ({
  liked,
  count,
  onToggle,
  size = 'md',
}) => {
  const [busy, setBusy] = useState(false);

  const handleClick = () => {
    if (busy) return;
    setBusy(true);
    onToggle();
    window.setTimeout(() => setBusy(false), 180);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      aria-pressed={liked}
      aria-label={liked ? 'Remove like' : 'Like comment'}
      className={`inline-flex items-center gap-1.5 rounded-lg font-semibold transition-colors select-none ${
        size === 'sm' ? 'px-2 py-1 text-xs' : 'px-2.5 py-1 text-xs'
      } ${
        liked
          ? 'text-[#0055F5] bg-[#EEF4FF] border border-[#CFE0FF]'
          : 'text-[#64748B] hover:text-[#0055F5] hover:bg-[#F4F8FF] border border-transparent'
      } disabled:opacity-70`}
    >
      <ThumbsUp
        className={`${size === 'sm' ? 'w-3.5 h-3.5' : 'w-3.5 h-3.5'} transition-transform ${
          liked ? 'stroke-[#0055F5] scale-105' : 'stroke-current'
        }`}
        strokeWidth={liked ? 2.25 : 1.9}
        aria-hidden="true"
      />
      <span className="tabular-nums">{count}</span>
    </button>
  );
};
