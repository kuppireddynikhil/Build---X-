import React from 'react';
import { BuildXTeamProfile } from '../../types';
import { TeamAvatar } from './TeamAvatar';

interface TeamMemberCardProps {
  profile: BuildXTeamProfile;
  isDuplicate?: boolean;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  profile,
  isDuplicate = false,
}) => {
  return (
    <article
      tabIndex={isDuplicate ? -1 : 0}
      className="w-[244px] sm:w-[258px] shrink-0 snap-center flex flex-col items-center text-center bg-white rounded-2xl border border-[#E2ECFF] px-5 py-6 shadow-[0_8px_22px_rgba(15,23,42,0.045)] hover:shadow-[0_14px_30px_rgba(0,85,245,0.09)] hover:border-[#BFD6FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0055F5] focus-visible:ring-offset-2 transition-all duration-200"
    >
      <TeamAvatar
        photoPath={profile.photoPath}
        fullName={profile.fullName}
        role={profile.role}
        size="md"
      />

      <h4 className="mt-3.5 text-[15px] font-bold text-[#0F172A] tracking-tight line-clamp-1">
        {profile.fullName}
      </h4>

      <span className="mt-1.5 inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#EFF5FF] text-[#0055F5] border border-[#DCE8FF]">
        {profile.role}
      </span>

      <div className="mt-3 pt-2.5 w-full border-t border-[#F1F5F9] space-y-0.5">
        {profile.academicYear && (
          <p className="text-xs font-semibold text-[#334155]">
            {profile.academicYear}
          </p>
        )}
        <p className="text-xs font-medium text-[#64748B] line-clamp-1">
          {profile.branch}
        </p>
      </div>
    </article>
  );
};
