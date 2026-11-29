import React, { useMemo, useState } from 'react';
import {
  Bell,
  CheckCheck,
  MessageSquare,
  MessageSquareMore,
  Search,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { AppRoute, NotificationCategory, NotificationItem, UserProfile } from '../types';

interface NotificationsHubPageProps {
  user: UserProfile;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onToggleRead: (id: string) => void;
  onNavigate: (
    route: AppRoute,
    options?: { projectId?: string; commentId?: string }
  ) => void;
  onToast: (title: string, description?: string) => void;
}

export const NotificationsHubPage: React.FC<NotificationsHubPageProps> = ({
  user,
  notifications,
  onMarkAllRead,
  onToggleRead,
  onNavigate,
  onToast,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | NotificationCategory>('All');
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [prefs, setPrefs] = useState({
    verification: true,
    guidance: true,
    discussion: true,
    social: true,
    expo: true,
  });

  const filtered = useMemo(() => {
    return notifications
      .filter((n) => (selectedCategory === 'All' ? true : n.category === selectedCategory))
      .filter((n) => (unreadOnly ? n.unread : true))
      .filter((n) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          n.title.toLowerCase().includes(q) ||
          n.description.toLowerCase().includes(q)
        );
      });
  }, [notifications, selectedCategory, unreadOnly, searchQuery]);

  const groups: ('Today' | 'Yesterday' | 'Earlier')[] = ['Today', 'Yesterday', 'Earlier'];
  const unreadCount = notifications.filter((n) => n.unread).length;

  const getIcon = (cat: NotificationCategory) => {
    switch (cat) {
      case 'Verification':
        return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      case 'Guidance':
        return <MessageSquareMore className="w-5 h-5 text-[#0055F5]" />;
      case 'Discussion':
        return <MessageSquare className="w-5 h-5 text-[#0055F5]" />;
      case 'Social':
        return <UserPlus className="w-5 h-5 text-violet-600" />;
      default:
        return <Bell className="w-5 h-5 text-amber-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F7FC] pb-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Header Bar */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="hover:text-[#0055F5] cursor-pointer"
              >
                Dashboard
              </button>
              <span>/</span>
              <span className="text-[#0B1026]">Notifications</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0B1026]">
              Notifications Hub
            </h1>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              {unreadCount} unread campus alerts across verifications, guidance, and peers
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setUnreadOnly((u) => !u)}
              className={`px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                unreadOnly
                  ? 'bg-[#EBF3FF] border-[#DCE1FF] text-[#0055F5]'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              Unread Only
            </button>
            <button
              type="button"
              onClick={onMarkAllRead}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold shadow-sm cursor-pointer"
            >
              <CheckCheck className="w-4 h-4" />
              <span>Mark All as Read</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Feed */}
          <div className="lg:col-span-8 space-y-5">
            {/* Tabs + Search */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                {(['All', 'Verification', 'Guidance', 'Discussion', 'Social', 'System'] as const).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setSelectedCategory(tab)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                        selectedCategory === tab
                          ? 'bg-[#0055F5] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>

              <div className="relative sm:w-56">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter alerts..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0055F5]"
                />
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-2">
                <p className="font-display font-bold text-base text-[#0B1026]">
                  You are all caught up!
                </p>
                <p className="text-xs text-slate-500">
                  No alerts match the current filter criteria.
                </p>
              </div>
            ) : (
              groups.map((grp) => {
                const items = filtered.filter((n) => n.group === grp);
                if (items.length === 0) return null;
                return (
                  <div key={grp} className="space-y-3">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
                      {grp}
                    </h2>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className={`rounded-2xl border p-5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                            item.unread
                              ? 'bg-[#F5F9FF] border-[#DCE1FF] shadow-xs'
                              : 'bg-white border-slate-200/80'
                          }`}
                        >
                          <div className="flex items-start gap-3.5">
                            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                              {getIcon(item.category)}
                            </div>
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600">
                                  {item.category}
                                </span>
                                <span className="text-[11px] text-slate-400">
                                  {item.timeAgo}
                                </span>
                                {item.unread && (
                                  <span className="w-2 h-2 rounded-full bg-[#0055F5]" />
                                )}
                              </div>
                              <h3 className="font-display font-bold text-sm text-[#0B1026]">
                                {item.title}
                              </h3>
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                            {item.actionLabel && item.targetRoute && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (item.unread) onToggleRead(item.id);
                                  onNavigate(item.targetRoute!, {
                                    projectId: item.targetProjectId,
                                    commentId: item.targetCommentId,
                                  });
                                }}
                                className="px-3.5 py-2 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                              >
                                {item.actionLabel}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onToggleRead(item.id)}
                              className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                            >
                              {item.unread ? 'Mark Read' : 'Unread'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Pulse & Preferences */}
          <aside className="lg:col-span-4 space-y-5">
            {/* Verification Readiness Gauge */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Monthly Pulse
                  </p>
                  <h3 className="font-display font-extrabold text-lg text-[#0B1026]">
                    Verification Readiness
                  </h3>
                </div>
                <span className="font-display font-extrabold text-2xl text-[#0055F5] tabular-nums">
                  {user.verificationScore}%
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0055F5] to-emerald-500"
                  style={{ width: `${user.verificationScore}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Your verified projects and active guidance threads keep you in the top 10% of {user.department} creators this semester.
              </p>
            </div>

            {/* Notification Preferences */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <h3 className="font-display font-bold text-base text-[#0B1026]">
                Notification Preferences
              </h3>
              <div className="space-y-3">
                {[
                  { key: 'verification' as const, label: 'Admin Verification Updates' },
                  { key: 'guidance' as const, label: 'Admin Guidance Replies' },
                  { key: 'discussion' as const, label: 'Project Discussion Replies & Likes' },
                  { key: 'social' as const, label: 'Peer Followers & Bookmarks' },
                  { key: 'expo' as const, label: 'Campus Hackathon & Expo Alerts' },
                ].map((pref) => (
                  <label
                    key={pref.key}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#F8FBFF] border border-slate-100 cursor-pointer"
                  >
                    <span className="text-xs font-semibold text-slate-700">
                      {pref.label}
                    </span>
                    <input
                      type="checkbox"
                      checked={prefs[pref.key]}
                      onChange={(e) => {
                        setPrefs((p) => ({ ...p, [pref.key]: e.target.checked }));
                        onToast('Preferences Updated', `${pref.label} preference saved.`);
                      }}
                      className="w-4 h-4 accent-[#0055F5]"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Expo Banner */}
            <div className="rounded-3xl bg-gradient-to-br from-[#0041BF] to-[#0055F5] text-white p-6 space-y-3 shadow-lg shadow-blue-600/20">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-100">
                <Sparkles className="w-4 h-4" />
                <span>Upcoming Campus Event</span>
              </div>
              <h3 className="font-display font-extrabold text-lg">
                Build-X Annual Innovation Expo 2025
              </h3>
              <p className="text-xs text-blue-100 leading-relaxed">
                Verified projects submitted before April 10 qualify automatically for live hardware &amp; AI showcase booths.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('upload')}
                className="w-full py-2.5 rounded-xl bg-white text-[#0055F5] text-xs font-bold hover:bg-blue-50 cursor-pointer"
              >
                Submit Project for Expo
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
