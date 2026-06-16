/**
 * GraphOne Funding Module - Exportable Module for Integration
 * Export all components, types, and data needed for integration into main repo
 */

// Main Component
export { default as FundingPage } from './FundingPage';

// Sub-components (if needed separately)
export { default as FundingAnalytics } from './FundingAnalytics';
export { default as FundingCalendar } from './FundingCalendar';
export { default as FundingForecast } from './FundingForecast';
export { default as FundingOpportunityRadar } from './FundingOpportunityRadar';
export { default as InvestorLeaderboard } from './InvestorLeaderboard';
export { default as LiveFundingFeed } from './LiveFundingFeed';
export { default as MarketSentiment } from './MarketSentiment';
export { default as NetworkGraph } from './NetworkGraph';

// Data & Types
export type {
  Startup,
  Investor,
  LiveFundingFeedItem,
  MarketMetrics,
  StartupInvestorNode,
  FundingRadarItem,
  ForecastItem,
  FundingRound,
} from './types';

export {
  MARKET_METRICS,
  STARTUPS,
  INVESTORS,
  LIVE_FUNDING_FEED,
} from './data';
