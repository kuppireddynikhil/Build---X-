import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileText,
  MessageSquareMore,
  Plus,
  Send,
  X,
} from 'lucide-react';
import { DESIGN_IMAGES } from '../assets/designImages';
import { SafeImage } from '../components/SafeImage';
import { AppRoute, GuidanceRequest, GuidanceStatus } from '../types';

interface GuidanceRequestsPageProps {
  requests: GuidanceRequest[];
  onNavigate: (route: AppRoute) => void;
  onResolveRequest: (id: string, note?: string) => void;
}

export const GuidanceRequestsPage: React.FC<GuidanceRequestsPageProps> = ({
  requests,
  onNavigate,
  onResolveRequest,
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | GuidanceStatus>('All');
  const [activeTicket, setActiveTicket] = useState<GuidanceRequest | null>(null);
  const [followUpNote, setFollowUpNote] = useState('');

  const filtered = useMemo(
    () =>
      requests.filter((r) =>
        statusFilter === 'All' ? true : r.status === statusFilter
      ),
    [requests, statusFilter]
  );

  const getBadgeStyle = (status: GuidanceStatus) => {
    switch (status) {
      case 'Replied':
        return 'bg-blue-50 text-[#0055F5] border-blue-200';
      case 'Resolved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'In Progress':
        return 'bg-violet-50 text-violet-700 border-violet-200';
      default:
        return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-[#0B162C] text-white p-6 sm:p-8 shadow-md">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <SafeImage
            src={DESIGN_IMAGES.guidanceBanner}
            alt="Guidance Requests Banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
              My Guidance Requests
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 mt-1">
              Track administrator feedback, architecture reviews, and lab troubleshooting tickets.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('guidance-request')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold shadow-lg cursor-pointer self-start sm:self-center"
          >
            <Plus className="w-4 h-4" />
            <span>New Guidance Request</span>
          </button>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-3.5 flex items-center gap-2 overflow-x-auto scrollbar-none">
        {(['All', 'Pending Review', 'Replied', 'In Progress', 'Resolved'] as const).map(
          (st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#0055F5] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          )
        )}
      </div>

      {/* Ticket List */}
      <div className="space-y-3.5">
        {filtered.map((req) => (
          <div
            key={req.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:border-[#0055F5]/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold text-[#0055F5] tabular-nums">
                  {req.ticketCode}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">
                  {req.department} · {req.category}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${getBadgeStyle(
                    req.status
                  )}`}
                >
                  {req.status}
                </span>
              </div>

              <h3 className="font-display font-bold text-base text-[#0B1026]">
                {req.projectTitle}
              </h3>

              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {req.issueDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-1">
                <span>Submitted {req.submittedAt}</span>
                {req.adminReviewer && <span>· Reviewer: {req.adminReviewer}</span>}
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveTicket(req);
                  setFollowUpNote('');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EBF3FF] hover:bg-[#DCE8FF] text-[#0055F5] text-xs font-bold cursor-pointer"
              >
                <MessageSquareMore className="w-4 h-4" />
                <span>View Details</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Ticket Detail Modal */}
      {activeTicket && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-[#0055F5]">
                    {activeTicket.ticketCode}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${getBadgeStyle(
                      activeTicket.status
                    )}`}
                  >
                    {activeTicket.status}
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-xl text-[#0B1026] mt-1">
                  {activeTicket.projectTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTicket(null)}
                className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#F8FBFF] border border-slate-200/70 p-4 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Issue Description
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeTicket.issueDescription}
              </p>
              {activeTicket.attachmentName && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0055F5] mt-2">
                  <FileText className="w-3.5 h-3.5" />
                  <span>{activeTicket.attachmentName}</span>
                </div>
              )}
            </div>

            {activeTicket.adminReply ? (
              <div className="rounded-2xl bg-[#EBF3FF] border border-[#DCE1FF] p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#0055F5]">
                  <span>{activeTicket.adminReviewer ?? 'Build-X Admin Reply'}</span>
                  <span className="text-[11px] text-slate-500">
                    {activeTicket.adminReplyAt}
                  </span>
                </div>
                <p className="text-sm text-[#0B1026] leading-relaxed">
                  {activeTicket.adminReply}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-center gap-3 text-xs text-amber-800">
                <Clock className="w-4 h-4 shrink-0" />
                <span>
                  Assigned to Build-X {activeTicket.department} Admin Review Team. Average response time is under 24 hours.
                </span>
              </div>
            )}

            {activeTicket.status !== 'Resolved' && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <label className="block text-xs font-bold text-slate-700">
                  Add Follow-Up Note or Mark Resolved
                </label>
                <textarea
                  rows={2}
                  value={followUpNote}
                  onChange={(e) => setFollowUpNote(e.target.value)}
                  placeholder="Share test results or add an update for the Build-X admin team..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
                <div className="flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onResolveRequest(activeTicket.id, followUpNote);
                      setActiveTicket(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Mark Ticket Resolved</span>
                  </button>
                  {followUpNote.trim() && (
                    <button
                      type="button"
                      onClick={() => {
                        onResolveRequest(activeTicket.id, followUpNote);
                        setActiveTicket(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Note</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
