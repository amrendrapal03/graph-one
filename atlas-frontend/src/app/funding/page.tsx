/**
 * FundingPageComplete.tsx - Self-Contained Funding Module
 * 
 * ✅ Single file - just drop into src/components/
 * ✅ All-in-one - no external component dependencies
 * ✅ Minimal setup - only needs react, lucide-react, motion
 * ✅ Cloudflare compatible
 * 
 * SETUP (2 minutes):
 * 1. Copy this file to: src/components/FundingPageComplete.tsx
 * 2. Add to package.json: npm install lucide-react motion
 * 3. Update App.tsx:
 *    import FundingPageComplete from './components/FundingPageComplete';
 *    // In your routing: case 'funding': return <FundingPageComplete />;
 * 4. Done!
 */

import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  Network,
  AlertCircle,
  ChevronRight,
  Zap,
  Target,
  PieChart,
  ArrowUp,
  ArrowDown,
  Clock,
  MapPin,
} from 'lucide-react';

// Sample data
const FUNDING_DATA = {
  totalRaised: 2500000,
  averageFundingRound: 450000,
  totalCompanies: 156,
  activeInvestors: 89,
  recentFundings: [
    {
      id: 1,
      company: 'TechVenture AI',
      amount: 850000,
      date: '2024-06-15',
      round: 'Series A',
      investors: ['Sequoia Capital', 'Andreessen Horowitz'],
      stage: 'Series A',
    },
    {
      id: 2,
      company: 'GreenEnergy Solutions',
      amount: 2100000,
      date: '2024-06-14',
      round: 'Series B',
      investors: ['Union Square Ventures', 'Accel Partners'],
      stage: 'Series B',
    },
    {
      id: 3,
      company: 'HealthTech Pro',
      amount: 420000,
      date: '2024-06-13',
      round: 'Seed',
      investors: ['Y Combinator', 'Lowercase Capital'],
      stage: 'Seed',
    },
    {
      id: 4,
      company: 'FinanceFlow',
      amount: 1200000,
      date: '2024-06-12',
      round: 'Series A',
      investors: ['Founders Fund', 'First Round Capital'],
      stage: 'Series A',
    },
  ],
  topInvestors: [
    { id: 1, name: 'Sequoia Capital', deals: 12, totalInvested: 45000000 },
    { id: 2, name: 'Andreessen Horowitz', deals: 10, totalInvested: 38000000 },
    { id: 3, name: 'Union Square Ventures', deals: 8, totalInvested: 22000000 },
    { id: 4, name: 'Y Combinator', deals: 15, totalInvested: 18000000 },
  ],
  fundingByRound: [
    { round: 'Seed', count: 42, amount: 18900000 },
    { round: 'Series A', count: 54, amount: 68400000 },
    { round: 'Series B', count: 38, amount: 95200000 },
    { round: 'Series C+', count: 22, amount: 110000000 },
  ],
  fundingTrends: [
    { month: 'Jan', deals: 12, amount: 24000000 },
    { month: 'Feb', deals: 15, amount: 31000000 },
    { month: 'Mar', deals: 18, amount: 42000000 },
    { month: 'Apr', deals: 14, amount: 28000000 },
    { month: 'May', deals: 22, amount: 55000000 },
    { month: 'Jun', deals: 26, amount: 62000000 },
  ],
};

// Stat Card Component
const StatCard = ({ icon: Icon, label, value, change, subtext }: any) => (
  <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-gray-600 text-sm font-medium">{label}</p>
        <h3 className="text-2xl font-bold text-gray-900 mt-2">{value}</h3>
        {change && (
          <div className="flex items-center gap-1 mt-2">
            {change > 0 ? (
              <ArrowUp className="w-4 h-4 text-green-600" />
            ) : (
              <ArrowDown className="w-4 h-4 text-red-600" />
            )}
            <span className={change > 0 ? 'text-green-600' : 'text-red-600'}>
              {Math.abs(change)}%
            </span>
            {subtext && <span className="text-gray-500 text-xs">{subtext}</span>}
          </div>
        )}
      </div>
      <div className="bg-blue-50 rounded-lg p-3">
        <Icon className="w-6 h-6 text-blue-600" />
      </div>
    </div>
  </div>
);

// Funding Card Component
const FundingCard = ({ company, amount, round, date, investors }: any) => (
  <div className="bg-white rounded-lg p-4 border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all">
    <div className="flex items-start justify-between mb-3">
      <div className="flex-1">
        <h4 className="font-semibold text-gray-900">{company}</h4>
        <p className="text-sm text-gray-500 mt-1">{new Date(date).toLocaleDateString()}</p>
      </div>
      <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
        {round}
      </span>
    </div>

    <div className="mb-3">
      <p className="text-2xl font-bold text-gray-900">
        ${(amount / 1000000).toFixed(1)}M
      </p>
    </div>

    <div className="flex flex-wrap gap-2">
      {investors.slice(0, 2).map((investor: string, idx: number) => (
        <span
          key={idx}
          className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
        >
          {investor}
        </span>
      ))}
      {investors.length > 2 && (
        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
          +{investors.length - 2} more
        </span>
      )}
    </div>
  </div>
);

