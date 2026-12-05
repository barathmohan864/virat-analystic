import { ArrowRight } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ASSETS,
  CAREER_TOTALS,
  IPL_SEASONS,
  PACE_VS_SPIN_SUMMARY,
  PLAYER_PROFILE,
  TROPHIES,
} from '../data/kohliData';
import type { NavTab } from './Navbar';
import { ResilientImage } from './ResilientImage';

interface HomeDashboardProps {
  onNavigate: (tab: NavTab) => void;
  onInspectSeason: (season: number) => void;
}

interface KpiItem {
  label: string;
  value: string;
  detail: string;
  tone?: 'crimson' | 'gold' | 'neutral';
}

export function HomeDashboard({ onNavigate, onInspectSeason }: HomeDashboardProps) {
  const kpis: KpiItem[] = [
    {
      label: 'Total IPL Runs',
      value: CAREER_TOTALS.runs.toLocaleString(),
      detail: 'All-time IPL leader',
      tone: 'crimson',
    },
    {
      label: 'Total Matches',
      value: String(CAREER_TOTALS.matches),
      detail: '2008–2026 · 19 seasons',
    },
    {
      label: 'Total Innings',
      value: String(CAREER_TOTALS.innings),
      detail: `${CAREER_TOTALS.notOuts} not-outs`,
    },
    {
      label: 'Batting Average',
      value: CAREER_TOTALS.average.toFixed(2),
      detail: 'Peak 81.08 in 2016',
    },
    {
      label: 'Strike Rate',
      value: CAREER_TOTALS.strikeRate.toFixed(2),
      detail: `${CAREER_TOTALS.ballsFaced.toLocaleString()} balls faced`,
    },
    {
      label: 'Centuries / Fifties',
      value: `${CAREER_TOTALS.centuries} / ${CAREER_TOTALS.fifties}`,
      detail: 'Most IPL hundreds ever',
      tone: 'gold',
    },
    {
      label: 'Total Fours',
      value: CAREER_TOTALS.fours.toLocaleString(),
      detail: `${(CAREER_TOTALS.fours * 4).toLocaleString()} runs in 4s`,
    },
    {
      label: 'Total Sixes',
      value: CAREER_TOTALS.sixes.toLocaleString(),
      detail: `${(CAREER_TOTALS.sixes * 6).toLocaleString()} runs in 6s`,
    },
    {
      label: 'Highest Score',
      value: CAREER_TOTALS.highestScore,
      detail: 'vs RR (2024) · 113 vs KXIP',
    },
    {
      label: 'Orange Cap Awards',
      value: String(CAREER_TOTALS.orangeCaps),
      detail: '2016 (973) · 2024 (741)',
      tone: 'gold',
    },
    {
      label: 'Total Major Trophies',
      value: String(TROPHIES.length),
      detail: '8 India · 2 IPL titles',
      tone: 'gold',
    },
    {
      label: 'Total Boundaries',
      value: CAREER_TOTALS.boundaries.toLocaleString(),
      detail: `${((CAREER_TOTALS.boundaryRuns / CAREER_TOTALS.runs) * 100).toFixed(1)}% of total runs`,
      tone: 'crimson',
    },
  ];

  const featuredTrophies = [
    TROPHIES.find((t) => t.id === 'ipl-2026')!,
    TROPHIES.find((t) => t.id === 'ipl-2025')!,
    TROPHIES.find((t) => t.id === 'ct-2025')!,
    TROPHIES.find((t) => t.id === 't20-wc-2024')!,
  ];

  const paceShare = Math.round(
    (PACE_VS_SPIN_SUMMARY.pace.runs / CAREER_TOTALS.runs) * 100
  );
  const spinShare = 100 - paceShare;

  return (
    <div className="space-y-12">
      {/* Hero 2-Column Split (items-stretch for balanced desktop rhythm) */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0E0E12] p-7 sm:p-10 lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D4AF37]">
              Jersey #18 · Royal Challengers Bengaluru · India
            </p>
            <h1 className="font-display mt-3 text-balance text-5xl font-bold leading-[0.95] tracking-tight text-[#F5F5F4] sm:text-6xl lg:text-7xl">
              Virat Kohli
            </h1>
            <p className="mt-2 font-display text-xl font-medium tracking-wide text-[#A1A1AA] sm:text-2xl">
              Complete Cricket Analytics &amp; Trophy Archive
            </p>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#A1A1AA]">
              {PLAYER_PROFILE.bio}
            </p>
          </div>

          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-white/[0.08] py-3.5 text-xs text-[#A1A1AA]">
              <span className="text-[#F5F5F4] font-medium">{PLAYER_PROFILE.battingStyle}</span>
              <span aria-hidden="true">·</span>
              <span>{PLAYER_PROFILE.born}</span>
              <span aria-hidden="true">·</span>
              <span>IPL Debut {PLAYER_PROFILE.iplDebut}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('ipl')}
                className="inline-flex items-center gap-2 rounded-md bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore IPL Analysis
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('trophies')}
                className="inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/40 px-5 py-2.5 text-sm font-semibold text-[#F0C95C] transition-colors duration-150 hover:bg-[#D4AF37]/10 whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Trophy Cabinet
              </button>
            </div>
          </div>
        </div>

        {/* Hero Visual Portrait Card */}
        <div className="relative flex min-h-[380px] items-end justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090D] pt-6 lg:col-span-5">
          {/* Subtle crimson and gold studio rim lighting backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(220,38,38,0.34),rgba(212,175,55,0.10)_42%,#09090D_78%)]"
          />
          <ResilientImage
            src={ASSETS.heroPortrait}
            alt="Virat Kohli wearing the Royal Challengers Bengaluru IPL jersey"
            fallbackTitle="Virat Kohli · #18"
            accent="crimson"
            className="relative z-10 h-full max-h-[430px] w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.75)]"
          />
          {/* Measured bottom contrast scrim for metadata readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#070709] via-[#070709]/85 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 z-30 p-6 sm:p-7">
            <div className="flex items-end justify-between gap-4 border-t border-white/[0.14] pt-4">
              <div>
                <p className="text-xs text-[#D4AF37]">Active IPL Legacy</p>
                <p className="font-display mt-0.5 text-2xl font-bold text-[#F5F5F4]">
                  {PLAYER_PROFILE.seasonsActive}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#A1A1AA]">Single-Season Record</p>
                <p className="font-mono-num mt-0.5 text-xl font-semibold text-[#F5F5F4]">
                  973 <span className="text-xs font-normal text-[#D4AF37]">(2016)</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 12-Metric IPL & Career KPI Strip */}
      <section aria-labelledby="kpi-heading">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="kpi-heading"
            className="font-display text-2xl font-semibold tracking-wide text-[#F5F5F4]"
          >
            Career Snapshot
          </h2>
          <p className="text-xs text-[#71717A]">
            IPL 2008–2026 &amp; Major International Silverware
          </p>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3 lg:grid-cols-6">
          {kpis.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between bg-[#0E0E12] p-5 transition-colors duration-150 hover:bg-[#14141A]"
            >
              <span className="text-xs font-medium text-[#A1A1AA]">
                {item.label}
              </span>
              <span
                className={`font-mono-num mt-2.5 text-2xl font-semibold tracking-tight sm:text-[26px] ${
                  item.tone === 'crimson'
                    ? 'text-[#EF4444]'
                    : item.tone === 'gold'
                      ? 'text-[#F0C95C]'
                      : 'text-[#F5F5F4]'
                }`}
              >
                {item.value}
              </span>
              <span className="mt-1.5 text-[11px] text-[#71717A]">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Trajectory + Pace vs Spin Split */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-white/[0.08] bg-[#0E0E12] p-6 lg:col-span-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
                IPL Runs Trajectory (2008–2026)
              </h2>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">
                Click any season label below or jump into full batting analysis for match-by-match splits.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ipl')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0C95C] hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Full Batting Analysis
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={IPL_SEASONS}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
                onClick={(state) => {
                  if (state && state.activeLabel) {
                    const yr = Number(state.activeLabel);
                    if (!Number.isNaN(yr)) onInspectSeason(yr);
                  }
                }}
              >
                <defs>
                  <linearGradient id="kohliRunsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.45} />
                    <stop offset="65%" stopColor="#D4AF37" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#0E0E12" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="season"
                  stroke="#71717A"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#71717A"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 1050]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111116',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F5F5F4',
                  }}
                  formatter={(value) => [`${Number(value).toLocaleString()} runs`, 'Runs']}
                  labelFormatter={(label) => {
                    const row = IPL_SEASONS.find((s) => s.season === Number(label));
                    const suffix = row?.orangeCap
                      ? ' · Orange Cap'
                      : row?.champion
                        ? ' · IPL Champion'
                        : '';
                    return `IPL ${label}${suffix}`;
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="runs"
                  stroke="#EF4444"
                  strokeWidth={2.2}
                  fill="url(#kohliRunsGrad)"
                  activeDot={{ r: 5, fill: '#D4AF37', stroke: '#070709', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pace vs Spin Split Summary */}
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0E0E12] p-6 lg:col-span-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
              Pace vs Spin Split
            </h2>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              All-time IPL run distribution across 6,926 deliveries faced.
            </p>

            {/* Proportional Bar */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-xs font-mono-num">
                <span className="text-[#EF4444] font-medium">Pace · {paceShare}%</span>
                <span className="text-[#F0C95C] font-medium">Spin · {spinShare}%</span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-sm bg-[#1B1B23]">
                <div
                  className="bg-[#DC2626] transition-all duration-300"
                  style={{ width: `${paceShare}%` }}
                />
                <div
                  className="bg-[#D4AF37] transition-all duration-300"
                  style={{ width: `${spinShare}%` }}
                />
              </div>
            </div>

            <div className="mt-6 divide-y divide-white/[0.08]">
              <div className="flex items-center justify-between py-3.5">
                <div>
                  <p className="text-sm font-medium text-[#F5F5F4]">Against Pace</p>
                  <p className="text-xs text-[#71717A]">
                    {PACE_VS_SPIN_SUMMARY.pace.balls.toLocaleString()} balls · {PACE_VS_SPIN_SUMMARY.pace.dismissals} outs
                  </p>
                </div>
                <div className="text-right font-mono-num">
                  <p className="text-base font-semibold text-[#F5F5F4]">
                    {PACE_VS_SPIN_SUMMARY.pace.runs.toLocaleString()}
                  </p>
                  <p className="text-xs text-[#EF4444]">
                    SR {PACE_VS_SPIN_SUMMARY.pace.strikeRate} · Avg {PACE_VS_SPIN_SUMMARY.pace.average}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between py-3.5">
                <div>
                  <p className="text-sm font-medium text-[#F5F5F4]">Against Spin</p>
                  <p className="text-xs text-[#71717A]">
                    {PACE_VS_SPIN_SUMMARY.spin.balls.toLocaleString()} balls · {PACE_VS_SPIN_SUMMARY.spin.dismissals} outs
                  </p>
                </div>
                <div className="text-right font-mono-num">
                  <p className="text-base font-semibold text-[#F5F5F4]">
                    {PACE_VS_SPIN_SUMMARY.spin.runs.toLocaleString()}
                  </p>
                  <p className="text-xs text-[#F0C95C]">
                    SR {PACE_VS_SPIN_SUMMARY.spin.strikeRate} · Avg {PACE_VS_SPIN_SUMMARY.spin.average}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('bowlers')}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/[0.12] bg-[#14141A] px-4 py-2.5 text-xs font-semibold text-[#F5F5F4] transition-colors hover:border-[#DC2626]/60 hover:bg-[#1B1B23] cursor-pointer"
          >
            Compare All 8 Bowling Styles
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Featured Silverware Preview */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
              Recent Championship Trophies
            </h2>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              8 international trophies with India · 2 back-to-back IPL titles with Royal Challengers Bengaluru
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('trophies')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0C95C] hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Full Trophy Cabinet (10)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTrophies.map((trophy) => (
            <button
              key={trophy.id}
              type="button"
              onClick={() => onNavigate('trophies')}
              className="group overflow-hidden rounded-xl border border-white/[0.08] bg-[#0E0E12] text-left transition-colors duration-150 hover:border-[#D4AF37]/45 cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-black">
                <ResilientImage
                  src={trophy.image}
                  alt={`${trophy.title} ${trophy.year} trophy`}
                  fallbackTitle={`${trophy.title} ${trophy.year}`}
                  accent={trophy.accent}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-transparent to-transparent"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-mono-num text-[#D4AF37]">
                  {trophy.year} · {trophy.format}
                </p>
                <h3 className="mt-1.5 text-sm font-semibold leading-snug text-[#F5F5F4] group-hover:text-[#F0C95C] transition-colors">
                  {trophy.title}
                </h3>
                <p className="mt-1 text-xs text-[#71717A] line-clamp-2">
                  {trophy.kohliFinalContribution}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
