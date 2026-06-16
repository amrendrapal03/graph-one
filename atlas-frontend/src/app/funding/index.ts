/**
 * GraphOne Funding Module - Exportable Module for Integration
 * Export all components, types, and data needed for integration into main repo
 */

// Main Component
export { default as FundingPage } from './components/FundingPage';

// Sub-components (if needed separately)
export { default as FundingAnalytics } from './components/FundingAnalytics';
export { default as FundingCalendar } from './components/FundingCalendar';
export { default as FundingForecast } from './components/FundingForecast';
export { default as FundingOpportunityRadar } from './components/FundingOpportunityRadar';
export { default as InvestorLeaderboard } from './components/InvestorLeaderboard';
export { default as LiveFundingFeed } from './components/LiveFundingFeed';
export { default as MarketSentiment } from './components/MarketSentiment';
export { default as NetworkGraph } from './components/NetworkGraph';
export { default as TopStartups } from './components/TopStartups';
export { default as AIHeatmap } from './components/AIHeatmap';
export { default as ResearchReports } from './components/ResearchReports';
export { default as ResearchTerminal } from './components/ResearchTerminal';
export { default as JobsModule } from './components/JobsModule';

// Data & Types
export type {
  Startup,
  Founder,
  Investor,
  LiveFundingFeedItem,
  Job,
  ResearchReport,
  MarketMetrics,
  StartupInvestorNode,
  FundingRadarItem,
  ForecastItem,
  FundingRound,
} from './types';

export {
  MARKET_METRICS,
  STARTUPS,
  FOUNDERS,
  INVESTORS,
  LIVE_FUNDING_FEED,
  JOBS,
  RESEARCH_REPORTS,
  STARTUP_INVESTOR_NETWORK,
  FUNDING_RADAR_DATA,
  FORECAST_DATA,
} from './data';

// Helper Functions
export { getStartupRichData } from './App';
