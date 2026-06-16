import { useState, useEffect } from 'react';
import { LIVE_FUNDING_FEED } from '../data';
import { LiveFundingFeedItem } from '../types';
import { Zap, Activity, Filter, DollarSign } from 'lucide-react';

export default function LiveFundingFeed() {
  const [feedItems, setFeedItems] = useState<LiveFundingFeedItem[]>(LIVE_FUNDING_FEED);
  const [filter, setFilter] = useState<string>("all");

  // Simulated live event updater
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate a new high-profile funding announcement ticking in!
      const companies = ["Decagon", "Cognition Labs", "Heyscience", "Glean", "Scale AI", "Physical Intelligence"];
      const categories = ["AI Agents", "AI Coding", "AI Education", "AI Search", "Generative AI", "AI Robotics"];
      const leads = ["Accel", "Founders Fund", "Sequoia Capital", "a16z", "General Catalyst", "Lightspeed"];
      const stages = ["Seed", "Series A", "Series B", "Series C", "Series D"];
      
      const randCompany = companies[Math.floor(Math.random() * companies.length)];
      const randCat = categories[Math.floor(Math.random() * categories.length)];
      const randLead = leads[Math.floor(Math.random() * leads.length)];
      const randStage = stages[Math.floor(Math.random() * stages.length)];
      const randAmt = Math.round(15 + Math.random() * 450); // Millions

      const newEvent: LiveFundingFeedItem = {
        id: "feed-new-" + Date.now(),
        company: randCompany,
        category: randCat,
        amount: randAmt,
        stage: randStage,
        date: "Jun 2026",
        leadInvestor: randLead,
        timestamp: "Just Now"
      };

      setFeedItems((prev) => {
        // Update first few items' relative timestamps
        const updatedPrev = prev.map((item, idx) => {
          if (idx === 0) return { ...item, timestamp: "2 mins ago" };
          if (idx === 1) return { ...item, timestamp: "1 hour ago" };
          return item;
        });
        return [newEvent, ...updatedPrev.slice(0, 9)];
      });
    }, 15000); // Add new funding events periodically to feel highly real-time!

    return () => clearInterval(interval);
  }, []);

  const filteredItems = filter === "all" 
    ? feedItems 
    : feedItems.filter(item => item.stage.toLowerCase().includes(filter.toLowerCase()) || item.category.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div id="live-funding-feed" className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff3b4e] animate-ping" />
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest flex items-center gap-1">
              Live Capital Stream
            </h3>
          </div>
          <p className="text-xs text-gray-400">Continuous feed of global AI investment activity. Updates live.</p>
        </div>

        {/* Categories toggler filtering */}
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-gray-400" />
          <select 
            id="live-feed-stage-filter"
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="text-xs bg-gray-50 p-1.5 focus:outline-none focus:border-[#ff3b4e] rounded-lg text-gray-600 font-semibold shadow-2xs"
          >
            <option value="all">All Stages & Techs</option>
            <option value="Seed">Seed Stage</option>
            <option value="Series B">Series B</option>
            <option value="Series E">Series E / Growth</option>
            <option value="Coding">AI Coding</option>
            <option value="Generative">Generative AI</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
        {filteredItems.map((item) => (
          <div 
            id={`feed-item-${item.id}`}
            key={item.id} 
            className="p-4 bg-gray-50/55 hover:bg-gray-50 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 transition-colors duration-200 shadow-2xs"
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-rose-50 rounded-xl text-[#ff3b4e] shrink-0 shadow-2xs">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-gray-900">{item.company}</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 bg-white text-[#ff3b4e] rounded-full shadow-3xs">
                    {item.stage}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1">
                  Lead investor: <strong className="text-gray-700 font-semibold">{item.leadInvestor}</strong> • {item.category}
                </p>
              </div>
            </div>

            <div className="text-right flex sm:flex-col justify-between items-center sm:items-end w-full sm:w-auto mt-2 sm:mt-0 pt-2 sm:pt-0">
              <span className="text-xs font-mono font-bold text-gray-900 flex items-center gap-0.5 bg-white/70 px-2 py-1 rounded-lg shadow-3xs">
                ${item.amount >= 1000 ? `${(item.amount / 1000).toFixed(1)}B` : `${item.amount}M`}
              </span>
              <span className="text-[10px] text-gray-400 font-medium">{item.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
