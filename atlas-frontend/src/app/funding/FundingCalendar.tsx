import React, { useState } from 'react';
import { Calendar, Clock, Plus, Users, PlusCircle, CheckCircle, HelpCircle } from 'lucide-react';

interface EventItem {
  id: string;
  title: string;
  type: 'syndicate' | 'sovereign_check' | 'board' | 'demo_day';
  company: string;
  date: string;
  time: string;
  participants: string[];
  description: string;
}

const VC_EVENTS: EventItem[] = [
  {
    id: "evt-1",
    title: "Sovereign Partnership Alignment",
    type: "sovereign_check",
    company: "OpenAI",
    date: "Jun 18, 2026",
    time: "10:00 AM PST",
    participants: ["Sam Altman", "Microsoft Representative", "Thrive Capital Lead"],
    description: "Align on Series G hardware allocations and compute pool structures."
  },
  {
    id: "evt-2",
    title: "AWS Trainium Allocation Review",
    type: "board",
    company: "Anthropic",
    date: "Jun 22, 2026",
    time: "02:00 PM PST",
    participants: ["Dario Amodei", "Daniela Amodei", "Amazon AWS Director"],
    description: "Review physical performance multipliers on training cycles for Claude 4.5."
  },
  {
    id: "evt-3",
    title: "Series D Capital Traversal Check",
    type: "syndicate",
    company: "Perplexity",
    date: "Jun 25, 2026",
    time: "11:30 AM PST",
    participants: ["Aravind Srinivas", "NEA Managing Partner", "Bessemer Lead VCs"],
    description: "Coordinate institutional syndication blocks and secondary pricing."
  },
  {
    id: "evt-4",
    title: "AI Code Synthesis Demo Pitch",
    type: "demo_day",
    company: "Cursor (Anysphere)",
    date: "Jun 30, 2026",
    time: "09:00 AM PST",
    participants: ["Michael Truell", "a16z Partners", "OpenAI Startup Fund managers"],
    description: "Technical prototype showcase of multi-agent offline code compilers."
  }
];

