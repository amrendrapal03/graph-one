import { 
  Home, 
  Building2, 
  Users, 
  Globe, 
  DollarSign, 
  Newspaper, 
  Briefcase, 
  Compass, 
  FileText, 
  Bell,
  Lock,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onUpgradeClick: () => void;
  isVaultUnlocked: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onUpgradeClick, isVaultUnlocked, isOpen = false, onClose }: SidebarProps) {
  const navigationItems = [
    { id: 'home', name: 'Home', icon: Home },
    { id: 'startups', name: 'Companies', icon: Building2 },
    { id: 'investors', name: 'Investors', icon: Users },
    { id: 'products', name: 'Products', icon: Globe },
    { id: 'funding', name: 'Funding', icon: DollarSign },
    { id: 'news', name: 'News', icon: Newspaper },
    { id: 'jobs', name: 'Jobs', icon: Briefcase },
    { id: 'research', name: 'Research', icon: Compass },
    { id: 'reports', name: 'Reports', icon: FileText },
    { id: 'alerts', name: 'Alerts', icon: Bell }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 md:hidden transition-opacity"
        />
      )}

      <aside 
        id="graphone-sidebar" 
        className={`w-64 bg-white border-r border-gray-100/80 flex flex-col h-screen select-none
          fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out
          md:sticky md:top-0 md:z-auto md:transform-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Brand Header block matching the screenshot */}
        <div className="pt-8 pb-5 px-7 flex items-center justify-between gap-3 text-left">
          <div className="flex items-center gap-3.5">
            {/* Red custom geometric "A" outline logo */}
            <svg viewBox="0 0 100 100" fill="none" className="w-10 h-10 text-[#ff3b4e] shrink-0" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M50 12 L15 88" />
              <path d="M50 12 L85 88" strokeWidth="8" />
              <path d="M32 60 L68 60" strokeWidth="8" />
              <path d="M15 88 H28" strokeWidth="8" />
              <path d="M72 88 H85" strokeWidth="8" />
            </svg>
            <div>
              <h1 className="font-sans font-black text-2xl text-slate-900 tracking-tight leading-none">GraphOne</h1>
            </div>
          </div>
          {onClose && (
            <button 
              onClick={onClose}
              className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 md:hidden transition-colors"
              aria-label="Close navigation"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Clean, spacing-filled Navigation Menu List */}
        <div className="flex-1 px-5 py-4 overflow-y-auto space-y-1.5 scrollbar-thin">
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  id={`nav-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-sm transition-all duration-200 select-none ${
                    isActive 
                      ? 'bg-[#ff3b4e]/5 text-[#ff3b4e] font-sans font-bold' 
                      : 'text-slate-800 hover:bg-gray-50 hover:text-gray-900 font-sans font-medium'
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#ff3b4e]' : 'text-slate-800/80'}`} strokeWidth={isActive ? 2.4 : 1.9} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Dynamic vault status & Upgrade banner beautifully aligned */}
        <div className="p-4 border-t border-gray-150/60 bg-gray-50/40">
          <div className="flex items-center justify-between text-[11px] font-sans px-2 mb-3">
            <span className="text-gray-400 font-semibold uppercase">Security Ledger</span>
            <span className={`px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
              isVaultUnlocked 
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                : 'bg-amber-50 text-amber-600 border border-amber-100'
            }`}>
              {isVaultUnlocked ? 'Decrypted' : 'Encrypted'}
            </span>
          </div>

          <button 
            id="btn-upgrade-sidebar"
            onClick={onUpgradeClick}
            className="w-full bg-[#ff3b4e] hover:bg-[#e02d3e] text-white text-xs font-bold py-2.5 px-3 rounded-xl shadow-xs font-display transition-colors flex items-center justify-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5" /> Unlock Premium APIs
          </button>
        </div>
      </aside>
    </>
  );
}
