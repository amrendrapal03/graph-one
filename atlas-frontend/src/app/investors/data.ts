export interface StartupCompetitor {
  name: string;
  valuation: number;
  growth: number;
  position: string;
}

export interface StartupPreset {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  logo: string;
  annualRevenue: number;
  monthlyGrowthRate: number;
  activeCustomers: number;
  burnRate: number;
  fundingRaised: number;
  tam: number;
  valuationMultiple: number;
  confidenceBase: number;
  competitors: StartupCompetitor[];
  opportunities: string[];
  advantages: string[];
  risks: string[];
  exitStrategy: string;
  expectedROI: string;
}

export const STARTUP_PRESETS: StartupPreset[] = [
  {
    id: 'veridian-ai',
    name: 'Veridian AI',
    category: 'Enterprise Automation',
    subcategory: 'Autonomous Workflow Agents',
    description: 'Enterprise agent platform that automates regulated back-office operations across finance, healthcare, and logistics teams.',
    logo: 'AI',
    annualRevenue: 18.4,
    monthlyGrowthRate: 21.8,
    activeCustomers: 1280,
    burnRate: 5.6,
    fundingRaised: 42,
    tam: 86,
    valuationMultiple: 16.5,
    confidenceBase: 92,
    competitors: [
      { name: 'AdeptFlow', valuation: 980, growth: 17.2, position: 'Scaled Peer' },
      { name: 'RelayOps', valuation: 420, growth: 14.8, position: 'Workflow Rival' },
      { name: 'Northstar RPA', valuation: 760, growth: 8.5, position: 'Incumbent' }
    ],
    opportunities: [
      'Expand vertical agent templates for insurance and banking compliance teams',
      'Package usage analytics as a premium governance layer',
      'Partner with systems integrators for enterprise rollout acceleration'
    ],
    advantages: [
      'High retention from embedded workflow memory and approvals',
      'Strong compliance posture for regulated deployments',
      'Usage-based expansion motion across multi-team accounts'
    ],
    risks: [
      'Model orchestration costs could pressure gross margin',
      'Procurement cycles remain long in heavily regulated customers'
    ],
    exitStrategy: 'Strategic acquisition by enterprise software or cloud infrastructure platform.',
    expectedROI: '8.5x to 12.0x projected series A investment multiple.'
  },
  {
    id: 'aether-bio',
    name: 'Aether Bio',
    category: 'Bio-Computing',
    subcategory: 'Protein Simulation Engine',
    description: 'Computational biology company building high-throughput protein design simulations for industrial enzyme and therapeutic discovery.',
    logo: 'BIO',
    annualRevenue: 9.8,
    monthlyGrowthRate: 18.6,
    activeCustomers: 340,
    burnRate: 7.2,
    fundingRaised: 36,
    tam: 64,
    valuationMultiple: 19.2,
    confidenceBase: 88,
    competitors: [
      { name: 'HelixForge', valuation: 730, growth: 15.4, position: 'Bio Platform' },
      { name: 'FoldGrid', valuation: 1120, growth: 12.9, position: 'Research Leader' },
      { name: 'EnzymeOps', valuation: 280, growth: 20.1, position: 'Specialist' }
    ],
    opportunities: [
      'License simulation clusters to pharma discovery programs',
      'Develop proprietary enzyme libraries for climate and materials customers',
      'Convert research pilots into multi-year compute contracts'
    ],
    advantages: [
      'Differentiated wet-lab feedback loop improves model accuracy',
      'Specialized datasets create a defensible research moat'
    ],
    risks: [
      'Scientific validation cycles can delay revenue conversion',
      'Compute intensity requires careful infrastructure planning'
    ],
    exitStrategy: 'Likely strategic sale to pharma, materials science, or AI research infrastructure buyer.',
    expectedROI: '9.0x to 14.0x projected investment multiple.'
  },
  {
    id: 'sentinel-robotics',
    name: 'Sentinel Robotics',
    category: 'Information Tech',
    subcategory: 'Defense Robotics Coordination',
    description: 'Robotics software layer coordinating autonomous inspection, logistics, and security fleets for critical infrastructure operators.',
    logo: 'BOT',
    annualRevenue: 14.2,
    monthlyGrowthRate: 24.5,
    activeCustomers: 180,
    burnRate: 8.4,
    fundingRaised: 58,
    tam: 72,
    valuationMultiple: 17.8,
    confidenceBase: 90,
    competitors: [
      { name: 'GridRover', valuation: 640, growth: 19.8, position: 'Infrastructure Peer' },
      { name: 'Aegis Swarm', valuation: 910, growth: 22.3, position: 'Defense Peer' },
      { name: 'MechaRoute', valuation: 310, growth: 16.5, position: 'Fleet Tooling' }
    ],
    opportunities: [
      'Upsell autonomy modules into existing fleet deployments',
      'Target utilities and ports with high inspection labor costs',
      'Bundle simulation and live operations into one command product'
    ],
    advantages: [
      'Hardware-agnostic orchestration broadens customer compatibility',
      'Operational telemetry improves route and safety models over time'
    ],
    risks: [
      'Field deployments require high-touch onboarding',
      'Defense-adjacent contracts can introduce compliance complexity'
    ],
    exitStrategy: 'Acquisition by industrial automation, defense technology, or infrastructure software platform.',
    expectedROI: '7.5x to 11.5x projected investment multiple.'
  },
  {
    id: 'solaris-fusion',
    name: 'Solaris Fusion',
    category: 'Climate-Tech',
    subcategory: 'Grid Storage Optimization',
    description: 'Climate infrastructure company optimizing distributed storage, demand response, and grid dispatch for renewable-heavy power markets.',
    logo: 'SUN',
    annualRevenue: 12.6,
    monthlyGrowthRate: 16.2,
    activeCustomers: 520,
    burnRate: 6.1,
    fundingRaised: 44,
    tam: 118,
    valuationMultiple: 13.4,
    confidenceBase: 89,
    competitors: [
      { name: 'VoltMesh', valuation: 870, growth: 14.1, position: 'Grid Peer' },
      { name: 'TerraDispatch', valuation: 520, growth: 12.5, position: 'Energy SaaS' },
      { name: 'LoadPilot', valuation: 260, growth: 18.4, position: 'Challenger' }
    ],
    opportunities: [
      'Expand into utility-scale virtual power plant orchestration',
      'Sell forecasting APIs to energy traders and grid operators',
      'Bundle carbon accounting into dispatch recommendations'
    ],
    advantages: [
      'Strong tailwinds from grid modernization budgets',
      'Recurring software revenue attached to operational energy savings'
    ],
    risks: [
      'Utility procurement can be slow and policy dependent',
      'Customer integrations require reliable real-time data feeds'
    ],
    exitStrategy: 'Strategic acquisition by energy software, utility technology, or infrastructure investor-backed platform.',
    expectedROI: '6.0x to 10.0x projected investment multiple.'
  },
  {
    id: 'cipherlane',
    name: 'CipherLane',
    category: 'Cybersecurity',
    subcategory: 'Identity Threat Detection',
    description: 'Cybersecurity platform detecting identity compromise and lateral movement across enterprise SaaS and cloud environments.',
    logo: 'SEC',
    annualRevenue: 21.1,
    monthlyGrowthRate: 13.7,
    activeCustomers: 1460,
    burnRate: 4.9,
    fundingRaised: 51,
    tam: 54,
    valuationMultiple: 12.9,
    confidenceBase: 91,
    competitors: [
      { name: 'TraceVault', valuation: 890, growth: 11.4, position: 'Security Peer' },
      { name: 'KeySignal', valuation: 610, growth: 15.2, position: 'IAM Rival' },
      { name: 'BreachNorth', valuation: 430, growth: 9.7, position: 'Detection Tool' }
    ],
    opportunities: [
      'Attach incident response workflows to detection products',
      'Move upmarket with compliance reporting for security leaders',
      'Launch partner channel through cloud security consultancies'
    ],
    advantages: [
      'Clear budget owner and urgent buyer pain',
      'High-volume telemetry strengthens anomaly detection'
    ],
    risks: [
      'Crowded market requires crisp differentiation',
      'Enterprise security proof-of-concepts may extend sales cycles'
    ],
    exitStrategy: 'Acquisition by cloud security, identity, or endpoint protection platform.',
    expectedROI: '5.5x to 9.0x projected investment multiple.'
  },
  {
    id: 'meshledger',
    name: 'MeshLedger',
    category: 'Information Tech',
    subcategory: 'Decentralized Data Infrastructure',
    description: 'Data infrastructure company providing tamper-evident audit trails and synchronization for distributed enterprise systems.',
    logo: 'NET',
    annualRevenue: 7.4,
    monthlyGrowthRate: 19.9,
    activeCustomers: 290,
    burnRate: 3.8,
    fundingRaised: 19,
    tam: 39,
    valuationMultiple: 14.1,
    confidenceBase: 84,
    competitors: [
      { name: 'LedgerGrid', valuation: 360, growth: 13.8, position: 'Protocol Peer' },
      { name: 'SyncBase', valuation: 210, growth: 16.4, position: 'Database Rival' }
    ],
    opportunities: [
      'Target audit-heavy logistics and supply chain customers',
      'Develop managed cloud deployment for faster adoption',
      'Monetize verification events through usage pricing'
    ],
    advantages: [
      'Differentiated integrity guarantees for distributed records',
      'Lightweight SDK improves developer adoption'
    ],
    risks: [
      'Infrastructure buyers may defer non-critical migrations',
      'Category education adds friction to early sales'
    ],
    exitStrategy: 'Potential acquisition by database, cloud, or compliance infrastructure vendor.',
    expectedROI: '5.0x to 8.5x projected investment multiple.'
  },
  {
    id: 'orbital-systems',
    name: 'Orbital Systems',
    category: 'SpaceTech',
    subcategory: 'Autonomous Satellite Operations',
    description: 'Space operations software company automating satellite tasking, anomaly detection, and ground-station scheduling for commercial constellations.',
    logo: 'ORB',
    annualRevenue: 10.9,
    monthlyGrowthRate: 22.4,
    activeCustomers: 165,
    burnRate: 6.7,
    fundingRaised: 33,
    tam: 47,
    valuationMultiple: 15.6,
    confidenceBase: 87,
    competitors: [
      { name: 'SkyRelay', valuation: 510, growth: 18.6, position: 'Constellation Peer' },
      { name: 'GroundGrid', valuation: 295, growth: 13.9, position: 'Ground Ops Rival' },
      { name: 'VectorFlight', valuation: 420, growth: 16.8, position: 'Mission Software' }
    ],
    opportunities: [
      'Bundle autonomous task planning with ground-station marketplace access',
      'Expand into defense-adjacent monitoring workflows',
      'Offer predictive maintenance modules for satellite operators'
    ],
    advantages: [
      'Mission-critical workflow position creates durable usage',
      'Operational data loops improve anomaly detection accuracy'
    ],
    risks: [
      'Customer concentration can be high in early constellation markets',
      'Regulatory and launch delays can slow deployment timelines'
    ],
    exitStrategy: 'Strategic acquisition by aerospace software, defense technology, or satellite infrastructure platform.',
    expectedROI: '6.5x to 10.5x projected investment multiple.'
  }
];
