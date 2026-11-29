import React from 'react';
import {
  FolderGit2,
  KeyRound,
  LogOut,
  MessageSquareMore,
  Settings,
  User,
  UserPlus,
  Users,
} from 'lucide-react';
import { AppRoute, UserProfile } from '../types';
import { SafeImage } from './SafeImage';

interface StudentSpaceLayoutProps {
  currentRoute: AppRoute;
  user: UserProfile;
  onNavigate: (route: AppRoute) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export const StudentSpaceLayout: React.FC<StudentSpaceLayoutProps> = ({
  currentRoute,
  user,
  onNavigate,
  onLogout,
  children,
}) => {
  const spaceNav: { label: string; route: AppRoute; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: 'Profile', route: 'profile', icon: User },
    { label: 'My Projects', route: 'my-projects', icon: FolderGit2 },
    { label: 'Guidance Requests', route: 'guidance-requests', icon: MessageSquareMore },
    { label: 'Following', route: 'following', icon: Users },
    { label: 'Followers', route: 'followers', icon: UserPlus },
  ];

  const accountNav: { label: string; route: AppRoute; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: 'Edit Profile', route: 'edit-profile', icon: Settings },
    { label: 'Change Password', route: 'change-password', icon: KeyRound },
  ];

  const allMobileNav = [...spaceNav, ...accountNav];

  return (
    <div className="min-h-[calc(100vh-70px)] bg-[#F3F7FC]">
      {/* Mobile / Tablet Horizontal Strip */}
      <div className="lg:hidden bg-white border-b border-slate-200/80 px-4 py-2.5 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-2">
          {allMobileNav.map((item) => {
            const Icon = item.icon;
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0055F5] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-[94px] bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgba(11,16,38,0.03)] overflow-hidden">
            {/* Student Summary */}
            <div className="p-5 border-b border-slate-100 flex items-center gap-3">
              <SafeImage
                src={user.avatarUrl}
                alt={user.name}
                className="w-11 h-11 rounded-xl object-cover shrink-0 ring-2 ring-[#EBF3FF]"
              />
              <div className="min-w-0">
                <p className="font-display font-bold text-sm text-[#0B1026] truncate">
                  {user.name}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {user.department} · {user.rollNo}
                </p>
              </div>
            </div>

            <div className="p-3 space-y-5">
              {/* Student Space Section */}
              <div>
                <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Student Space
                </p>
                <div className="space-y-1">
                  {spaceNav.map((item) => {
                    const Icon = item.icon;
                    const active = currentRoute === item.route;
                    return (
                      <button
                        key={item.route}
                        type="button"
                        onClick={() => onNavigate(item.route)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#EBF3FF] text-[#0055F5]'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B1026]'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#0055F5]' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Account Section */}
              <div className="pt-2 border-t border-slate-100">
                <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Account
                </p>
                <div className="space-y-1">
                  {accountNav.map((item) => {
                    const Icon = item.icon;
                    const active = currentRoute === item.route;
                    return (
                      <button
                        key={item.route}
                        type="button"
                        onClick={() => onNavigate(item.route)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#EBF3FF] text-[#0055F5]'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B1026]'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#0055F5]' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 shrink-0" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
};
