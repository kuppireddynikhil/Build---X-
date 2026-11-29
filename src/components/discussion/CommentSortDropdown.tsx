import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import { CommentSortOption } from '../../types';

interface CommentSortDropdownProps {
  value: CommentSortOption;
  onChange: (value: CommentSortOption) => void;
}

export const CommentSortDropdown: React.FC<CommentSortDropdownProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="inline-flex items-center gap-2 bg-[#F8FAFF] border border-[#DCE8FF] rounded-xl px-3 py-1.5">
      <ArrowUpDown className="w-3.5 h-3.5 text-[#0055F5] shrink-0" aria-hidden="true" />
      <label htmlFor="discussion-sort-select" className="sr-only">
        Sort project comments
      </label>
      <select
        id="discussion-sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value as CommentSortOption)}
        className="bg-transparent text-xs sm:text-[13px] font-semibold text-[#1E293B] focus:outline-none cursor-pointer pr-1"
      >
        <option value="top">Top Comments</option>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>
    </div>
  );
};
