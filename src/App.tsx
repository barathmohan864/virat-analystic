import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar, type NavTab } from './components/Navbar';
import { HomeDashboard } from './components/HomeDashboard';
import { IplAnalysis } from './components/IplAnalysis';
import { BowlerAnalysis } from './components/BowlerAnalysis';
import { TrophyCabinet } from './components/TrophyCabinet';
import { exportSeasonsCsv } from './data/kohliData';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [selectedSeason, setSelectedSeason] = useState<number>(2016);

  const handleInspectSeason = (season: number) => {
    setSelectedSeason(season);
    setActiveTab('ipl');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F5F5F4]">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="mx-auto max-w-[1400px] px-5 py-8 sm:px-8 sm:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'overview' && (
              <HomeDashboard
                onNavigate={setActiveTab}
                onInspectSeason={handleInspectSeason}
              />
            )}
            {activeTab === 'ipl' && (
              <IplAnalysis
                selectedSeason={selectedSeason}
                onSelectSeason={setSelectedSeason}
              />
            )}
            {activeTab === 'bowlers' && <BowlerAnalysis />}
            {activeTab === 'trophies' && <TrophyCabinet />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="mt-16 border-t border-white/[0.08] bg-[#070709]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-5 py-7 text-xs text-[#71717A] sm:flex-row sm:items-center sm:px-8">
          <div>
            <span className="font-display text-sm font-semibold tracking-wider text-[#F5F5F4]">
              KOHLI <span className="text-[#DC2626]">18</span>
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Virat Kohli Cricket Analytics &amp; Trophy Archive (2008–2026)</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setActiveTab('overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#F5F5F4] transition-colors cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('ipl');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#F5F5F4] transition-colors cursor-pointer"
            >
              IPL Analysis
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('bowlers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#F5F5F4] transition-colors cursor-pointer"
            >
              Bowler Matchups
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('trophies');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#F5F5F4] transition-colors cursor-pointer"
            >
              Trophy Cabinet
            </button>
            <button
              type="button"
              onClick={exportSeasonsCsv}
              className="text-[#D4AF37] hover:text-[#F5F5F4] transition-colors cursor-pointer"
            >
              Download CSV
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