// Main Component
export default function FundingPageComplete() {
  const [selectedRound, setSelectedRound] = useState('All');
  const [viewMode, setViewMode] = useState<'list' | 'chart'>('list');

  const filteredFundings = useMemo(() => {
    if (selectedRound === 'All') return FUNDING_DATA.recentFundings;
    return FUNDING_DATA.recentFundings.filter((f) => f.round === selectedRound);
  }, [selectedRound]);

  const totalAmount = useMemo(() => {
    return filteredFundings.reduce((sum, f) => sum + f.amount, 0);
  }, [filteredFundings]);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Funding Analytics
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Track funding rounds, investor activity, and market trends in real-time
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={DollarSign}
            label="Total Raised"
            value={`$${(FUNDING_DATA.totalRaised / 1000000).toFixed(1)}M`}
            change={12}
            subtext="this month"
          />
          <StatCard
            icon={TrendingUp}
            label="Avg Round Size"
            value={`$${(FUNDING_DATA.averageFundingRound / 1000).toFixed(0)}K`}
            change={5}
            subtext="trend"
          />
          <StatCard
            icon={Users}
            label="Active Companies"
            value={FUNDING_DATA.totalCompanies}
            change={8}
            subtext="growth"
          />
          <StatCard
            icon={AlertCircle}
            label="Active Investors"
            value={FUNDING_DATA.activeInvestors}
            change={15}
            subtext="increase"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Recent Fundings */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Recent Funding Rounds
                </h2>
              </div>

              {/* Filter Buttons */}
              <div className="flex gap-2 mb-6 flex-wrap">
                {['All', 'Seed', 'Series A', 'Series B'].map((stage) => (
                  <button
                    key={stage}
                    onClick={() => setSelectedRound(stage)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedRound === stage
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {stage}
                  </button>
                ))}
              </div>

              {/* Funding List */}
              <div className="space-y-4">
                {filteredFundings.map((funding) => (
                  <FundingCard key={funding.id} {...funding} />
                ))}
              </div>

              {/* Total Amount Summary */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">
                    Total {selectedRound} Funding:
                  </span>
                  <span className="text-2xl font-bold text-blue-600">
                    ${(totalAmount / 1000000).toFixed(1)}M
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Top Investors Sidebar */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Top Investors
            </h3>

            <div className="space-y-4">
              {FUNDING_DATA.topInvestors.map((investor, idx) => (
                <div key={investor.id} className="border-b border-gray-100 pb-4 last:border-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">{investor.name}</p>
                      <p className="text-sm text-gray-500">{investor.deals} deals</p>
                    </div>
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
                      #{idx + 1}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    ${(investor.totalInvested / 1000000).toFixed(1)}M invested
                  </p>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
              View All Investors <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Funding Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* By Round */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-blue-600" />
              Funding by Round
            </h3>

            <div className="space-y-4">
              {FUNDING_DATA.fundingByRound.map((round, idx) => {
                const maxAmount = Math.max(...FUNDING_DATA.fundingByRound.map((r) => r.amount));
                const percentage = (round.amount / maxAmount) * 100;

                return (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-gray-900">{round.round}</span>
                      <span className="text-sm text-gray-600">
                        {round.count} deals • ${(round.amount / 1000000).toFixed(1)}M
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Funding Trends */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              6-Month Trends
            </h3>

            <div className="space-y-4">
              {FUNDING_DATA.fundingTrends.map((trend, idx) => {
                const maxAmount = Math.max(...FUNDING_DATA.fundingTrends.map((t) => t.amount));
                const percentage = (trend.amount / maxAmount) * 100;

                return (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-gray-900">{trend.month}</span>
                      <span className="text-sm text-gray-600">
                        {trend.deals} deals • ${(trend.amount / 1000000).toFixed(1)}M
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-green-600 to-green-400 h-3 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-center text-white">
          <Target className="w-10 h-10 mx-auto mb-4 opacity-80" />
          <h2 className="text-2xl font-bold mb-2">Ready to explore investment opportunities?</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Access detailed investor profiles, track funding trends, and discover new opportunities in the startup ecosystem.
          </p>
          <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors inline-flex items-center gap-2">
            Get Started <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * USAGE IN APP.TSX:
 * 
 * import FundingPageComplete from './components/FundingPageComplete';
 * 
 * export default function App() {
 *   const [activeTab, setActiveTab] = useState('home');
 * 
 *   const renderPage = () => {
 *     switch(activeTab) {
 *       case 'funding':
 *         return <FundingPageComplete />;
 *       // ... other pages
 *       default:
 *         return <HomePage />;
 *     }
 *   };
 * 
 *   return (
 *     <div className="flex">
 *       <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
 *       <main className="flex-1 overflow-auto">
 *         {renderPage()}
 *       </main>
 *     </div>
 *   );
 * }
 */

