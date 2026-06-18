'use client';

import React, { useMemo, useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import {
  ArrowDownAZ,
  ArrowUpAZ,
  ArrowUpRight,
  CalendarDays,
  CheckCircle,
  ChevronDown,
  CircleDollarSign,
  Download,
  MapPin,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { LIVE_FUNDING_FEED, STARTUPS } from './data';

interface FundingRound {
  id: string;
  company: string;
  category: string;
  stage: string;
  amount: number;
  date: string;
  leadInvestor: string;
  headquarters?: string;
  logo?: string;
  isMockUserInjected?: boolean;
}

const VENTURE_FUNDS = [
  { name: 'Sequoia Capital', fund: 'Sequoia Core Fund', deployed: 18.5, deals: 320, active: 42, focus: 'AI Infrastructure', tone: 'bg-[#fff1e8]' },
  { name: 'a16z', fund: 'Andreessen Horowitz AI Fund', deployed: 24.2, deals: 450, active: 58, focus: 'Developer Tools', tone: 'bg-[#eef7ff]' },
  { name: 'Lightspeed', fund: 'Lightspeed Venture Partners', deployed: 14.1, deals: 280, active: 31, focus: 'Enterprise AI', tone: 'bg-[#f5f0ff]' },
  { name: 'Y Combinator', fund: 'YC W26', deployed: 8.9, deals: 4000, active: 215, focus: 'Seed AI Apps', tone: 'bg-[#effaf3]' },
  { name: 'Accel', fund: 'Accel Growth Fund VI', deployed: 12.8, deals: 290, active: 28, focus: 'Cloud Security', tone: 'bg-[#fff8df]' },
  { name: 'Founders Fund', fund: 'Founders Fund VIII', deployed: 11.2, deals: 180, active: 22, focus: 'Frontier AI', tone: 'bg-[#f3f4f6]' },
] as const;

const DISCOVERY_TABS = ['ALL', 'Generative AI', 'AI Search', 'AI Coding', 'Voice AI', 'AI Robotics'] as const;

const formatAmount = (amount: number) => (
  amount >= 1000 ? `$${(amount / 1000).toFixed(amount >= 10000 ? 1 : 2)}B` : `$${amount.toFixed(amount >= 100 ? 0 : 1)}M`
);

const roundBackdrop = (index: number) => {
  const tones = [
    'bg-[#ffede8]',
    'bg-[#f6f2e9]',
    'bg-[#edf7f2]',
    'bg-[#eef5ff]',
    'bg-[#fff6dc]',
    'bg-[#f5efff]',
  ];
  return tones[index % tones.length];
};

export default function FundingPage() {
  const initialRounds: FundingRound[] = useMemo(() => {
    const rounds: FundingRound[] = [];

    STARTUPS.forEach((startup) => {
      startup.fundingHistory?.forEach((history, index) => {
        rounds.push({
          id: `startup-${startup.id}-${index}`,
          company: startup.name,
          category: startup.category || 'Generative AI',
          stage: history.stage,
          amount: history.amount,
          date: history.date,
          leadInvestor: Array.isArray(history.leadInvestors) ? history.leadInvestors[0] : 'VC Syndicate',
          headquarters: startup.headquarters,
          logo: startup.logo,
        });
      });
    });

    LIVE_FUNDING_FEED.forEach((feed) => {
      if (!rounds.some((round) => round.company.toLowerCase() === feed.company.toLowerCase() && round.amount === feed.amount)) {
        rounds.push({
          id: feed.id,
          company: feed.company,
          category: feed.category,
          stage: feed.stage,
          amount: feed.amount,
          date: feed.date,
          leadInvestor: feed.leadInvestor,
        });
      }
    });

    return rounds.sort((a, b) => b.amount - a.amount);
  }, []);

  const [roundsList, setRoundsList] = useState<FundingRound[]>(initialRounds);
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [minAmount, setMinAmount] = useState(0);
  const [sortBy, setSortBy] = useState<'amount' | 'company' | 'date'>('amount');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isLogFormOpen, setIsLogFormOpen] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [newCompany, setNewCompany] = useState('');
  const [newCategory, setNewCategory] = useState('Generative AI');
  const [newStage, setNewStage] = useState('Series A');
  const [newAmount, setNewAmount] = useState('');
  const [newLeadInvestor, setNewLeadInvestor] = useState('');
  const [selectedFundIndex, setSelectedFundIndex] = useState(0);
  const [targetValuation, setTargetValuation] = useState(500);
  const [roundDilution, setRoundDilution] = useState(15);
  const [syndicateShare, setSyndicateShare] = useState(40);

  const stages = useMemo(() => ['ALL', ...Array.from(new Set(roundsList.map((round) => round.stage)))], [roundsList]);
  const categories = useMemo(() => ['ALL', ...Array.from(new Set(roundsList.map((round) => round.category)))], [roundsList]);

  const filteredRounds = useMemo(() => {
    return roundsList
      .filter((round) => {
        const query = searchTerm.toLowerCase();
        const matchesSearch = [round.company, round.category, round.leadInvestor, round.stage]
          .some((value) => value.toLowerCase().includes(query));
        const matchesStage = stageFilter === 'ALL' || round.stage === stageFilter;
        const matchesCategory = categoryFilter === 'ALL' || round.category === categoryFilter;
        return matchesSearch && matchesStage && matchesCategory && round.amount >= minAmount;
      })
      .sort((a, b) => {
        const modifier = sortOrder === 'desc' ? -1 : 1;
        if (sortBy === 'amount') return (a.amount - b.amount) * modifier;
        if (sortBy === 'company') return a.company.localeCompare(b.company) * modifier;
        return a.date.localeCompare(b.date) * modifier;
      });
  }, [roundsList, searchTerm, stageFilter, categoryFilter, minAmount, sortBy, sortOrder]);

  const metrics = useMemo(() => {
    const totalRaised = filteredRounds.reduce((total, round) => total + round.amount, 0);
    const largestRound = filteredRounds[0];

    return {
      totalRaised,
      count: filteredRounds.length,
      largestRound,
      averageRound: filteredRounds.length ? totalRaised / filteredRounds.length : 0,
      userAddedCount: roundsList.filter((round) => round.isMockUserInjected).length,
    };
  }, [filteredRounds, roundsList]);

  const selectedFund = VENTURE_FUNDS[selectedFundIndex];
  const estimatedRoundSize = (targetValuation * roundDilution) / 100;
  const estimatedCheckSize = (estimatedRoundSize * syndicateShare) / 100;

  const handleLogTransaction = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newCompany.trim() || !newAmount || parseFloat(newAmount) <= 0) {
      alert('Please provide a valid company name and positive funding amount.');
      return;
    }

    const payload: FundingRound = {
      id: `user-round-${Date.now()}`,
      company: newCompany,
      category: newCategory,
      stage: newStage,
      amount: parseFloat(newAmount),
      date: 'Jun 2026',
      leadInvestor: newLeadInvestor.trim() || 'Private Venture Syndicate',
      logo: '✦',
      isMockUserInjected: true,
    };

    setRoundsList((previous) => [payload, ...previous]);
    setSuccessToast(`${newCompany} was added to the funding collection.`);
    setNewCompany('');
    setNewAmount('');
    setNewLeadInvestor('');
    setIsLogFormOpen(false);
    window.setTimeout(() => setSuccessToast(null), 4200);
  };

  const triggerCSVPresentation = () => {
    alert(`CSV export started for ${filteredRounds.length} funding rounds.`);
  };

  return (
    <div className="min-h-screen bg-white text-[#222222]" style={{ maxWidth: '100vw', overflowX: 'hidden' }}>
      <Sidebar />
      <TopBar />

      <main className="lg:pl-[200px] pt-[52px]" style={{ maxWidth: '100vw', overflowX: 'hidden' }}>
        <div className="mx-auto max-w-[1440px] px-5 py-6 md:px-8 lg:px-10">
          {successToast && (
            <div className="fixed right-5 top-20 z-50 flex max-w-sm items-center gap-3 rounded-full border border-emerald-200 bg-white px-4 py-3 text-sm font-bold text-emerald-700 shadow-xl shadow-black/10">
              <CheckCircle className="h-4 w-4" />
              <span>{successToast}</span>
              <button type="button" onClick={() => setSuccessToast(null)} className="rounded-full p-1 text-emerald-600 hover:bg-emerald-50">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <section className="border-b border-gray-100 pb-7">
            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-bold text-[#ff385c]">GraphOne Funding</p>
                <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-normal text-gray-950 md:text-5xl">
                  Find the venture rounds people are watching right now
                </h1>
                <p className="mt-4 max-w-2xl text-base font-medium leading-7 text-gray-600">
                  Browse AI funding rounds by stage, sector, investor, and check size with a lighter collection-style view.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setIsLogFormOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff385c] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-rose-200 transition hover:bg-[#e83152]"
                >
                  <Plus className="h-4 w-4" />
                  Add round
                </button>
                <button
                  type="button"
                  onClick={triggerCSVPresentation}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-extrabold text-gray-800 transition hover:border-gray-950"
                >
                  <Download className="h-4 w-4" />
                  Export
                </button>
              </div>
            </div>

            <div className="mt-8 rounded-full border border-gray-200 bg-white p-2 shadow-xl shadow-black/5">
              <div className="grid grid-cols-1 divide-y divide-gray-100 md:grid-cols-[1.3fr_0.8fr_0.8fr_auto] md:divide-x md:divide-y-0">
                <label className="flex items-center gap-3 px-5 py-3">
                  <Search className="h-5 w-5 text-gray-500" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-extrabold text-gray-950">Search</span>
                    <input
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                      placeholder="Company, investor, sector"
                      className="w-full bg-transparent text-sm font-semibold text-gray-600 outline-none placeholder:text-gray-400"
                    />
                  </span>
                </label>

                <label className="flex items-center gap-3 px-5 py-3">
                  <Sparkles className="h-5 w-5 text-gray-500" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-extrabold text-gray-950">Sector</span>
                    <select
                      value={categoryFilter}
                      onChange={(event) => setCategoryFilter(event.target.value)}
                      className="w-full appearance-none bg-transparent text-sm font-semibold text-gray-600 outline-none"
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>{category === 'ALL' ? 'Any sector' : category}</option>
                      ))}
                    </select>
                  </span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </label>

                <label className="flex items-center gap-3 px-5 py-3">
                  <CalendarDays className="h-5 w-5 text-gray-500" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-extrabold text-gray-950">Stage</span>
                    <select
                      value={stageFilter}
                      onChange={(event) => setStageFilter(event.target.value)}
                      className="w-full appearance-none bg-transparent text-sm font-semibold text-gray-600 outline-none"
                    >
                      {stages.map((stage) => (
                        <option key={stage} value={stage}>{stage === 'ALL' ? 'Any stage' : stage}</option>
                      ))}
                    </select>
                  </span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </label>

                <button
                  type="button"
                  onClick={() => setSortOrder((current) => current === 'desc' ? 'asc' : 'desc')}
                  className="m-2 inline-flex items-center justify-center gap-2 rounded-full bg-gray-950 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-black"
                >
                  {sortOrder === 'desc' ? <ArrowDownAZ className="h-4 w-4" /> : <ArrowUpAZ className="h-4 w-4" />}
                  Sort
                </button>
              </div>
            </div>
          </section>

          <section className="sticky top-[52px] z-20 -mx-5 border-b border-gray-100 bg-white/95 px-5 py-4 backdrop-blur md:-mx-8 md:px-8 lg:-mx-10 lg:px-10">
            <div className="no-scrollbar flex items-center gap-3 overflow-x-auto">
              {DISCOVERY_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategoryFilter(tab)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-extrabold transition ${
                    categoryFilter === tab
                      ? 'border-gray-950 bg-gray-950 text-white'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-950'
                  }`}
                >
                  {tab === 'ALL' ? 'All funding' : tab}
                </button>
              ))}

              <div className="ml-auto hidden shrink-0 items-center gap-3 lg:flex">
                <label className="flex min-w-72 items-center gap-3 rounded-full border border-gray-200 px-4 py-2 text-xs font-bold text-gray-500">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Minimum {formatAmount(minAmount)}</span>
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    step="50"
                    value={minAmount}
                    onChange={(event) => setMinAmount(parseInt(event.target.value))}
                    className="w-28 accent-[#ff385c]"
                  />
                </label>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as 'amount' | 'company' | 'date')}
                  className="rounded-full border border-gray-200 bg-white px-4 py-2.5 text-xs font-extrabold text-gray-700 outline-none hover:border-gray-950"
                >
                  <option value="amount">Round size</option>
                  <option value="company">Company</option>
                  <option value="date">Date</option>
                </select>
              </div>
            </div>
          </section>

          {isLogFormOpen && (
            <form onSubmit={handleLogTransaction} className="mt-8 rounded-[28px] border border-gray-200 bg-white p-5 shadow-2xl shadow-black/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-gray-950">Add a funding round</h2>
                  <p className="mt-1 text-sm font-medium text-gray-500">It appears immediately in the collection below.</p>
                </div>
                <button type="button" onClick={() => setIsLogFormOpen(false)} className="rounded-full border border-gray-200 p-2 hover:border-gray-950">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-5">
                <input
                  value={newCompany}
                  onChange={(event) => setNewCompany(event.target.value)}
                  required
                  placeholder="Company"
                  className="rounded-2xl border border-gray-200 px-4 py-3 text-sm font-bold outline-none focus:border-[#ff385c]"
                />
                <select value={newCategory} onChange={(event) => setNewCategory(event.target.value)} className="rounded-2xl border border-gray-200 px-4 py-3 text-sm font-bold outline-none">
                  <option>Generative AI</option>
                  <option>AI Search</option>
                  <option>AI Coding</option>
                  <option>Voice AI</option>
                  <option>Enterprise AI</option>
                  <option>AI Robotics</option>
                </select>
                <select value={newStage} onChange={(event) => setNewStage(event.target.value)} className="rounded-2xl border border-gray-200 px-4 py-3 text-sm font-bold outline-none">
                  <option>Seed Stage</option>
                  <option>Series A</option>
                  <option>Series B</option>
                  <option>Series C</option>
                  <option>Series D</option>
                  <option>Venture Round</option>
                  <option>Debt Financing</option>
                </select>
                <input
                  value={newAmount}
                  onChange={(event) => setNewAmount(event.target.value)}
                  required
                  min="0.1"
                  step="0.1"
                  type="number"
                  placeholder="$M"
                  className="rounded-2xl border border-gray-200 px-4 py-3 text-sm font-bold outline-none focus:border-[#ff385c]"
                />
                <input
                  value={newLeadInvestor}
                  onChange={(event) => setNewLeadInvestor(event.target.value)}
                  placeholder="Lead investor"
                  className="rounded-2xl border border-gray-200 px-4 py-3 text-sm font-bold outline-none focus:border-[#ff385c]"
                />
              </div>

              <button type="submit" className="mt-4 rounded-full bg-gray-950 px-6 py-3 text-sm font-extrabold text-white hover:bg-black">
                Save round
              </button>
            </form>
          )}

          <section className="grid grid-cols-1 gap-5 py-8 md:grid-cols-3">
            <div>
              <p className="text-sm font-bold text-gray-500">Filtered capital</p>
              <strong className="mt-1 block text-3xl font-black text-gray-950">{formatAmount(metrics.totalRaised)}</strong>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-500">Average round</p>
              <strong className="mt-1 block text-3xl font-black text-gray-950">{formatAmount(metrics.averageRound)}</strong>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-500">Largest visible round</p>
              <strong className="mt-1 block text-3xl font-black text-gray-950">
                {metrics.largestRound ? metrics.largestRound.company : 'No matches'}
              </strong>
            </div>
          </section>

          <section>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-gray-950">Funding rounds</h2>
                <p className="mt-1 text-sm font-semibold text-gray-500">{metrics.count} rounds available{metrics.userAddedCount ? `, ${metrics.userAddedCount} added this session` : ''}</p>
              </div>
              <button type="button" onClick={() => setMinAmount(0)} className="hidden rounded-full border border-gray-200 px-4 py-2 text-sm font-extrabold text-gray-700 hover:border-gray-950 sm:inline-flex">
                Reset filters
              </button>
            </div>

            {filteredRounds.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 xl:grid-cols-4">
                {filteredRounds.map((round, index) => (
                  <article key={round.id} className="group">
                    <div className={`relative aspect-[1.15] overflow-hidden rounded-[22px] ${roundBackdrop(index)}`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-7xl drop-shadow-sm">{round.logo || '✦'}</span>
                      </div>
                      <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-black text-gray-950 shadow-sm">
                        {round.stage}
                      </div>
                      <div className="absolute bottom-3 right-3 rounded-full bg-gray-950 px-3 py-1.5 text-sm font-black text-white shadow-sm">
                        {formatAmount(round.amount)}
                      </div>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-black text-gray-950">{round.company}</h3>
                        <p className="mt-1 truncate text-sm font-semibold text-gray-500">{round.category}</p>
                        <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-gray-500">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{round.headquarters || round.leadInvestor}</span>
                        </p>
                      </div>
                      <a
                        href={`#round-${round.id}`}
                        className="rounded-full border border-gray-200 p-2 text-gray-700 opacity-0 transition group-hover:opacity-100 hover:border-gray-950"
                        aria-label={`Open ${round.company}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                    <p id={`round-${round.id}`} className="mt-2 text-sm font-bold text-gray-800">
                      Led by {round.leadInvestor} · {round.date}
                    </p>
                    {round.isMockUserInjected && (
                      <span className="mt-3 inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-black text-amber-700">
                        Added round
                      </span>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[28px] border border-dashed border-gray-300 px-6 py-16 text-center">
                <h3 className="text-xl font-black text-gray-950">No rounds match these filters</h3>
                <p className="mt-2 text-sm font-semibold text-gray-500">Try another stage, sector, or lower the minimum check size.</p>
              </div>
            )}
          </section>

          <section className="mt-12 grid grid-cols-1 gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-gray-950">Investor stays</h2>
                  <p className="mt-1 text-sm font-semibold text-gray-500">Funds with active deal rooms across the AI economy.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {VENTURE_FUNDS.map((fund, index) => (
                  <button
                    key={fund.name}
                    type="button"
                    onClick={() => setSelectedFundIndex(index)}
                    className={`rounded-[24px] border p-4 text-left transition ${
                      selectedFundIndex === index ? 'border-gray-950 shadow-lg shadow-black/10' : 'border-gray-200 hover:border-gray-950'
                    }`}
                  >
                    <div className={`flex h-36 items-center justify-center rounded-[18px] ${fund.tone}`}>
                      <span className="text-5xl font-black text-gray-950">{fund.name[0]}</span>
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-black text-gray-950">{fund.name}</h3>
                        <p className="mt-1 text-sm font-semibold text-gray-500">{fund.focus}</p>
                      </div>
                      <span className="rounded-full bg-gray-950 px-3 py-1 text-xs font-black text-white">${fund.deployed.toFixed(1)}B</span>
                    </div>
                    <p className="mt-3 text-sm font-bold text-gray-700">{fund.active} active rounds · {fund.deals.toLocaleString()} portfolio companies</p>
                  </button>
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-[28px] border border-gray-200 p-6">
                <p className="text-sm font-bold text-[#ff385c]">{selectedFund.fund}</p>
                <h2 className="mt-2 text-2xl font-black text-gray-950">{selectedFund.name}</h2>
                <p className="mt-3 text-sm font-semibold leading-6 text-gray-600">
                  {selectedFund.focus} focus with {selectedFund.active} active commitments and {selectedFund.deals.toLocaleString()} companies tracked.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs font-bold text-gray-500">Deployed</p>
                    <strong className="mt-1 block text-2xl font-black text-gray-950">${selectedFund.deployed.toFixed(1)}B</strong>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500">Active rooms</p>
                    <strong className="mt-1 block text-2xl font-black text-gray-950">{selectedFund.active}</strong>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-gray-200 p-6">
                <div className="flex items-center gap-2">
                  <CircleDollarSign className="h-5 w-5 text-[#ff385c]" />
                  <h2 className="text-xl font-black text-gray-950">Check estimator</h2>
                </div>
                <div className="mt-6 space-y-5">
                  {[
                    { label: 'Valuation', value: targetValuation, setter: setTargetValuation, min: 5, max: 10000, suffix: 'M' },
                    { label: 'Dilution', value: roundDilution, setter: setRoundDilution, min: 5, max: 40, suffix: '%' },
                    { label: 'Lead share', value: syndicateShare, setter: setSyndicateShare, min: 10, max: 80, suffix: '%' },
                  ].map((control) => (
                    <label key={control.label} className="block">
                      <span className="flex justify-between text-sm font-extrabold text-gray-800">
                        <span>{control.label}</span>
                        <span>{control.value}{control.suffix}</span>
                      </span>
                      <input
                        type="range"
                        min={control.min}
                        max={control.max}
                        value={control.value}
                        onChange={(event) => control.setter(Number(event.target.value))}
                        className="mt-2 w-full accent-[#ff385c]"
                      />
                    </label>
                  ))}
                </div>
                <div className="mt-6 rounded-[22px] bg-gray-950 p-5 text-white">
                  <p className="text-sm font-bold text-white/60">Estimated lead check</p>
                  <strong className="mt-1 block text-4xl font-black">${estimatedCheckSize.toFixed(1)}M</strong>
                  <p className="mt-3 text-sm font-semibold text-white/70">
                    {formatAmount(estimatedRoundSize)} round · {((roundDilution * syndicateShare) / 100).toFixed(2)}% target stake
                  </p>
                </div>
              </div>

              <div className="rounded-[28px] border border-gray-200 p-6">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                  <h2 className="text-xl font-black text-gray-950">Market pulse</h2>
                </div>
                <div className="mt-5 space-y-4">
                  {['AI Infrastructure demand is strongest', 'Enterprise agents are moving faster', 'Seed rounds remain selective'].map((signal) => (
                    <div key={signal} className="flex items-center gap-3 text-sm font-bold text-gray-700">
                      <span className="h-2 w-2 rounded-full bg-[#ff385c]" />
                      {signal}
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </section>
        </div>
      </main>
    </div>
  );
}
