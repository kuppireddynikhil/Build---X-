import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Headphones,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { DESIGN_IMAGES } from '../assets/designImages';
import { SafeImage } from '../components/SafeImage';
import { CAMPUS_FAQS } from '../data/mockData';

interface ContactSupportPageProps {
  onToast: (title: string, description?: string) => void;
}

export const ContactSupportPage: React.FC<ContactSupportPageProps> = ({
  onToast,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [role, setRole] = useState('Student');
  const [message, setMessage] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      onToast('Missing Fields', 'Please enter your name, campus email, and message.');
      return;
    }
    const code = `#BX-${Math.floor(4200 + Math.random() * 750)}`;
    setSubmittedTicket(code);
    onToast('Support Ticket Created', `Ticket ${code} routed to Campus Innovation Support.`);
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#F3F7FC] pb-16">
      {/* Hero */}
      <section className="bg-gradient-to-r from-[#0B162C] via-[#003194] to-[#0055F5] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto space-y-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-blue-100">
              <Headphones className="w-3.5 h-3.5" />
              Campus Support &amp; Project Guidance Desk
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl">
              Get in Touch with Build-X Administrators
            </h1>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Questions about Admin Verification, lab equipment access, hackathon submissions, or project guidance requests? Reach our campus team directly.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              { label: 'Avg. Response Time', val: '< 24 Hours' },
              { label: 'Admin Reviewers', val: '12 Active' },
              { label: 'Innovation Center', val: 'Room 3112' },
              { label: 'Support Coverage', val: 'Mon – Sat' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-4"
              >
                <p className="text-xs text-blue-100">{stat.label}</p>
                <p className="font-display font-extrabold text-xl mt-0.5 tabular-nums">
                  {stat.val}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Left Support Info & FAQs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#EBF3FF] text-[#0055F5] flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-base text-[#0B1026]">
                    Sri Venkateswara College of Engineering, Tirupati
                  </h2>
                  <p className="text-xs text-slate-500">
                    Research &amp; Student Prototyping Wing
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0055F5] shrink-0 mt-0.5" />
                  <span>3rd Block, 1st Floor, Room No - 3112, Sri Venkateswara College of Engineering, Tirupati</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#0055F5] shrink-0" />
                  <span>buildx-support@svce.edu.in</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#0055F5] shrink-0" />
                  <span>+91 9391353310</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#0055F5] shrink-0" />
                  <span>Project Guidance Hours: Mon – Sat, 9:30 AM – 4:30 PM</span>
                </div>
              </div>
            </div>

            {/* FAQs */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <h2 className="font-display font-bold text-lg text-[#0B1026]">
                Frequently Asked Questions
              </h2>
              <div className="space-y-2.5">
                {CAMPUS_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-slate-200/80 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-4 py-3 text-left flex items-center justify-between gap-2 bg-[#F8FBFF] hover:bg-[#F0F6FF] cursor-pointer"
                      >
                        <span className="text-xs font-bold text-[#0B1026]">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 py-3 text-xs text-slate-600 leading-relaxed bg-white border-t border-slate-100">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Message Form & Map */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-display font-extrabold text-xl text-[#0B1026]">
                    Send us a Message
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Creates a tracked campus support ticket with instant confirmation.
                  </p>
                </div>
                <MessageSquare className="w-6 h-6 text-[#0055F5]" />
              </div>

              {submittedTicket && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-emerald-900">
                        Ticket {submittedTicket} Received!
                      </p>
                      <p className="text-xs text-emerald-700">
                        A campus coordinator will reply to your email within 24 hours.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. K. Nikhil"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Campus Email
                    </label>
                    <input
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="name@campus.edu.in"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                  >
                    <option value="Student">Student</option>
                    <option value="Public Visitor">Public Visitor</option>
                    <option value="Administrator">Administrator</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your question, project ID, or lab request details..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold shadow-md shadow-blue-500/20 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Support Message</span>
                </button>
              </form>
            </div>

            {/* Campus Map Banner */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-4 shadow-xs">
              <div className="relative rounded-2xl overflow-hidden h-52 bg-[#EBF3FF]">
                <SafeImage
                  src={DESIGN_IMAGES.contactMapBackdrop}
                  alt="Campus Innovation Hub Map"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-slate-200/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-[#0055F5] shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-[#0B1026]">
                        Sri Venkateswara College of Engineering, Tirupati · 3rd Block, 1st Floor, Room No - 3112
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Project guidance desk open Mon – Sat, 9:30 AM – 4:30 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
