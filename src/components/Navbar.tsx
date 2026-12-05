import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { exportSeasonsCsv } from '../data/kohliData';

export type NavTab = 'overview' | 'ipl' | 'bowlers' | 'trophies';

interface NavbarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'ipl', label: 'IPL Analysis' },
  { id: 'bowlers', label: 'Bowler Matchups' },
  { id: 'trophies', label: 'Trophy Cabinet' },
];

export function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (tab: NavTab) => {
    onTabChange(tab);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#070709]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="font-display text-2xl font-bold tracking-[0.06em] text-[#F5F5F4] transition-colors hover:text-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          KOHLI <span className="text-[#DC2626]">18</span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? 'text-[#F5F5F4]'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#D4AF37]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={exportSeasonsCsv}
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={2} />
            Export CSV
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/[0.1] text-[#F5F5F4] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0B0B0F] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex h-11 items-center justify-between rounded-md px-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#DC2626]/15 text-[#F5F5F4]'
                      : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#F5F5F4]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono-num text-[#D4AF37]">Active</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                exportSeasonsCsv();
                setMobileOpen(false);
              }}
              className="mt-3 flex h-11 items-center justify-center gap-2 rounded-md bg-[#DC2626] px-4 text-sm font-semibold text-white hover:bg-[#B91C1C] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Export Career CSV
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
