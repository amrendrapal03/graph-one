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
  logoUrl?: string;
  website?: string;
  signalScore?: number;
  aiReason?: string;
  isMockUserInjected?: boolean;
}

const VENTURE_FUNDS = [
  { name: 'Sequoia Capital', fund: 'Sequoia Core Fund', deployed: 18.5, deals: 320, active: 42, focus: 'AI Infrastructure', tone: 'bg-[#fff1e8]', logoUrl: 'https://logo.clearbit.com/sequoiacap.com' },
  { name: 'a16z', fund: 'Andreessen Horowitz AI Fund', deployed: 24.2, deals: 450, active: 58, focus: 'Developer Tools', tone: 'bg-[#eef7ff]', logoUrl: 'https://logo.clearbit.com/a16z.com' },
  { name: 'Lightspeed', fund: 'Lightspeed Venture Partners', deployed: 14.1, deals: 280, active: 31, focus: 'Enterprise AI', tone: 'bg-[#f5f0ff]', logoUrl: 'https://logo.clearbit.com/lsvp.com' },
  { name: 'Y Combinator', fund: 'YC W26', deployed: 8.9, deals: 4000, active: 215, focus: 'Seed AI Apps', tone: 'bg-[#effaf3]', logoUrl: 'https://logo.clearbit.com/ycombinator.com' },
  { name: 'Accel', fund: 'Accel Growth Fund VI', deployed: 12.8, deals: 290, active: 28, focus: 'Cloud Security', tone: 'bg-[#fff8df]', logoUrl: 'https://logo.clearbit.com/accel.com' },
  { name: 'Founders Fund', fund: 'Founders Fund VIII', deployed: 11.2, deals: 180, active: 22, focus: 'Frontier AI', tone: 'bg-[#f3f4f6]', logoUrl: 'https://logo.clearbit.com/foundersfund.com' },
] as const;

const DISCOVERY_TABS = [
  'ALL',
  'Generative AI',
  'AI Infrastructure',
  'Enterprise Agents',
  'AI Coding',
  'AI Search',
  'AI Data Platform',
  'AI Video',
  'Voice AI',
] as const;

const COMPANY_PROFILES: Record<string, { domain: string; headquarters: string; signal: string }> = {
  openai: { domain: 'openai.com', headquarters: 'San Francisco, CA', signal: 'Frontier platform scale and enterprise distribution' },
  anthropic: { domain: 'anthropic.com', headquarters: 'San Francisco, CA', signal: 'Enterprise safety positioning and cloud partnerships' },
  perplexity: { domain: 'perplexity.ai', headquarters: 'San Francisco, CA', signal: 'High consumer query velocity in AI search' },
  cursor: { domain: 'cursor.com', headquarters: 'San Francisco, CA', signal: 'Developer workflow lock-in and paid seat expansion' },
  'cursor (anysphere)': { domain: 'cursor.com', headquarters: 'San Francisco, CA', signal: 'Developer workflow lock-in and paid seat expansion' },
  elevenlabs: { domain: 'elevenlabs.io', headquarters: 'New York, NY', signal: 'Strong creator demand and voice API usage' },
  'mistral ai': { domain: 'mistral.ai', headquarters: 'Paris, France', signal: 'European foundation model momentum' },
  xai: { domain: 'x.ai', headquarters: 'San Francisco, CA', signal: 'Large-scale infrastructure and consumer distribution' },
  'cognition labs': { domain: 'cognition.ai', headquarters: 'San Francisco, CA', signal: 'Agentic software engineering narrative' },
  glean: { domain: 'glean.com', headquarters: 'Palo Alto, CA', signal: 'Enterprise search expansion across internal tools' },
  'harvey ai': { domain: 'harvey.ai', headquarters: 'San Francisco, CA', signal: 'Legal workflow specialization and premium customers' },
  'physical intelligence': { domain: 'physicalintelligence.company', headquarters: 'San Francisco, CA', signal: 'Robotics foundation model scarcity premium' },
  synthesia: { domain: 'synthesia.io', headquarters: 'London, UK', signal: 'Video avatar adoption in enterprise enablement' },
  databricks: { domain: 'databricks.com', headquarters: 'San Francisco, CA', signal: 'AI data platform consolidation' },
  'scale ai': { domain: 'scale.com', headquarters: 'San Francisco, CA', signal: 'Data infrastructure demand from frontier labs' },
  cohere: { domain: 'cohere.com', headquarters: 'Toronto, Canada', signal: 'Enterprise private model deployments' },
  'hugging face': { domain: 'huggingface.co', headquarters: 'New York, NY', signal: 'Open-source model ecosystem gravity' },
  runway: { domain: 'runwayml.com', headquarters: 'New York, NY', signal: 'Creative AI video workflow adoption' },
  'together ai': { domain: 'together.ai', headquarters: 'San Francisco, CA', signal: 'Inference and open model infrastructure demand' },
  'character.ai': { domain: 'character.ai', headquarters: 'Menlo Park, CA', signal: 'Consumer AI engagement depth' },
  'sierra ai': { domain: 'sierra.ai', headquarters: 'San Francisco, CA', signal: 'Customer support agent deployments' },
  poolside: { domain: 'poolside.ai', headquarters: 'Paris, France', signal: 'Code foundation model specialization' },
  decagon: { domain: 'decagon.ai', headquarters: 'San Francisco, CA', signal: 'AI support agent replacement market' },
  pinecone: { domain: 'pinecone.io', headquarters: 'New York, NY', signal: 'Vector database demand across AI apps' },
  replicate: { domain: 'replicate.com', headquarters: 'San Francisco, CA', signal: 'Model deployment simplicity for builders' },
  replit: { domain: 'replit.com', headquarters: 'San Francisco, CA', signal: 'Browser-native software creation network' },
};

