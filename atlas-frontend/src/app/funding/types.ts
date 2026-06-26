/**
 * Core Data Models for GraphOne
 */

export interface Startup {
  id: string;
  name: string;
  logo: string; // Tailwind color or emoji
  logoUrl?: string;
  website: string;
  description: string;
  headquarters: string;
  foundingYear: number;
  employeeCount: number;
  fundingRaised: number; // in Millions USD
  valuation: number; // in Millions USD
  category: string;
  subcategory: string;
  fundingScore: number;       // e.g. 94/100
  growthScore: number;        // e.g. 88/100
  investorConfidence: 'High' | 'Medium' | 'Low';
  founders: string[];         // Founder IDs
  investors: string[];        // Investor names
  fundingHistory: FundingRound[];
  monitoredEndpoints?: number; // Total network API connections tracked
  coreTechStack?: string[];    // Developer foundation stack
  monthlyActiveUsers?: string; // MAU rating
  talentMigrationIndex?: string; // High-velocity talent index
  revenueGrowthMetric?: string; // YoY ARR metrics
  open_job_count?: number;
}

export interface Founder {
  id: string;
  name: string;
  photo: string; // Avatar URL/placeholder
  bio: string;
  education: string;
  previousCompanies: string[];
  currentStartup: string;
  linkedin: string;
  twitter: string;
  investments: string[];
}

export interface Investor {
  id: string;
  name: string;
  fund: string;
  focus: string[];
  portfolioSize: number;
  totalInvestments: string; // e.g., "$12.4B"
  activeDeals: number;
  recentInvestments: string[];
  website: string;
  logo: string;
}

export interface FundingRound {
  stage: string; // Seed, Series A, Series B, etc.
  amount: number; // in Millions USD
  date: string;
  leadInvestors: string[];
}

export interface LiveFundingFeedItem {
  id: string;
  company: string;
  category: string;
  amount: number; // in Millions USD
  stage: string; // Series A, Series E, etc.
  date: string;
  leadInvestor: string;
  timestamp: string; // formatted absolute time or time-ago
}

export interface Job {
  id: string;
  title: string;
  company: string;
  salary: string;
  location: string;
  remote: boolean;
  applyUrl: string;
  experienceRequired: string;
  category: string;
  stack?: string[];
  equity?: string;
  perks?: string[];
  backedBy?: string;
  responsibilities?: string[];
  postedDate?: string;
}

export interface ResearchReport {
  id: string;
  title: string;
  description: string;
  downloadCount: number;
  publishedDate: string;
  readTime: string;
}

export interface MarketMetrics {
  fundedThisWeek: string;
  newFundingRounds: number;
  newInvestors: number;
  newStartupsAdded: number;
  totalFundingTracked: string;
}

export interface StartupInvestorNode {
  startupName: string;
  investors: { name: string; type: string }[];
}

export interface FundingRadarItem {
  company: string;
  stage: 'Recently Funded' | 'Seeking Investment' | 'Seed Stage' | 'Series A' | 'Series B' | 'IPO Ready';
  amount?: number; // in Millions
  probabilityPercent: number;
  confidence: 'High' | 'Medium' | 'Speculative';
}

export interface ForecastItem {
  rank: number;
  company: string;
  category: string;
  probability: number; // Percentage
  estimatedTimeline: string;
  targetAmount: number; // in Millions
}

/**
 * User Encrypted Portfolio & Balance Data
 */
export interface SecurePortfolioData {
  userBalance: number; // Live tracking balance in USD
  committedCapital: number; // Live tracking committed in USD
  activeInvestmentsCount: number;
  monthlyReturnRate: number; // e.g. 1.25 meaning +1.25%
  isLocked: boolean;
  encrytedPayload: string; // Raw encrypted text (passcode-derived)
  privateNotes: string; // User private strategy notes
  customInvestmentLogs: CustomInvestment[];
}

export interface CustomInvestment {
  id: string;
  startupName: string;
  stage: string;
  checkSize: number; // check-size in USD
  purchasePricePerShare: number;
  notes: string;
  date: string;
}
