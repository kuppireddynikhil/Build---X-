import React from 'react';
import { BUILDX_TEAM_CONFIG } from '../../data/teamData';
import { LeadershipProfileCard } from './LeadershipProfileCard';
import { TeamMembersCarousel } from './TeamMembersCarousel';

export const MeetOurTeamSection: React.FC = () => {
  const { facultyCoordinator, teamLead, teamMembers } = BUILDX_TEAM_CONFIG;

  return (
    <section
      id="team"
      aria-labelledby="meet-our-team-heading"
      className="relative bg-gradient-to-b from-white via-[#F6FAFF] to-[#F3F8FF] border-t border-[#E6EFFC] py-16 lg:py-20 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0055F5]">
            THE PEOPLE BEHIND BUILD-X
          </p>
          <h2
            id="meet-our-team-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight"
          >
            Meet Our <span className="text-[#0055F5]">Team</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
            Meet the passionate minds behind Build-X, working together to
            empower student innovation, collaboration and creativity.
          </p>
        </div>

        {/* Part A — Stationary, Centered Side-by-Side Leadership Row */}
        <div
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[748px] mx-auto justify-items-center items-stretch"
          aria-label="Build-X Coordinator and Team Lead"
        >
          <LeadershipProfileCard profile={facultyCoordinator} />
          <LeadershipProfileCard profile={teamLead} />
        </div>

        {/* Part B — Continuous Infinite Horizontal Carousel of 7 Student Team Members */}
        <TeamMembersCarousel members={teamMembers} />
      </div>
    </section>
  );
};
