import React, { useMemo, useState } from 'react';
import {
  Award,
  Search,
  Sparkles,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { DESIGN_IMAGES } from '../assets/designImages';
import { SafeImage } from '../components/SafeImage';
import { AppRoute, PeerConnection } from '../types';

interface ConnectionsPageProps {
  mode: 'following' | 'followers';
  peers: PeerConnection[];
  onSwitchMode: (mode: 'following' | 'followers') => void;
  onToggleFollowPeer: (peerId: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export const ConnectionsPage: React.FC<ConnectionsPageProps> = ({
  mode,
  peers,
  onSwitchMode,
  onToggleFollowPeer,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const followingCount = peers.filter((p) => p.isFollowing).length;
  const followersCount = peers.filter((p) => p.followsYou).length;

  const list = useMemo(() => {
    return peers
      .filter((p) => (mode === 'following' ? p.isFollowing : p.followsYou))
      .filter((p) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.username.toLowerCase().includes(q) ||
          p.department.toLowerCase().includes(q) ||
          p.topSkill.toLowerCase().includes(q)
        );
      });
  }, [peers, mode, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-[#0B162C] text-white p-6 sm:p-8 shadow-md">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <SafeImage
            src={DESIGN_IMAGES.connectionsBanner}
            alt="Campus Connections Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
              Campus Innovator Network
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 mt-1">
              Connect with cross-department builders, teammates, and domain specialists.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0055F5] hover:bg-blue-50 text-xs font-bold shadow-md cursor-pointer self-start sm:self-center"
          >
            <Sparkles className="w-4 h-4" />
            <span>Browse Campus Projects</span>
          </button>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => onSwitchMode('following')}
            className={`px-4 py-2 rounded-lg text-xs font-bold tabular-nums cursor-pointer ${
              mode === 'following'
                ? 'bg-white text-[#0055F5] shadow-xs'
                : 'text-slate-600'
            }`}
          >
            Following ({followingCount})
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode('followers')}
            className={`px-4 py-2 rounded-lg text-xs font-bold tabular-nums cursor-pointer ${
              mode === 'followers'
                ? 'bg-white text-[#0055F5] shadow-xs'
                : 'text-slate-600'
            }`}
          >
            Followers ({followersCount})
          </button>
        </div>

        <div className="relative sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, @handle, or skill..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0055F5]"
          />
        </div>
      </div>

      {/* Peer Rows */}
      <div className="bg-white rounded-3xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden shadow-xs">
        {list.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            No campus peers match your search.
          </div>
        ) : (
          list.map((peer) => (
            <div
              key={peer.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F8FBFF] transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="relative shrink-0">
                  <SafeImage
                    src={peer.avatarUrl}
                    alt={peer.name}
                    className="w-12 h-12 rounded-2xl object-cover"
                  />
                  {peer.online && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-bold text-sm text-[#0B1026]">
                      {peer.name}
                    </h3>
                    <span className="text-xs text-slate-400">{peer.username}</span>
                    <span className="px-2 py-0.5 rounded-md bg-[#EBF3FF] text-[#0055F5] text-[10px] font-bold">
                      {peer.department} · {peer.year}
                    </span>
                    {peer.followsYou && mode === 'following' && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-semibold">
                        Follows you
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600">{peer.bio}</p>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 tabular-nums">
                    <span className="font-semibold text-[#0055F5]">{peer.topSkill}</span>
                    <span>· {peer.projectsCount} Verified Projects</span>
                    <span>· {peer.followersCount} Followers</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleFollowPeer(peer.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold shrink-0 self-start sm:self-center cursor-pointer transition-colors ${
                  peer.isFollowing
                    ? 'bg-[#EBF3FF] text-[#0055F5] hover:bg-rose-50 hover:text-rose-600'
                    : 'bg-[#0055F5] text-white hover:bg-[#0043B3]'
                }`}
              >
                {peer.isFollowing ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Follow Back</span>
                  </>
                )}
              </button>
            </div>
          ))
        )}
      </div>

      {/* 3 Bento Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: 'Cross-Dept Reach',
            desc: 'You connect with builders across CSM, CSE, ECE, CSC, EEE, MECH & CIVIL.',
            icon: Users,
          },
          {
            title: 'Co-Author Teams',
            desc: '4 peers in your network collaborated on verified capstone prototypes.',
            icon: Award,
          },
          {
            title: 'Live Lab Activity',
            desc: `${peers.filter((p) => p.online).length} peers in your circle are active on Build-X today.`,
            icon: Sparkles,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-1.5 shadow-xs"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0055F5]">
                <Icon className="w-4 h-4" />
                <span>{card.title}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