export default function FundingCalendar() {
  const [activeType, setActiveType] = useState<string>("All");
  const [scheduledList, setScheduledList] = useState<EventItem[]>(VC_EVENTS);
  const [newTitle, setNewTitle] = useState("");
  const [newCompany, setNewCompany] = useState("OpenAI");
  const [newDate, setNewDate] = useState("Jun 24, 2026");

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const newEv: EventItem = {
      id: "evt-" + Date.now(),
      title: newTitle,
      type: "board",
      company: newCompany,
      date: newDate,
      time: "11:00 AM PST",
      participants: ["Platform User", "Lead VC Architect"],
      description: "Custom alignment meeting logged securely inside local registers."
    };

    setScheduledList(prev => [newEv, ...prev]);
    setNewTitle("");
    alert(`Success: Alignment meeting for "${newCompany}" has been securely written to your local Venture Events database!`);
  };

  return (
    <div id="funding-calendar-dashboard" className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm text-left relative overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-5 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-rose-50 text-[#ff3b4e] text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border border-rose-100/20 mb-2">
            <Calendar className="w-3.5 h-3.5 animate-[pulse_3s_infinite]" /> Operational Timelines
          </span>
          <h2 className="text-xl md:text-2xl font-display font-medium text-gray-950">Venture Meetings & Events Tracker</h2>
          <p className="text-xs text-gray-400 mt-0.5 font-medium">Coordinate private syndicate board meetings, sovereign checks briefings, and strategic alignments.</p>
        </div>

        {/* Filter Tab List */}
        <div className="flex flex-wrap gap-1.5 bg-gray-50 p-1 rounded-xl border border-gray-150">
          {["All", "sovereign_check", "syndicate", "board", "demo_day"].map((item) => (
            <button
              id={`cal-filter-${item}`}
              key={item}
              onClick={() => setActiveType(item)}
              className={`px-3 py-1.5 rounded-lg text-[10px] uppercase font-mono font-black tracking-wide transition-all ${
                activeType === item
                  ? 'bg-white text-gray-950 shadow-sm border border-gray-200'
                  : 'text-gray-400 hover:text-gray-950'
              }`}
            >
              {item === "All" ? "Show All" : item.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Schedule Event cards list (7 columns) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center border-b border-gray-50 pb-2 mb-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Meetings Pipeline</h4>
            <span className="text-[11px] text-[#ff3b4e] font-semibold">Updated Just Now</span>
          </div>

          <div className="space-y-3">
            {scheduledList
              .filter(e => activeType === "All" || e.type === activeType)
              .map((item) => {
                const badgeColor = item.type === "sovereign_check" 
                  ? "bg-rose-50 text-[#ff3b4e] border-rose-100"
                  : item.type === "board"
                  ? "bg-amber-50 text-amber-600 border-amber-100"
                  : "bg-blue-50 text-blue-600 border-blue-100";

                return (
                  <div key={item.id} className="p-4 bg-gray-50/50 hover:bg-white hover:shadow-md border border-gray-150 hover:border-[#ff3b4e]/20 transition-all rounded-2xl flex flex-col md:flex-row justify-between gap-4">
                    {/* Event Core */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-extrabold uppercase border ${badgeColor}`}>
                          {item.type.replace('_', ' ')}
                        </span>
                        <span className="text-xs font-bold text-[#ff3b4e] font-sans">{item.company}</span>
                      </div>
                      
                      <h4 className="text-sm font-bold text-gray-950 leading-tight block">{item.title}</h4>
                      <p className="text-xs text-gray-500 leading-normal max-w-md">{item.description}</p>
                    </div>

                    {/* Date Details side */}
                    <div className="md:text-right shrink-0 flex flex-col justify-between items-start md:items-end text-xs space-y-2">
                      <div>
                        <span className="text-gray-900 font-bold block">{item.date}</span>
                        <span className="text-[10px] text-gray-400 font-mono flex items-center gap-1 mt-0.5 justify-start md:justify-end">
                          <Clock className="w-3.5 h-3.5" /> {item.time}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1 text-[9px] justify-start md:justify-end">
                        {item.participants.map(par => (
                          <span key={par} className="bg-white border border-gray-150 px-1.5 py-0.5 rounded text-gray-500">
                            👤 {par}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Right Side: Log alignment meeting form (5 columns) */}
        <div className="lg:col-span-5 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <form onSubmit={handleAddEvent} className="space-y-4">
            <div className="border-b border-gray-50 pb-3">
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block font-mono">Operations scheduler</span>
              <h3 className="text-sm font-bold text-gray-950 mt-1 flex items-center gap-1.5 leading-tight">
                <PlusCircle className="w-4 h-4 text-[#ff3b4e]" />
                <span>Log Private Meeting</span>
              </h3>
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Brief Description Title</label>
              <input 
                type="text"
                required
                placeholder="e.g. Series C Capital Allocation Board"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-gray-50 border border-gray-150 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#ff3b4e] focus:bg-white text-gray-800 font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1 font-mono">Target Entity</label>
                <select
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-150 p-2 rounded-xl text-xs text-slate-700 font-semibold focus:outline-none"
                >
                  <option value="OpenAI">OpenAI</option>
                  <option value="Anthropic">Anthropic</option>
                  <option value="Perplexity">Perplexity</option>
                  <option value="Cursor (Anysphere)">Cursor</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Target Date</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Jun 24, 2026"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-150 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#ff3b4e]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#ff3b4e] hover:bg-[#e02d3e] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-colors text-center"
            >
              Securely Log Meeting Check
            </button>
          </form>

          <p className="text-[10px] text-gray-400 italic mt-4 pr-1">
            Logged meetings are stored inside secure local registers and synchronized instantly with private work logs.
          </p>
        </div>

      </div>
    </div>
  );
}