const EXTRA_FUNDING_ROUNDS: FundingRound[] = [
  { id: 'extra-databricks-2025', company: 'Databricks', category: 'AI Data Platform', stage: 'Series J', amount: 10000, date: 'Dec 2025', leadInvestor: 'Thrive Capital', signalScore: 96 },
  { id: 'extra-scale-2025', company: 'Scale AI', category: 'AI Infrastructure', stage: 'Series F', amount: 1000, date: 'May 2025', leadInvestor: 'Accel', signalScore: 93 },
  { id: 'extra-cohere-2025', company: 'Cohere', category: 'Enterprise AI', stage: 'Series D', amount: 500, date: 'Jul 2025', leadInvestor: 'PSP Investments', signalScore: 88 },
  { id: 'extra-huggingface-2025', company: 'Hugging Face', category: 'Open Source AI', stage: 'Series D', amount: 235, date: 'Aug 2025', leadInvestor: 'Salesforce Ventures', signalScore: 90 },
  { id: 'extra-runway-2025', company: 'Runway', category: 'AI Video', stage: 'Series C', amount: 308, date: 'Jun 2025', leadInvestor: 'General Atlantic', signalScore: 87 },
  { id: 'extra-together-2025', company: 'Together AI', category: 'AI Infrastructure', stage: 'Series B', amount: 305, date: 'Mar 2025', leadInvestor: 'Salesforce Ventures', signalScore: 89 },
  { id: 'extra-character-2025', company: 'Character.ai', category: 'Consumer AI', stage: 'Strategic Round', amount: 150, date: 'Jan 2025', leadInvestor: 'Strategic Investors', signalScore: 82 },
  { id: 'extra-sierra-2025', company: 'Sierra AI', category: 'Enterprise Agents', stage: 'Series B', amount: 175, date: 'Oct 2025', leadInvestor: 'Greenoaks', signalScore: 91 },
  { id: 'extra-poolside-2025', company: 'Poolside', category: 'AI Coding', stage: 'Series B', amount: 500, date: 'Sep 2025', leadInvestor: 'Bain Capital Ventures', signalScore: 90 },
  { id: 'extra-decagon-2025', company: 'Decagon', category: 'Enterprise Agents', stage: 'Series B', amount: 131, date: 'Jun 2025', leadInvestor: 'Accel', signalScore: 86 },
  { id: 'extra-pinecone-2025', company: 'Pinecone', category: 'AI Search', stage: 'Series B', amount: 100, date: 'Apr 2025', leadInvestor: 'Andreessen Horowitz', signalScore: 84 },
  { id: 'extra-replicate-2025', company: 'Replicate', category: 'AI Infrastructure', stage: 'Series B', amount: 40, date: 'Feb 2025', leadInvestor: 'Andreessen Horowitz', signalScore: 80 },
  { id: 'extra-replit-2025', company: 'Replit', category: 'AI Coding', stage: 'Series C', amount: 97, date: 'Nov 2025', leadInvestor: 'Andreessen Horowitz', signalScore: 83 },
];

