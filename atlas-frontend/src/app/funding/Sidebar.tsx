import { 
  Home, 
  TrendingUp, 
  Users, 
  ShieldAlert, 
  Briefcase, 
  BookOpen, 
  Lock, 
  Settings, 
  HelpCircle, 
  Sparkles, 
  Search,
  CheckCircle,
  FolderLock,
  X,
  Coins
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
  const primaryNavigation = [
    { id: 'home', name: 'Home / Market', icon: Home },
    { id: 'funding', name: 'Funding Hub', icon: Coins, href: '/funding' },
    { id: 'startups', name: 'Startups', icon: TrendingUp },
    { id: 'founders', name: 'Founders', icon: Users },
    { id: 'investors', name: 'Investors', icon: Sparkles },
    { id: 'jobs', name: 'Jobs', icon: Briefcase },
    { id: 'research', name: 'Research', icon: BookOpen },
  ];

  const utilityNavigation = [
    { id: 'vault', name: 'My Private Vault', icon: FolderLock, badge: isVaultUnlocked ? 'Decrypted' : 'Locked' },
    { id: 'settings', name: 'Settings', icon: Settings },
    { id: 'help', name: 'Help & Support', icon: HelpCircle },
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
        className={`w-64 bg-white border-r border-gray-100 flex flex-col h-screen select-none
          fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out
          md:sticky md:top-0 md:z-auto md:transform-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-gray-50 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#ff3b4e] rounded-lg flex items-center justify-center text-white font-display font-black text-xl shadow-sm shadow-red-200">
              G
            </div>
            <div>
              <h1 className="font-display font-bold text-gray-900 leading-tight">GraphOne</h1>
              <p className="text-[10px] text-gray-400 font-medium tracking-widest uppercase">Intelligence</p>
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

      {/* Primary Navigation */}
      <div className="flex-1 px-4 py-6 space-y-7 overflow-y-auto">
        <div>
          <p className="px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Platform</p>
          <nav className="space-y-1">
            {primaryNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  id={`nav-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-[#ff3b4e]/5 text-[#ff3b4e] border-l-2 border-[#ff3b4e] pl-2.5' 
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#ff3b4e]' : 'text-gray-400'}`} />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Workspace Portfolio */}
        <div>
          <p className="px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Secure Workspace</p>
          <nav className="space-y-1">
            {utilityNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  id={`nav-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-[#ff3b4e]/5 text-[#ff3b4e] border-l-2 border-[#ff3b4e] pl-2.5' 
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#ff3b4e]' : 'text-gray-400'}`} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider ${
                      isVaultUnlocked 
                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                        : 'bg-amber-50 text-amber-600 border border-amber-100'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Upgrade Pro Banner Card */}
      <div className="p-4 border-t border-gray-50 bg-gray-50/50 m-4 rounded-xl border">
        <div className="flex items-start gap-2.5">
          <div className="p-1.5 bg-[#ff3b4e]/10 text-[#ff3b4e] rounded-lg">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-gray-900">Unlock More API Power</h4>
            <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">Get advanced filters, CSV export, and model predictions.</p>
          </div>
        </div>
        <button 
          id="btn-upgrade-sidebar"
          onClick={onUpgradeClick}
          className="w-full mt-3 bg-[#ff3b4e] hover:bg-[#e02d3e] text-white text-xs font-medium py-2 px-3 rounded-lg shadow-sm font-display transition-colors"
        >
          Upgrade Now
        </button>
      </div>
    </aside>
    </>
  );
}
