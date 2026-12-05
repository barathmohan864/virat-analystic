import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { TROPHIES, type TrophyItem } from '../data/kohliData';
import { ResilientImage } from './ResilientImage';

type TrophyFilter = 'all' | 'india' | 'rcb';

export function TrophyCabinet() {
  const [filter, setFilter] = useState<TrophyFilter>('all');
  const [activeTrophy, setActiveTrophy] = useState<TrophyItem | null>(null);

  useEffect(() => {
    if (!activeTrophy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveTrophy(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTrophy]);

  const indiaTrophies = TROPHIES.filter((t) => t.category === 'India International');
  const rcbTrophies = TROPHIES.filter((t) => t.category === 'Royal Challengers Bengaluru');

  const showIndia = filter === 'all' || filter === 'india';
  const showRcb = filter === 'all' || filter === 'rcb';

  const renderCard = (trophy: TrophyItem, index: number) => (
    <button
      key={trophy.id}
      type="button"
      onClick={() => setActiveTrophy(trophy)}
      className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0E0E12] text-left transition-colors duration-150 hover:border-[#D4AF37]/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
        <ResilientImage
          src={trophy.image}
          alt={`${trophy.title} ${trophy.year}`}
          fallbackTitle={`${trophy.title} · ${trophy.year}`}
          accent={trophy.accent}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-[#0E0E12]/20 to-transparent"
        />
        <span className="font-mono-num absolute right-3.5 top-3 text-xs font-semibold tracking-wider text-[#F0C95C] drop-shadow">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p
            className={`text-xs font-mono-num font-medium ${
              trophy.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#D4AF37]'
            }`}
          >
            {trophy.year} · {trophy.format} · {trophy.role}
          </p>
          <h3 className="font-display mt-1.5 text-2xl font-semibold leading-tight text-[#F5F5F4] group-hover:text-[#F0C95C] transition-colors">
            {trophy.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
            {trophy.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3.5 text-[11px] text-[#71717A]">
          <span className="truncate pr-2">{trophy.venue}</span>
          <span className="font-medium text-[#F5F5F4] whitespace-nowrap shrink-0 group-hover:text-[#D4AF37]">
            Match details →
          </span>
        </div>
      </div>
    </button>
  );

  return (
    <div className="space-y-12">
      {/* Header + Filter Controls */}
      <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#D4AF37]">
            10 Major Championships · 2008–2026
          </p>
          <h1 className="font-display mt-1 text-4xl font-bold tracking-tight text-[#F5F5F4] sm:text-5xl">
            Trophy Cabinet
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#A1A1AA]">
            Every major ICC, Asia Cup, and Indian Premier League championship won by Virat Kohli across his international career with India and franchise legacy with Royal Challengers Bengaluru.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0E0E12] p-1"
          role="group"
          aria-label="Filter trophies"
        >
          {(
            [
              ['all', `All Trophies (${TROPHIES.length})`],
              ['india', `India (${indiaTrophies.length})`],
              ['rcb', `RCB IPL (${rcbTrophies.length})`],
            ] as Array<[TrophyFilter, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === id
                  ? 'bg-[#DC2626] text-white'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Silverware Summary Bar */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4">
        {[
          { label: 'Total Major Trophies', value: '10', sub: 'Complete white-ball cabinet', tone: 'gold' },
          { label: 'ICC Senior & U-19', value: '5', sub: '2008 · 2011 · 2013 · 2024 · 2025', tone: 'gold' },
          { label: 'Asia Cup Titles', value: '3', sub: '2010 · 2016 · 2023', tone: 'neutral' },
          { label: 'IPL Championships', value: '2', sub: '2025 · 2026 (Back-to-Back)', tone: 'crimson' },
        ].map((item) => (
          <div key={item.label} className="bg-[#0E0E12] p-5">
            <p className="text-xs text-[#A1A1AA]">{item.label}</p>
            <p
              className={`font-mono-num mt-2 text-3xl font-semibold ${
                item.tone === 'gold'
                  ? 'text-[#F0C95C]'
                  : item.tone === 'crimson'
                    ? 'text-[#EF4444]'
                    : 'text-[#F5F5F4]'
              }`}
            >
              {item.value}
            </p>
            <p className="mt-1 text-[11px] text-[#71717A]">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* International Trophies with India */}
      {showIndia && (
        <section aria-labelledby="india-trophies-heading">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="india-trophies-heading"
              className="font-display text-3xl font-semibold text-[#F5F5F4]"
            >
              International Trophies with India
            </h2>
            <span className="text-xs font-mono-num text-[#D4AF37]">
              8 Titles · 5 ICC · 3 Asia Cup
            </span>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {indiaTrophies.map((t, i) => renderCard(t, i))}
          </div>
        </section>
      )}

      {/* IPL Trophies with Royal Challengers Bengaluru */}
      {showRcb && (
        <section aria-labelledby="rcb-trophies-heading">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="rcb-trophies-heading"
              className="font-display text-3xl font-semibold text-[#F5F5F4]"
            >
              IPL Trophies with Royal Challengers Bengaluru
            </h2>
            <span className="text-xs font-mono-num text-[#EF4444]">
              2 Titles · 2025 &amp; 2026 Champions
            </span>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {rcbTrophies.map((t, i) => renderCard(t, i))}
          </div>
        </section>
      )}

      {/* Trophy Detail Modal */}
      {activeTrophy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="trophy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveTrophy(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-white/[0.14] bg-[#0E0E12]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-black">
              <ResilientImage
                src={activeTrophy.image}
                alt={`${activeTrophy.title} ${activeTrophy.year}`}
                fallbackTitle={activeTrophy.title}
                accent={activeTrophy.accent}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-[#0E0E12]/35 to-transparent"
              />
              <button
                type="button"
                onClick={() => setActiveTrophy(null)}
                aria-label="Close trophy details"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.18] bg-black/70 text-[#F5F5F4] transition-colors hover:bg-[#DC2626] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p
                  className={`text-xs font-mono-num font-medium ${
                    activeTrophy.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#D4AF37]'
                  }`}
                >
                  {activeTrophy.category} · {activeTrophy.year} · {activeTrophy.format}
                </p>
                <h3
                  id="trophy-modal-title"
                  className="font-display mt-1 text-3xl font-bold text-[#F5F5F4] sm:text-4xl"
                >
                  {activeTrophy.title}
                </h3>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <p className="text-sm leading-relaxed text-[#D4D4D8]">
                {activeTrophy.description}
              </p>

              <dl className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] text-[#71717A]">Final Venue</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#F5F5F4]">
                    {activeTrophy.venue}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#71717A]">Final Result</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#F5F5F4]">
                    vs {activeTrophy.opponent} · {activeTrophy.result}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#71717A]">Tournament Output</dt>
                  <dd className="mt-0.5 font-mono-num text-sm font-semibold text-[#F0C95C]">
                    {activeTrophy.kohliTournamentRuns}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#71717A]">Final Contribution</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#F5F5F4]">
                    {activeTrophy.kohliFinalContribution}
                  </dd>
                </div>
              </dl>

              <div className="flex justify-end border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => setActiveTrophy(null)}
                  className="rounded-md bg-[#1B1B23] px-4 py-2 text-xs font-semibold text-[#F5F5F4] transition-colors hover:bg-[#DC2626] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