const AI_PRODUCT_SIGNALS = [
  {
    product: 'ChatGPT',
    company: 'OpenAI',
    category: 'Chat',
    fundingCategory: 'Generative AI',
    description: 'Advanced reasoning, natural conversations, and real-time information.',
    logoUrl: 'https://logo.clearbit.com/openai.com',
    gradient: 'linear-gradient(140deg, #d9f9eb 0%, #ffffff 52%, #f7f7f7 100%)',
    pill: 'bg-blue-50 text-blue-500',
    signal: 98,
  },
  {
    product: 'Claude 3.5',
    company: 'Anthropic',
    category: 'Chat',
    fundingCategory: 'Generative AI',
    description: 'State-of-the-art model for complex tasks and long context understanding.',
    logoUrl: 'https://logo.clearbit.com/anthropic.com',
    gradient: 'linear-gradient(140deg, #fff7f2 0%, #ffffff 48%, #ffd5b2 100%)',
    pill: 'bg-rose-50 text-rose-500',
    signal: 96,
  },
  {
    product: 'Midjourney',
    company: 'Midjourney',
    category: 'Image',
    fundingCategory: 'AI Video',
    description: 'Creates stunning, artistic images from simple text descriptions.',
    logoUrl: 'https://logo.clearbit.com/midjourney.com',
    gradient: 'linear-gradient(140deg, #f8fbff 0%, #ffffff 50%, #dceeff 100%)',
    pill: 'bg-violet-50 text-violet-500',
    signal: 88,
  },
  {
    product: 'Gemini 1.5 Pro',
    company: 'Google',
    category: 'Multimodal',
    fundingCategory: 'Enterprise AI',
    description: 'Multimodal AI for deep reasoning across text, code, image and video.',
    logoUrl: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_advanced_174d216ed3d0837d945e.svg',
    gradient: 'linear-gradient(140deg, #fbfbfb 0%, #ffffff 48%, #ffe3e8 100%)',
    pill: 'bg-blue-50 text-blue-500',
    signal: 92,
  },
  {
    product: 'Sora',
    company: 'OpenAI',
    category: 'Video',
    fundingCategory: 'AI Video',
    description: 'Generates realistic videos from text with advanced motion understanding.',
    logoUrl: 'https://logo.clearbit.com/openai.com',
    gradient: 'linear-gradient(140deg, #ffffff 0%, #fff7f9 54%, #ffd6df 100%)',
    pill: 'bg-violet-50 text-violet-500',
    signal: 95,
  },
  {
    product: 'DALL-E 3',
    company: 'OpenAI',
    category: 'Image',
    fundingCategory: 'Generative AI',
    description: 'Generates high-quality images with incredible detail and creativity.',
    logoUrl: 'https://logo.clearbit.com/openai.com',
    gradient: 'linear-gradient(140deg, #e7fff3 0%, #ffffff 58%, #d8ffe9 100%)',
    pill: 'bg-emerald-50 text-emerald-500',
    signal: 90,
  },
  {
    product: 'GitHub Copilot',
    company: 'GitHub',
    category: 'Code',
    fundingCategory: 'AI Coding',
    description: 'AI pair programmer that helps you code smarter, not harder.',
    logoUrl: 'https://logo.clearbit.com/github.com',
    gradient: 'linear-gradient(140deg, #f8faff 0%, #ffffff 50%, #dbe2ff 100%)',
    pill: 'bg-emerald-50 text-emerald-500',
    signal: 93,
  },
  {
    product: 'ElevenLabs',
    company: 'ElevenLabs',
    category: 'Voice',
    fundingCategory: 'Voice AI',
    description: 'Generates lifelike AI voices for speech, dubbing, and voiceovers.',
    logoUrl: 'https://logo.clearbit.com/elevenlabs.io',
    gradient: 'linear-gradient(140deg, #fff7ed 0%, #ffffff 52%, #fff0df 100%)',
    pill: 'bg-orange-50 text-orange-500',
    signal: 91,
  },
  {
    product: 'Runway Gen-3',
    company: 'Runway',
    category: 'Video',
    fundingCategory: 'AI Video',
    description: 'Next-gen video generation and editing with powerful AI tools.',
    logoUrl: 'https://logo.clearbit.com/runwayml.com',
    gradient: 'linear-gradient(140deg, #fff6fb 0%, #ffffff 50%, #d9cbff 100%)',
    pill: 'bg-pink-50 text-pink-500',
    signal: 89,
  },
  {
    product: 'Perplexity AI',
    company: 'Perplexity',
    category: 'Search',
    fundingCategory: 'AI Search',
    description: 'AI-powered search that gives accurate answers with sources.',
    logoUrl: 'https://logo.clearbit.com/perplexity.ai',
    gradient: 'linear-gradient(140deg, #f4feff 0%, #ffffff 50%, #67e2e3 100%)',
    pill: 'bg-sky-50 text-sky-500',
    signal: 94,
  },
] as const;

const AI_FUNDING_FEATURES = [
  {
    title: 'AI Startup Scoring',
    description: 'Scores traction, team, funding history, market size, strengths, and risks from 0-100.',
    metric: '0-100',
  },
  {
    title: 'Funding Recommendation Engine',
    description: 'Matches startups with best-fit investors by industry, stage, geography, and portfolio history.',
    metric: 'Investor fit',
  },
  {
    title: 'Pitch Deck Analyzer',
    description: 'Reviews problem clarity, market opportunity, revenue model, advantage, and suggested edits.',
    metric: 'Deck review',
  },
  {
    title: 'Due Diligence Assistant',
    description: 'Summarizes financials, team background, market research, risk signals, and report notes.',
    metric: 'DD report',
  },
  {
    title: 'Startup Summary Generator',
    description: 'Creates an elevator pitch, short company summary, and investor-focused narrative.',
    metric: '3 formats',
  },
  {
    title: 'Market Opportunity Analyzer',
    description: 'Estimates TAM, SAM, SOM, growth trends, and sector timing for each opportunity.',
    metric: 'TAM/SAM/SOM',
  },
  {
    title: 'Competitor Discovery',
    description: 'Finds comparable startups and contrasts funding, valuation, team size, and growth metrics.',
    metric: 'Auto comps',
  },
  {
    title: 'Investor Chat Assistant',
    description: 'Answers questions about startup details, rounds, market data, and team information.',
    metric: 'Chat ready',
  },
  {
    title: 'Valuation Estimator',
    description: 'Predicts valuation using revenue, growth rate, benchmarks, and funding history.',
    metric: 'Forecast',
  },
  {
    title: 'Risk Detection',
    description: 'Flags weak models, burn pressure, market saturation, and regulatory exposure.',
    metric: 'Risk flags',
  },
  {
    title: 'News & Trend Tracker',
    description: 'Tracks startup news and emerging sectors across AI, climate, space, and fintech.',
    metric: 'Live trends',
  },
] as const;

const logoUrlFor = (company: string, website?: string) => {
  const normalized = company.toLowerCase();
  const profile = COMPANY_PROFILES[normalized];
  if (profile) return `https://logo.clearbit.com/${profile.domain}`;

  if (website) {
    try {
      return `https://logo.clearbit.com/${new URL(website).hostname.replace(/^www\./, '')}`;
    } catch {
      return undefined;
    }
  }

  return undefined;
};

const companyProfileFor = (company: string) => COMPANY_PROFILES[company.toLowerCase()];

const FUNDING_FONT_STACK = '"Plus Jakarta Sans", "Inter", "SF Pro Display", "Helvetica Neue", Arial, sans-serif';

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

