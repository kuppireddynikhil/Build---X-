import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BuildXTeamProfile } from '../../types';
import { TeamMemberCard } from './TeamMemberCard';

interface TeamMembersCarouselProps {
  members: BuildXTeamProfile[];
}

export const TeamMembersCarousel: React.FC<TeamMembersCarouselProps> = ({
  members,
}) => {
  const [manualPaused, setManualPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  const isPaused = manualPaused || hoverPaused || focusPaused || prefersReducedMotion;

  // 7 cards * ~278px per card (~1946px track) / ~30px/s = ~64s smooth linear speed
  const durationSeconds = Math.max(38, Math.round((members.length * 278) / 30));

  return (
    <div className="mt-14">
      {/* Subheading + subtle accessible Pause/Play toggle */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-7">
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
          Our Team Members
        </h3>
        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setManualPaused((prev) => !prev)}
            aria-pressed={manualPaused}
            aria-label={
              manualPaused
                ? 'Resume team members carousel'
                : 'Pause team members carousel'
            }
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#475569] bg-white border border-[#DCE8FF] hover:border-[#0055F5]/40 hover:text-[#0055F5] shadow-xs transition-colors"
          >
            {manualPaused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Play
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                Pause
              </>
            )}
          </button>
        )}
      </div>

      {/* Desktop/Tablet: Seamless Infinite Right-to-Left Marquee */}
      {!prefersReducedMotion && (
        <div
          className="hidden md:block relative overflow-hidden py-2"
          role="region"
          aria-label="Build-X student team members"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocusCapture={() => setFocusPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocusPaused(false);
            }
          }}
        >
          {/* Soft edge fade masks matching section sky-white backdrop */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-[#F5F9FF] to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-[#F5F9FF] to-transparent"
            aria-hidden="true"
          />

          <div
            className="buildx-marquee-track"
            data-paused={isPaused ? 'true' : 'false'}
            style={
              {
                '--marquee-duration': `${durationSeconds}s`,
              } as React.CSSProperties
            }
          >
            {/* Track 1: Accessible canonical 7 unique profiles */}
            <div className="flex items-stretch gap-5 pr-5 shrink-0">
              {members.map((member) => (
                <TeamMemberCard key={member.id} profile={member} />
              ))}
            </div>

            {/* Track 2: Visual seamless duplicate hidden from assistive technology and Tab focus */}
            <div
              className="flex items-stretch gap-5 pr-5 shrink-0"
              aria-hidden="true"
            >
              {members.map((member) => (
                <TeamMemberCard
                  key={`${member.id}-dup`}
                  profile={member}
                  isDuplicate
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile touch-swipe track & reduced-motion fallback: strictly 7 unique profiles */}
      <div
        className={`${
          prefersReducedMotion ? 'block' : 'md:hidden'
        } overflow-x-auto pb-3 -mx-4 px-4 snap-x snap-mandatory`}
        role="region"
        aria-label="Build-X student team members"
      >
        <div className="flex items-stretch gap-4 w-max mx-auto">
          {members.map((member) => (
            <TeamMemberCard key={member.id} profile={member} />
          ))}
        </div>
      </div>
    </div>
  );
};
