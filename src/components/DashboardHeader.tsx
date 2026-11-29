import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  CheckCheck,
  ChevronDown,
  KeyRound,
  LogOut,
  Menu,
  MessageSquare,
  MessageSquareMore,
  Settings,
  ShieldCheck,
  User,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { AppRoute, NotificationCategory, NotificationItem, UserProfile } from '../types';
import { BuildXLogo } from './BuildXLogo';
import { SafeImage } from './SafeImage';

interface DashboardHeaderProps {
  currentRoute: AppRoute;
  activeAnchor?: string | null;
  user: UserProfile;
  notifications: NotificationItem[];
  onNavigate: (
    route: AppRoute,
    options?: { projectId?: string; commentId?: string; scrollToSection?: string }
  ) => void;
  onMarkAllNotificationsRead: () => void;
  onMarkNotificationRead: (id: string) => void;
  onLogout: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  currentRoute,
  activeAnchor,
  user,
  notifications,
  onNavigate,
  onMarkAllNotificationsRead,
  onMarkNotificationRead,
  onLogout,
}) => {
  const [bellOpen, setBellOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [flyoutTab, setFlyoutTab] = useState<'All' | NotificationCategory>('All');

  const bellRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) {
        setBellOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Authenticated student navigation — Explore is intentionally removed
  const topNavItems: { label: string; route: AppRoute; matchRoutes: AppRoute[] }[] = [
    { label: 'Home', route: 'dashboard', matchRoutes: ['dashboard'] },
    { label: 'Projects', route: 'projects', matchRoutes: ['projects', 'project-details'] },
    { label: 'Upload Project', route: 'upload', matchRoutes: ['upload', 'guidance-request'] },
    { label: 'Your Projects', route: 'my-projects', matchRoutes: ['my-projects'] },
    { label: 'Contact', route: 'contact', matchRoutes: ['contact'] },
  ];

  const filteredFlyout = notifications.filter((n) =>
    flyoutTab === 'All' ? true : n.category === flyoutTab
  );

  const getCategoryIcon = (cat: NotificationCategory) => {
    switch (cat) {
      case 'Verification':
        return <ShieldCheck className="w-4 h-4 text-emerald-600" />;
      case 'Guidance':
        return <MessageSquareMore className="w-4 h-4 text-[#0055F5]" />;
      case 'Discussion':
        return <MessageSquare className="w-4 h-4 text-[#0055F5]" />;
      case 'Social':
        return <UserPlus className="w-4 h-4 text-violet-600" />;
      default:
        return <Bell className="w-4 h-4 text-amber-600" />;
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_rgba(11,16,38,0.03)]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[70px] flex items-center justify-between gap-4">
        <BuildXLogo onClick={() => onNavigate('dashboard')} />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 h-full" aria-label="Student Navigation">
          {topNavItems.map((item) => {
            const active =
              item.matchRoutes.includes(currentRoute) ||
              (item.route === 'contact' &&
                currentRoute === 'landing' &&
                activeAnchor === 'contact');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`relative h-full inline-flex items-center px-1 text-[14.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active ? 'text-[#0055F5]' : 'text-slate-600 hover:text-[#0B1026]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full bg-[#0055F5]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          {/* Notification Bell + Flyout */}
          <div className="relative" ref={bellRef}>
            <button
              type="button"
              onClick={() => {
                setBellOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              className={`relative p-2.5 rounded-xl border transition-all cursor-pointer ${
                bellOpen || currentRoute === 'notifications'
                  ? 'bg-[#EBF3FF] border-[#DCE1FF] text-[#0055F5]'
                  : 'bg-slate-50 border-slate-200/80 text-slate-600 hover:bg-slate-100'
              }`}
              aria-label="Notifications"
            >
              <Bell className="w-[18px] h-[18px]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#0055F5] text-white text-[10px] font-bold flex items-center justify-center tabular-nums ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {bellOpen && (
              <div className="absolute right-0 mt-2.5 w-[340px] sm:w-[390px] bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-900/10 overflow-hidden z-50">
                <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#0B1026]">
                      Notifications
                    </h3>
                    <p className="text-xs text-slate-500">
                      {unreadCount} unread campus alerts
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onMarkAllNotificationsRead}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0055F5] hover:text-[#0043B3] cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Mark all read
                  </button>
                </div>

                {/* Quick Filter Tabs */}
                <div className="px-3 py-2 bg-slate-50/70 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                  {(['All', 'Verification', 'Guidance', 'Discussion', 'Social'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFlyoutTab(tab)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        flyoutTab === tab
                          ? 'bg-[#0055F5] text-white'
                          : 'text-slate-600 hover:bg-slate-200/70'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="max-h-[340px] overflow-y-auto divide-y divide-slate-100">
                  {filteredFlyout.slice(0, 5).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onMarkNotificationRead(item.id);
                        setBellOpen(false);
                        if (item.targetRoute) {
                          onNavigate(item.targetRoute, {
                            projectId: item.targetProjectId,
                            commentId: item.targetCommentId,
                          });
                        }
                      }}
                      className={`w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-slate-50 transition-colors cursor-pointer ${
                        item.unread ? 'bg-[#F5F9FF]' : 'bg-white'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                        {getCategoryIcon(item.category)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-semibold text-[#0B1026] leading-snug">
                            {item.title}
                          </p>
                          {item.unread && (
                            <span className="w-2 h-2 rounded-full bg-[#0055F5] shrink-0 mt-1" />
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                          {item.description}
                        </p>
                        <span className="inline-block text-[11px] font-medium text-slate-400 mt-1">
                          {item.timeAgo}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="p-2.5 bg-slate-50 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setBellOpen(false);
                      onNavigate('notifications');
                    }}
                    className="w-full py-2 rounded-xl text-xs font-bold text-[#0055F5] hover:bg-[#EBF3FF] transition-colors cursor-pointer"
                  >
                    Open Full Notifications Hub
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setBellOpen(false);
              }}
              className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-xl border border-slate-200/90 bg-white hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <SafeImage
                src={user.avatarUrl}
                alt={user.name}
                className="w-8 h-8 rounded-lg object-cover shrink-0"
              />
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-[#0B1026] leading-tight whitespace-nowrap">
                  {user.name}
                </p>
                <p className="text-[11px] font-medium text-slate-500 leading-tight whitespace-nowrap">
                  {user.department} · Verified
                </p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2.5 w-64 bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-900/10 py-2 z-50">
                <div className="px-4 py-2.5 border-b border-slate-100">
                  <p className="text-sm font-bold text-[#0B1026]">{user.name}</p>
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                </div>

                <div className="py-1.5">
                  {[
                    { label: 'My Profile & Portfolio', route: 'profile' as AppRoute, icon: User },
                    { label: 'My Guidance Requests', route: 'guidance-requests' as AppRoute, icon: MessageSquareMore },
                    { label: `Following (${user.followingCount})`, route: 'following' as AppRoute, icon: Users },
                    { label: `Followers (${user.followersCount})`, route: 'followers' as AppRoute, icon: UserPlus },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.route}
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          onNavigate(item.route);
                        }}
                        className="w-full px-4 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-[#F0F6FF] hover:text-[#0055F5] flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="py-1.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onNavigate('edit-profile');
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-[#F0F6FF] hover:text-[#0055F5] flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <Settings className="w-4 h-4 shrink-0" />
                    <span>Edit Profile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onNavigate('change-password');
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-[#F0F6FF] hover:text-[#0055F5] flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <KeyRound className="w-4 h-4 shrink-0" />
                    <span>Change Password</span>
                  </button>
                </div>

                <div className="pt-1.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onLogout();
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 shrink-0" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1 shadow-lg">
          {topNavItems.map((item) => {
            const active =
              item.matchRoutes.includes(currentRoute) ||
              (item.route === 'contact' &&
                currentRoute === 'landing' &&
                activeAnchor === 'contact');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate(item.route);
                }}
                className={`block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                  active
                    ? 'bg-[#EBF3FF] text-[#0055F5]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