function CompanyLogo({ round }: { round: FundingRound }) {
  const fallback = round.logo || round.company.slice(0, 1).toUpperCase();

  return (
    <div className="relative flex h-24 w-24 items-center justify-center rounded-[26px] border border-white/70 bg-white/85 p-5 shadow-xl shadow-black/10">
      <span className="absolute inset-0 flex items-center justify-center text-4xl font-black text-gray-300">
        {fallback}
      </span>
      {round.logoUrl && (
        <img
          src={round.logoUrl}
          alt={`${round.company} logo`}
          className="relative z-10 max-h-14 max-w-14 object-contain"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />
      )}
    </div>
  );
}

export default function FundingPage() {
  const initialRounds: FundingRound[] = useMemo(() => {
    const rounds: FundingRound[] = [];

    STARTUPS.forEach((startup) => {
      startup.fundingHistory?.forEach((history, index) => {
        const profile = companyProfileFor(startup.name);
        rounds.push({
          id: `startup-${startup.id}-${index}`,
          company: startup.name,
          category: startup.category || 'Generative AI',
          stage: history.stage,
          amount: history.amount,
          date: history.date,
          leadInvestor: Array.isArray(history.leadInvestors) ? history.leadInvestors[0] : 'VC Syndicate',
          headquarters: profile?.headquarters || startup.headquarters,
          logo: startup.logo,
          logoUrl: startup.logoUrl || logoUrlFor(startup.name, startup.website),
          website: startup.website,
          signalScore: Math.round((startup.fundingScore + startup.growthScore) / 2),
          aiReason: profile?.signal || startup.description,
        });
      });
    });

    LIVE_FUNDING_FEED.forEach((feed) => {
      if (!rounds.some((round) => round.company.toLowerCase() === feed.company.toLowerCase() && round.amount === feed.amount)) {
        const profile = companyProfileFor(feed.company);
        rounds.push({
          id: feed.id,
          company: feed.company,
          category: feed.category,
          stage: feed.stage,
          amount: feed.amount,
          date: feed.date,
          leadInvestor: feed.leadInvestor,
          headquarters: profile?.headquarters,
          logoUrl: logoUrlFor(feed.company),
          signalScore: feed.amount >= 1000 ? 92 : 84,
          aiReason: profile?.signal || 'Fresh funding activity with elevated investor attention',
        });
      }
    });

    EXTRA_FUNDING_ROUNDS.forEach((extraRound) => {
      const profile = companyProfileFor(extraRound.company);
      rounds.push({
        ...extraRound,
        headquarters: profile?.headquarters,
        logoUrl: logoUrlFor(extraRound.company),
        aiReason: profile?.signal,
      });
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
  const [selectedSignalIndex, setSelectedSignalIndex] = useState(0);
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
    const largestRound = filteredRounds.reduce<FundingRound | undefined>((largest, round) => {
      if (!largest || round.amount > largest.amount) return round;
      return largest;
    }, undefined);

    return {
      totalRaised,
      count: filteredRounds.length,
      largestRound,
      averageRound: filteredRounds.length ? totalRaised / filteredRounds.length : 0,
      userAddedCount: roundsList.filter((round) => round.isMockUserInjected).length,
    };
  }, [filteredRounds, roundsList]);

  const aiRecommendations = useMemo(() => {
    return [...filteredRounds]
      .map((round) => {
        const stageBoost = round.stage.includes('Series B') || round.stage.includes('Series C') ? 6 : 0;
        const categoryBoost = ['AI Infrastructure', 'Enterprise Agents', 'AI Coding', 'Generative AI'].includes(round.category) ? 7 : 0;
        const sizeSignal = Math.min(14, Math.round(round.amount / 500));
        return {
          ...round,
          recommendationScore: Math.min(99, (round.signalScore || 78) + stageBoost + categoryBoost + sizeSignal),
        };
      })
      .sort((a, b) => b.recommendationScore - a.recommendationScore)
      .slice(0, 3);
  }, [filteredRounds]);

  const selectedFund = VENTURE_FUNDS[selectedFundIndex];
  const selectedSignal = AI_PRODUCT_SIGNALS[selectedSignalIndex];
  const signalForecast = useMemo(() => {
    const categoryRounds = roundsList.filter((round) => round.category === selectedSignal.fundingCategory);
    const totalCategoryCapital = categoryRounds.reduce((total, round) => total + round.amount, 0);
    const averageSignalScore = categoryRounds.length
      ? Math.round(categoryRounds.reduce((total, round) => total + (round.signalScore || 80), 0) / categoryRounds.length)
      : selectedSignal.signal;

    return {
      roundCount: categoryRounds.length,
      totalCategoryCapital,
      averageSignalScore,
      projectedDemand: Math.min(99, Math.round((selectedSignal.signal * 0.68) + (averageSignalScore * 0.22) + Math.min(10, categoryRounds.length))),
    };
  }, [roundsList, selectedSignal]);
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
    <div
      className="funding-graphone min-h-screen bg-white text-[#111111]"
      style={{
        maxWidth: '100vw',
        overflowX: 'hidden',
        fontFamily: FUNDING_FONT_STACK,
        letterSpacing: '0',
      }}
    >
      <style jsx global>{`
        .funding-graphone,
        .funding-graphone * {
          font-family: ${FUNDING_FONT_STACK};
        }
        .funding-graphone {
          -webkit-font-smoothing: antialiased;
          text-rendering: geometricPrecision;
        }
      `}</style>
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

          <section className="border-b border-[#eeeeee] pb-7">
            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0f1] px-4 py-2 text-xs font-extrabold uppercase tracking-normal text-[#ff5a5f]">
                  <span className="h-2 w-2 rounded-full bg-[#ff5a5f]" />
                  Live AI funding
                </div>
                <h1
                  className="mt-5 max-w-4xl text-[34px] font-black leading-[1.12] tracking-normal text-[#0b0b0f] md:text-[44px] lg:text-[54px]"
                  style={{ fontFamily: FUNDING_FONT_STACK }}
                >
                  The intelligence layer for <span className="text-[#ff5a5f]">AI funding.</span>
                </h1>
                <p className="mt-4 max-w-2xl text-[16px] font-medium leading-7 text-[#9aa3b2]">
                  Discover funding rounds, active investors, product signals, and capital flows across the AI economy.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setIsLogFormOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff5a5f] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#ff5a5f]/20 transition hover:bg-[#f0444f]"
                >
                  <Plus className="h-4 w-4" />
                  Add round
                </button>
                <button
                  type="button"
                  onClick={triggerCSVPresentation}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e8e8e8] bg-white px-5 py-3 text-sm font-extrabold text-[#3f4552] transition hover:border-[#ff5a5f] hover:text-[#ff5a5f]"
                >
                  <Download className="h-4 w-4" />
                  Export
                </button>
              </div>
            </div>

            <div className="mt-9 rounded-[26px] border border-[#e8e8e8] bg-white p-2 shadow-[0_10px_35px_rgba(17,17,17,0.06)]">
              <div className="grid grid-cols-1 divide-y divide-[#f1f1f1] md:grid-cols-[1.3fr_0.8fr_0.8fr_auto] md:divide-x md:divide-y-0">
                <label className="flex items-center gap-3 px-5 py-3">
                  <Search className="h-5 w-5 text-[#98a2b3]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-extrabold text-[#111111]">Search</span>
                    <input
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                      placeholder="Company, investor, sector"
                      className="w-full bg-transparent text-sm font-semibold text-[#667085] outline-none placeholder:text-[#b3bac6]"
                    />
                  </span>
                </label>

                <label className="flex items-center gap-3 px-5 py-3">
                  <Sparkles className="h-5 w-5 text-[#98a2b3]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-extrabold text-[#111111]">Sector</span>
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
                  <CalendarDays className="h-5 w-5 text-[#98a2b3]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-extrabold text-[#111111]">Stage</span>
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
                  className="m-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#ff5a5f] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#f0444f]"
                >
                  {sortOrder === 'desc' ? <ArrowDownAZ className="h-4 w-4" /> : <ArrowUpAZ className="h-4 w-4" />}
                  Sort
                </button>
              </div>
            </div>
          </section>

          <section className="sticky top-[52px] z-20 -mx-5 border-b border-[#eeeeee] bg-white/95 px-5 py-4 backdrop-blur md:-mx-8 md:px-8 lg:-mx-10 lg:px-10">
            <div className="no-scrollbar flex items-center gap-3 overflow-x-auto">
              {DISCOVERY_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategoryFilter(tab)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-extrabold transition ${
                    categoryFilter === tab
                      ? 'border-[#ff5a5f] bg-[#ff5a5f] text-white shadow-lg shadow-[#ff5a5f]/15'
                      : 'border-[#e5e7eb] bg-white text-[#3f4552] hover:border-[#ff5a5f] hover:text-[#ff5a5f]'
                  }`}
                >
                  {tab === 'ALL' ? 'All funding' : tab}
                </button>
              ))}

              <div className="ml-auto hidden shrink-0 items-center gap-3 lg:flex">
                <label className="flex min-w-72 items-center gap-3 rounded-full border border-[#e5e7eb] px-4 py-2 text-xs font-bold text-[#667085]">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Minimum {formatAmount(minAmount)}</span>
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    step="50"
                    value={minAmount}
                    onChange={(event) => setMinAmount(parseInt(event.target.value))}
                    className="w-28 accent-[#ff5a5f]"
                  />
                </label>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as 'amount' | 'company' | 'date')}
                  className="rounded-full border border-[#e5e7eb] bg-white px-4 py-2.5 text-xs font-extrabold text-[#3f4552] outline-none hover:border-[#ff5a5f]"
                >
                  <option value="amount">Round size</option>
                  <option value="company">Company</option>
                  <option value="date">Date</option>
                </select>
              </div>
            </div>
          </section>

          {isLogFormOpen && (
            <form onSubmit={handleLogTransaction} className="mt-8 rounded-[24px] border border-[#e8e8e8] bg-white p-5 shadow-2xl shadow-black/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-[#111111]">Add a funding round</h2>
                  <p className="mt-1 text-sm font-medium text-[#9aa3b2]">It appears immediately in the collection below.</p>
                </div>
                <button type="button" onClick={() => setIsLogFormOpen(false)} className="rounded-full border border-[#e8e8e8] p-2 hover:border-[#ff5a5f] hover:text-[#ff5a5f]">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-5">
                <input
                  value={newCompany}
                  onChange={(event) => setNewCompany(event.target.value)}
                  required
                  placeholder="Company"
                  className="rounded-2xl border border-[#e8e8e8] px-4 py-3 text-sm font-bold outline-none focus:border-[#ff5a5f]"
                />
                <select value={newCategory} onChange={(event) => setNewCategory(event.target.value)} className="rounded-2xl border border-[#e8e8e8] px-4 py-3 text-sm font-bold outline-none focus:border-[#ff5a5f]">
                  <option>Generative AI</option>
                  <option>AI Infrastructure</option>
                  <option>Enterprise Agents</option>
                  <option>Enterprise AI</option>
                  <option>AI Data Platform</option>
                  <option>AI Search</option>
                  <option>AI Coding</option>
                  <option>AI Video</option>
                  <option>Voice AI</option>
                  <option>AI Robotics</option>
                </select>
                <select value={newStage} onChange={(event) => setNewStage(event.target.value)} className="rounded-2xl border border-[#e8e8e8] px-4 py-3 text-sm font-bold outline-none focus:border-[#ff5a5f]">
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
                  className="rounded-2xl border border-[#e8e8e8] px-4 py-3 text-sm font-bold outline-none focus:border-[#ff5a5f]"
                />
                <input
                  value={newLeadInvestor}
                  onChange={(event) => setNewLeadInvestor(event.target.value)}
                  placeholder="Lead investor"
                  className="rounded-2xl border border-[#e8e8e8] px-4 py-3 text-sm font-bold outline-none focus:border-[#ff5a5f]"
                />
              </div>

              <button type="submit" className="mt-4 rounded-full bg-[#ff5a5f] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#f0444f]">
                Save round
              </button>
            </form>
          )}

          <section className="my-8 grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#e8e8e8] bg-white md:grid-cols-3 md:divide-x md:divide-[#eeeeee]">
            <div className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#fff0f1] text-[#ff5a5f]">
                <CircleDollarSign className="h-5 w-5" />
              </div>
              <div>
                <strong className="block text-2xl font-black leading-none text-[#111111]">{formatAmount(metrics.totalRaised)}</strong>
                <p className="mt-1 text-sm font-medium text-[#9aa3b2]">Filtered capital</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#fff7ed] text-[#f59e0b]">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <strong className="block text-2xl font-black leading-none text-[#111111]">{formatAmount(metrics.averageRound)}</strong>
                <p className="mt-1 text-sm font-medium text-[#9aa3b2]">Average round</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#eef4ff] text-[#3b82f6]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <strong className="block truncate text-2xl font-black leading-none text-[#111111]">
                  {metrics.largestRound ? metrics.largestRound.company : 'No matches'}
                </strong>
                <p className="mt-1 text-sm font-medium text-[#9aa3b2]">Largest visible round</p>
              </div>
            </div>
          </section>

          <section className="mb-10 rounded-[26px] border border-[#ffe0e1] bg-gradient-to-br from-[#fff8f8] via-white to-white p-5 md:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0f1] px-3 py-1.5 text-[11px] font-black uppercase text-[#ff5a5f]">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI funding suite
                </div>
                <h2 className="mt-4 text-[26px] font-black leading-tight text-[#111111]">AI tools for smarter funding decisions</h2>
                <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-[#9aa3b2]">
                  Scoring, investor matching, pitch review, due diligence, valuation, risk, and market intelligence in one funding workspace.
                </p>
              </div>
              <div className="rounded-full border border-[#e8e8e8] bg-white px-4 py-2 text-sm font-extrabold text-[#3f4552]">
                {AI_FUNDING_FEATURES.length} AI features
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {AI_FUNDING_FEATURES.map((feature, index) => (
                <article key={feature.title} className="rounded-[20px] border border-[#eeeeee] bg-white p-4 transition hover:border-[#ffb7ba] hover:shadow-[0_14px_35px_rgba(17,17,17,0.06)]">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-[#fff0f1] text-sm font-black text-[#ff5a5f]">
                      {index + 1}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15px] font-black leading-tight text-[#111111]">{feature.title}</h3>
                        <span className="rounded-full bg-[#f8fafc] px-2.5 py-1 text-[11px] font-extrabold text-[#667085]">
                          {feature.metric}
                        </span>
                      </div>
                      <p className="mt-2 text-[13px] font-medium leading-5 text-[#667085]">{feature.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-[26px] font-black leading-tight text-[#111111]">AI product signals</h2>
                <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-[#9aa3b2]">
                  Product momentum mapped into active funding categories and investor demand.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter(selectedSignal.fundingCategory);
                  setStageFilter('ALL');
                  setMinAmount(0);
                }}
                className="w-fit rounded-full bg-[#ff5a5f] px-5 py-3 text-sm font-black text-white shadow-lg shadow-[#ff5a5f]/15 transition hover:bg-[#f0444f]"
              >
                Apply signal to funding
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
              {AI_PRODUCT_SIGNALS.map((signal, index) => (
                <button
                  key={signal.product}
                  type="button"
                  onClick={() => setSelectedSignalIndex(index)}
                  className={`group min-h-[300px] rounded-[24px] border bg-white p-5 text-left transition duration-200 ${
                    selectedSignalIndex === index
                      ? 'border-[#ffb7ba] shadow-[0_18px_45px_rgba(255,90,95,0.14)]'
                      : 'border-[#e8e8e8] hover:-translate-y-1 hover:border-[#ffb7ba] hover:shadow-[0_18px_45px_rgba(17,17,17,0.08)]'
                  }`}
                >
                  <div
                    className="relative -mx-5 -mt-5 flex h-36 items-center rounded-t-[24px] px-7"
                    style={{ background: signal.gradient }}
                  >
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-[18px] bg-white p-3 shadow-lg shadow-black/15">
                      <span className="absolute text-xl font-black text-gray-200">{signal.product.slice(0, 1)}</span>
                      <img
                        src={signal.logoUrl}
                        alt={`${signal.product} logo`}
                        className="relative z-10 max-h-10 max-w-10 object-contain"
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  </div>

                  <div className="pt-6">
                    <h3 className="text-lg font-black leading-tight text-[#111111]">{signal.product}</h3>
                    <p className="mt-1 text-sm font-medium text-[#9aa3b2]">{signal.company}</p>
                    <p className="mt-4 text-sm font-medium leading-6 text-[#667085]">{signal.description}</p>
                    <div className="mt-7 flex items-center justify-between">
                      <span className={`rounded-full px-4 py-1.5 text-sm font-black ${signal.pill}`}>
                        {signal.category}
                      </span>
                      <span className="rounded-full bg-[#111111] px-3 py-1.5 text-xs font-black text-white">
                        SI {signal.signal}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.35fr]">
              <div className="rounded-[24px] border border-[#e8e8e8] bg-white p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff5a5f] text-white">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-[#ff5a5f]">Advanced Signal Intelligence</p>
                    <h3 className="mt-1 text-xl font-black text-[#111111]">{selectedSignal.product}</h3>
                    <p className="mt-2 text-sm font-semibold leading-6 text-[#667085]">
                      {selectedSignal.company} momentum maps into {selectedSignal.fundingCategory}, where GraphOne is tracking {signalForecast.roundCount} comparable rounds.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#ffb7ba] bg-gradient-to-br from-[#ff5a5f] to-[#b91c1c] p-6 text-white">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <p className="text-sm font-bold text-white/50">Capital tracked</p>
                    <strong className="mt-2 block text-2xl font-black">{formatAmount(signalForecast.totalCategoryCapital)}</strong>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white/50">Avg signal</p>
                    <strong className="mt-2 block text-2xl font-black">{signalForecast.averageSignalScore}</strong>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white/50">Demand forecast</p>
                    <strong className="mt-2 block text-2xl font-black">{signalForecast.projectedDemand}%</strong>
                  </div>
                </div>
                <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-white"
                    style={{ width: `${signalForecast.projectedDemand}%` }}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="mb-10 rounded-[28px] border border-[#ffe0e1] bg-gradient-to-br from-[#fff7f7] via-white to-white p-5 md:p-7">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0f1] px-3 py-1.5 text-xs font-black text-[#ff5a5f]">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI deal concierge
                </div>
                <h2 className="mt-4 text-[26px] font-black tracking-normal text-[#111111]">Best matches from this funding view</h2>
                <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-[#667085]">
                  Ranked from your active search using investor quality, sector momentum, round stage, and funding velocity.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const topRecommendation = aiRecommendations[0];
                  if (topRecommendation) {
                    setSearchTerm(topRecommendation.company);
                    setCategoryFilter('ALL');
                    setStageFilter('ALL');
                    setMinAmount(0);
                  }
                }}
                className="w-fit rounded-full border border-[#ff5a5f] bg-white px-5 py-3 text-sm font-black text-[#ff5a5f] transition hover:bg-[#ff5a5f] hover:text-white"
              >
                Focus top pick
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {aiRecommendations.map((round) => (
                <article key={`ai-${round.id}`} className="rounded-[22px] border border-[#eeeeee] bg-white p-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <CompanyLogo round={round} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="truncate text-base font-black text-[#111111]">{round.company}</h3>
                        <span className="shrink-0 rounded-full bg-[#ff5a5f] px-2.5 py-1 text-xs font-black text-white">
                          {round.recommendationScore}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold text-[#9aa3b2]">{round.category} · {round.stage}</p>
                      <p className="mt-3 text-sm font-semibold leading-6 text-[#667085]">
                        {round.aiReason || 'Strong investor attention across the selected funding view.'}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0f1] px-3 py-1.5 text-xs font-black uppercase text-[#ff5a5f]">
                  <span className="h-2 w-2 rounded-full bg-[#ff5a5f]" />
                  Trending now
                </div>
                <h2 className="mt-4 text-[28px] font-black text-[#111111]">Funding rounds</h2>
                <p className="mt-1 text-sm font-medium text-[#9aa3b2]">{metrics.count} rounds available{metrics.userAddedCount ? `, ${metrics.userAddedCount} added this session` : ''}</p>
              </div>
              <button type="button" onClick={() => setMinAmount(0)} className="hidden rounded-full border border-[#ff5a5f] px-5 py-3 text-sm font-extrabold text-[#ff5a5f] hover:bg-[#ff5a5f] hover:text-white sm:inline-flex">
                Reset filters
              </button>
            </div>

            {filteredRounds.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 xl:grid-cols-4">
                {filteredRounds.map((round, index) => (
                  <article key={round.id} className="group">
                    <div className={`relative aspect-[1.15] overflow-hidden rounded-[22px] ${roundBackdrop(index)}`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <CompanyLogo round={round} />
                      </div>
                      <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-black text-[#111111] shadow-sm">
                        {round.stage}
                      </div>
                      {round.signalScore && (
                        <div className="absolute left-3 bottom-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-black text-[#ff5a5f] shadow-sm">
                          AI {round.signalScore}
                        </div>
                      )}
                      <div className="absolute bottom-3 right-3 rounded-full bg-[#111111] px-3 py-1.5 text-sm font-black text-white shadow-sm">
                        {formatAmount(round.amount)}
                      </div>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-black text-[#111111]">{round.company}</h3>
                        <p className="mt-1 truncate text-sm font-semibold text-[#9aa3b2]">{round.category}</p>
                        <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-[#9aa3b2]">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{round.headquarters || round.leadInvestor}</span>
                        </p>
                      </div>
                      <a
                        href={`#round-${round.id}`}
                        className="rounded-full border border-[#e8e8e8] p-2 text-[#3f4552] opacity-0 transition group-hover:opacity-100 hover:border-[#ff5a5f] hover:text-[#ff5a5f]"
                        aria-label={`Open ${round.company}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                    <p id={`round-${round.id}`} className="mt-2 text-sm font-bold text-[#3f4552]">
                      Led by {round.leadInvestor} · {round.date}
                    </p>
                    {round.aiReason && (
                      <p className="mt-2 line-clamp-2 text-sm font-semibold leading-6 text-[#667085]">
                        {round.aiReason}
                      </p>
                    )}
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
                <h3 className="text-xl font-black text-[#111111]">No rounds match these filters</h3>
                <p className="mt-2 text-sm font-semibold text-[#9aa3b2]">Try another stage, sector, or lower the minimum check size.</p>
              </div>
            )}
          </section>

          <section className="mt-12 grid grid-cols-1 gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-[28px] font-black text-[#111111]">Investor funds</h2>
                  <p className="mt-1 text-sm font-medium text-[#9aa3b2]">Funds with active deal rooms across the AI economy.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {VENTURE_FUNDS.map((fund, index) => (
                  <button
                    key={fund.name}
                    type="button"
                    onClick={() => setSelectedFundIndex(index)}
                    className={`rounded-[24px] border bg-white p-4 text-left transition ${
                      selectedFundIndex === index ? 'border-[#ff5a5f] shadow-lg shadow-[#ff5a5f]/10' : 'border-[#e8e8e8] hover:border-[#ff5a5f]'
                    }`}
                  >
                    <div className={`flex h-36 items-center justify-center rounded-[18px] ${fund.tone}`}>
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-[22px] bg-white/80 p-4 shadow-lg shadow-black/10">
                        <span className="absolute text-3xl font-black text-gray-300">{fund.name[0]}</span>
                        <img
                          src={fund.logoUrl}
                          alt={`${fund.name} logo`}
                          className="relative z-10 max-h-11 max-w-11 object-contain"
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-black text-[#111111]">{fund.name}</h3>
                        <p className="mt-1 text-sm font-semibold text-[#9aa3b2]">{fund.focus}</p>
                      </div>
                      <span className="rounded-full bg-[#111111] px-3 py-1 text-xs font-black text-white">${fund.deployed.toFixed(1)}B</span>
                    </div>
                    <p className="mt-3 text-sm font-bold text-[#667085]">{fund.active} active rounds · {fund.deals.toLocaleString()} portfolio companies</p>
                  </button>
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-[24px] border border-[#e8e8e8] bg-white p-6">
                <p className="text-sm font-bold text-[#ff5a5f]">{selectedFund.fund}</p>
                <h2 className="mt-2 text-xl font-black text-[#111111]">{selectedFund.name}</h2>
                <p className="mt-3 text-sm font-semibold leading-6 text-[#667085]">
                  {selectedFund.focus} focus with {selectedFund.active} active commitments and {selectedFund.deals.toLocaleString()} companies tracked.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#9aa3b2]">Deployed</p>
                    <strong className="mt-1 block text-xl font-black text-[#111111]">${selectedFund.deployed.toFixed(1)}B</strong>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#9aa3b2]">Active rooms</p>
                    <strong className="mt-1 block text-xl font-black text-[#111111]">{selectedFund.active}</strong>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#e8e8e8] bg-white p-6">
                <div className="flex items-center gap-2">
                  <CircleDollarSign className="h-5 w-5 text-[#ff5a5f]" />
                  <h2 className="text-lg font-black text-[#111111]">Check estimator</h2>
                </div>
                <div className="mt-6 space-y-5">
                  {[
                    { label: 'Valuation', value: targetValuation, setter: setTargetValuation, min: 5, max: 10000, suffix: 'M' },
                    { label: 'Dilution', value: roundDilution, setter: setRoundDilution, min: 5, max: 40, suffix: '%' },
                    { label: 'Lead share', value: syndicateShare, setter: setSyndicateShare, min: 10, max: 80, suffix: '%' },
                  ].map((control) => (
                    <label key={control.label} className="block">
                      <span className="flex justify-between text-sm font-extrabold text-[#3f4552]">
                        <span>{control.label}</span>
                        <span>{control.value}{control.suffix}</span>
                      </span>
                      <input
                        type="range"
                        min={control.min}
                        max={control.max}
                        value={control.value}
                        onChange={(event) => control.setter(Number(event.target.value))}
                        className="mt-2 w-full accent-[#ff5a5f]"
                      />
                    </label>
                  ))}
                </div>
                <div className="mt-6 rounded-[22px] bg-gradient-to-br from-[#ff5a5f] to-[#b91c1c] p-5 text-white">
                  <p className="text-sm font-bold text-white/60">Estimated lead check</p>
                  <strong className="mt-1 block text-3xl font-black">${estimatedCheckSize.toFixed(1)}M</strong>
                  <p className="mt-3 text-sm font-semibold text-white/70">
                    {formatAmount(estimatedRoundSize)} round · {((roundDilution * syndicateShare) / 100).toFixed(2)}% target stake
                  </p>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#e8e8e8] bg-white p-6">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                  <h2 className="text-lg font-black text-[#111111]">Market pulse</h2>
                </div>
                <div className="mt-5 space-y-4">
                  {['AI Infrastructure demand is strongest', 'Enterprise agents are moving faster', 'Seed rounds remain selective'].map((signal) => (
                    <div key={signal} className="flex items-center gap-3 text-sm font-bold text-[#3f4552]">
                      <span className="h-2 w-2 rounded-full bg-[#ff5a5f]" />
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
