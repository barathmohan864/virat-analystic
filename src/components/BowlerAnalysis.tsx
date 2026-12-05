import { useMemo, useState } from 'react';
import { ArrowUpDown, Check, Search, X } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BOWLER_TYPE_STATS,
  INDIVIDUAL_BOWLERS,
  type BowlingGroup,
  type IndividualBowlerStat,
} from '../data/kohliData';

type GroupFilter = 'All' | BowlingGroup;
type CategoryMetric = 'runs' | 'strikeRate' | 'average' | 'dismissals';
type BowlerSortKey = 'runs' | 'balls' | 'fours' | 'sixes' | 'strikeRate' | 'dismissals' | 'average';

const METRIC_LABELS: Record<CategoryMetric, string> = {
  runs: 'Total Runs',
  strikeRate: 'Strike Rate',
  average: 'Batting Average',
  dismissals: 'Dismissals',
};

export function BowlerAnalysis() {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('All');
  const [activeMetric, setActiveMetric] = useState<CategoryMetric>('strikeRate');
  const [selectedStyleFilter, setSelectedStyleFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<BowlerSortKey>('runs');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [compareIds, setCompareIds] = useState<string[]>(['bumrah', 'rashid', 'narine', 'jadeja']);

  const visibleCategories = useMemo(() => {
    if (groupFilter === 'All') return BOWLER_TYPE_STATS;
    return BOWLER_TYPE_STATS.filter((c) => c.group === groupFilter);
  }, [groupFilter]);

  const radarData = useMemo(() => {
    return BOWLER_TYPE_STATS.map((c) => ({
      style: c.shortLabel,
      strikeRate: c.strikeRate,
      averageScaled: Number((c.average * 2.5).toFixed(1)),
      rawAverage: c.average,
      runs: c.runs,
    }));
  }, []);

  const filteredBowlers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = INDIVIDUAL_BOWLERS.filter((b) => {
      if (selectedStyleFilter !== 'All' && b.styleCategory !== selectedStyleFilter) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.team.toLowerCase().includes(q) ||
        b.styleCategory.toLowerCase().includes(q) ||
        b.country.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      const av = sortKey === 'average' ? (a.average ?? 999) : a[sortKey];
      const bv = sortKey === 'average' ? (b.average ?? 999) : b[sortKey];
      return sortDir === 'asc' ? av - bv : bv - av;
    });
  }, [searchQuery, selectedStyleFilter, sortKey, sortDir]);

  const comparedBowlers = useMemo(() => {
    return compareIds
      .map((id) => INDIVIDUAL_BOWLERS.find((b) => b.id === id))
      .filter((b): b is IndividualBowlerStat => Boolean(b));
  }, [compareIds]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 5) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleSort = (key: BowlerSortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#D4AF37]">
            IPL Career Matchup Splits · 8 Bowling Categories
          </p>
          <h1 className="font-display mt-1 text-4xl font-bold tracking-tight text-[#F5F5F4] sm:text-5xl">
            Bowler Type Analysis
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#A1A1AA]">
            Granular breakdown of Virat Kohli&rsquo;s scoring rate, dismissals, and boundary output across pace speed bands, arm angles, spin disciplines, and individual head-to-head rivalries.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0E0E12] p-1"
          role="group"
          aria-label="Filter bowling group"
        >
          {(['All', 'Pace', 'Spin'] as GroupFilter[]).map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setGroupFilter(grp)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                groupFilter === grp
                  ? 'bg-[#DC2626] text-white'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
              }`}
            >
              {grp === 'All' ? 'All Styles (8)' : grp === 'Pace' ? 'Pace (4)' : 'Spin (4)'}
            </button>
          ))}
        </div>
      </div>

      {/* Category Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-white/[0.08] bg-[#0E0E12] p-6 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
                {METRIC_LABELS[activeMetric]} by Bowling Style
              </h2>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">
                Crimson bars indicate pace categories · Gold bars indicate spin categories
              </p>
            </div>
            <div className="inline-flex flex-wrap rounded-md border border-white/[0.08] bg-[#070709] p-0.5">
              {(Object.keys(METRIC_LABELS) as CategoryMetric[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setActiveMetric(m)}
                  className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    activeMetric === m
                      ? 'bg-[#1F1F29] text-[#F5F5F4]'
                      : 'text-[#71717A] hover:text-[#F5F5F4]'
                  }`}
                >
                  {m === 'runs'
                    ? 'Runs'
                    : m === 'strikeRate'
                      ? 'SR'
                      : m === 'average'
                        ? 'Avg'
                        : 'Outs'}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={visibleCategories}
                margin={{ top: 10, right: 10, left: -12, bottom: 20 }}
              >
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="shortLabel"
                  stroke="#A1A1AA"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  interval={0}
                  angle={-22}
                  textAnchor="end"
                  height={48}
                />
                <YAxis
                  stroke="#71717A"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                  contentStyle={{
                    backgroundColor: '#111116',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F5F5F4',
                  }}
                  formatter={(value) => [
                    activeMetric === 'runs'
                      ? `${Number(value).toLocaleString()} runs`
                      : activeMetric === 'dismissals'
                        ? `${value} dismissals`
                        : Number(value).toFixed(2),
                    METRIC_LABELS[activeMetric],
                  ]}
                />
                <Bar dataKey={activeMetric} radius={[4, 4, 0, 0]} maxBarSize={44}>
                  {visibleCategories.map((c) => (
                    <Cell
                      key={c.id}
                      fill={c.group === 'Pace' ? '#DC2626' : '#D4AF37'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-xl border border-white/[0.08] bg-[#0E0E12] p-6 lg:col-span-5">
          <div className="mb-3">
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
              Control &amp; Tempo Profile
            </h2>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              Strike Rate (red) vs Scaled Batting Average (gold) across all 8 disciplines
            </p>
          </div>
          <div className="h-[310px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="68%">
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis
                  dataKey="style"
                  tick={{ fill: '#A1A1AA', fontSize: 10 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 160]}
                  tick={false}
                  axisLine={false}
                />
                <Radar
                  name="Strike Rate"
                  dataKey="strikeRate"
                  stroke="#EF4444"
                  fill="#DC2626"
                  fillOpacity={0.28}
                  strokeWidth={2}
                />
                <Radar
                  name="Average (×2.5 scale)"
                  dataKey="averageScaled"
                  stroke="#D4AF37"
                  fill="#D4AF37"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111116',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F5F5F4',
                  }}
                  formatter={(val, name, props) => {
                    if (String(name).includes('Average')) {
                      return [props.payload.rawAverage.toFixed(2), 'Batting Average'];
                    }
                    return [Number(val).toFixed(2), 'Strike Rate'];
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* All 8 Bowling Style Cards Grid */}
      <section aria-labelledby="categories-grid-heading">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="categories-grid-heading"
            className="font-display text-2xl font-semibold text-[#F5F5F4]"
          >
            Category Breakdown
          </h2>
          <p className="text-xs text-[#71717A]">
            Click any card to filter individual bowlers by that discipline
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {visibleCategories.map((cat) => {
            const isSelected = selectedStyleFilter === cat.category;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setSelectedStyleFilter((prev) =>
                    prev === cat.category ? 'All' : cat.category
                  )
                }
                className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-[#D4AF37] bg-[#161512]'
                    : 'border-white/[0.08] bg-[#0E0E12] hover:border-white/[0.2] hover:bg-[#131319]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-medium ${
                        cat.group === 'Pace' ? 'text-[#EF4444]' : 'text-[#F0C95C]'
                      }`}
                    >
                      {cat.group} · Dot {cat.dotBallPct}%
                    </span>
                    {isSelected && (
                      <span className="text-[11px] font-medium text-[#D4AF37]">
                        Filtered
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F5F5F4]">
                    {cat.category}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#71717A]">
                    {cat.description}
                  </p>
                </div>

                <dl className="mt-5 grid grid-cols-3 gap-x-3 gap-y-3 border-t border-white/[0.08] pt-4 font-mono-num">
                  <div>
                    <dt className="font-sans text-[10px] text-[#71717A]">Runs</dt>
                    <dd className="text-sm font-semibold text-[#F5F5F4]">
                      {cat.runs.toLocaleString()}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] text-[#71717A]">Balls</dt>
                    <dd className="text-sm font-medium text-[#D4D4D8]">
                      {cat.ballsFaced.toLocaleString()}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] text-[#71717A]">SR</dt>
                    <dd
                      className={`text-sm font-semibold ${
                        cat.strikeRate >= 140 ? 'text-[#EF4444]' : 'text-[#F0C95C]'
                      }`}
                    >
                      {cat.strikeRate.toFixed(1)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] text-[#71717A]">4s / 6s</dt>
                    <dd className="text-xs font-medium text-[#D4D4D8]">
                      {cat.fours} / {cat.sixes}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] text-[#71717A]">Outs</dt>
                    <dd className="text-xs font-medium text-[#D4D4D8]">
                      {cat.dismissals}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] text-[#71717A]">Avg</dt>
                    <dd className="text-xs font-semibold text-[#F5F5F4]">
                      {cat.average.toFixed(2)}
                    </dd>
                  </div>
                </dl>
              </button>
            );
          })}
        </div>
      </section>

      {/* Side-by-Side Individual Bowler Comparison Panel */}
      <section className="rounded-xl border border-white/[0.08] bg-[#0E0E12] p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
              Head-to-Head Comparison
            </h2>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              Select up to 5 bowlers from the table below to compare Runs, Strike Rate, and Average side by side.
            </p>
          </div>
          {comparedBowlers.length > 0 && (
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-xs font-medium text-[#A1A1AA] hover:text-[#EF4444] transition-colors cursor-pointer"
            >
              Clear selection
            </button>
          )}
        </div>

        {comparedBowlers.length === 0 ? (
          <div className="rounded-lg border border-dashed border-white/[0.12] py-10 text-center text-sm text-[#71717A]">
            No bowlers selected. Click the compare button on any row below to build a chart.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="h-[250px] w-full lg:col-span-7">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={comparedBowlers}
                  margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
                >
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#A1A1AA"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => String(v).split(' ').pop() ?? v}
                  />
                  <YAxis
                    stroke="#71717A"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                    contentStyle={{
                      backgroundColor: '#111116',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#F5F5F4',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="runs" name="Runs Scored" fill="#DC2626" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="strikeRate" name="Strike Rate" fill="#D4AF37" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="divide-y divide-white/[0.08] lg:col-span-5">
              {comparedBowlers.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F5F5F4]">
                      {b.name}
                    </p>
                    <p className="truncate text-[11px] text-[#71717A]">
                      {b.team} · {b.styleCategory}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right font-mono-num text-xs">
                      <p className="font-semibold text-[#F5F5F4]">
                        {b.runs} ({b.balls}b) · {b.dismissals}w
                      </p>
                      <p className="text-[11px] text-[#D4AF37]">
                        SR {b.strikeRate.toFixed(1)} · Avg {b.average ? b.average.toFixed(1) : '∞'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCompare(b.id)}
                      aria-label={`Remove ${b.name} from comparison`}
                      className="rounded p-1 text-[#71717A] hover:bg-white/[0.06] hover:text-[#F5F5F4] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Individual Bowler Matchup Table */}
      <section className="rounded-xl border border-white/[0.08] bg-[#0E0E12]">
        <div className="flex flex-col gap-3 border-b border-white/[0.08] p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
              Individual Bowler Records
            </h2>
            <p className="text-xs text-[#A1A1AA]">
              Showing {filteredBowlers.length} of {INDIVIDUAL_BOWLERS.length} featured IPL bowlers
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <select
              aria-label="Filter by bowling style"
              value={selectedStyleFilter}
              onChange={(e) => setSelectedStyleFilter(e.target.value)}
              className="h-9 rounded-md border border-white/[0.1] bg-[#14141A] px-3 text-xs text-[#F5F5F4] cursor-pointer"
            >
              <option value="All">All Bowling Styles</option>
              {BOWLER_TYPE_STATS.map((c) => (
                <option key={c.id} value={c.category}>
                  {c.category}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-60">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bowler or team..."
                className="h-9 w-full rounded-md border border-white/[0.1] bg-[#14141A] pl-9 pr-3 text-xs text-[#F5F5F4] placeholder:text-[#71717A] focus:border-[#DC2626]"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#121218] text-[#A1A1AA]">
                <th className="px-4 py-3 font-medium">Compare</th>
                <th className="px-4 py-3 font-medium">Bowler</th>
                <th className="px-4 py-3 font-medium">Style</th>
                <th className="px-3.5 py-3 text-right font-medium">Inn</th>
                {(
                  [
                    ['runs', 'Runs'],
                    ['balls', 'Balls'],
                    ['fours', '4s'],
                    ['sixes', '6s'],
                    ['strikeRate', 'SR'],
                    ['dismissals', 'Outs'],
                    ['average', 'Avg'],
                  ] as Array<[BowlerSortKey, string]>
                ).map(([key, label]) => (
                  <th key={key} className="px-3.5 py-3 text-right font-medium whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort(key)}
                      className={`inline-flex items-center gap-1 hover:text-[#F5F5F4] cursor-pointer ${
                        sortKey === key ? 'text-[#F0C95C]' : ''
                      }`}
                    >
                      {label}
                      <ArrowUpDown className="h-3 w-3 opacity-60" />
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredBowlers.length === 0 ? (
                <tr>
                  <td colSpan={11} className="px-4 py-10 text-center text-sm text-[#71717A]">
                    No bowlers found matching your filter.{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedStyleFilter('All');
                      }}
                      className="text-[#EF4444] underline cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredBowlers.map((b) => {
                  const isCompared = compareIds.includes(b.id);
                  return (
                    <tr
                      key={b.id}
                      onClick={() => toggleCompare(b.id)}
                      className={`h-11 transition-colors cursor-pointer ${
                        isCompared
                          ? 'bg-[#D4AF37]/8 text-[#F5F5F4]'
                          : 'text-[#D4D4D8] hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="px-4 py-2.5">
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded border transition-colors ${
                            isCompared
                              ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070709]'
                              : 'border-white/[0.2] bg-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          {isCompared && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <span className="font-semibold text-[#F5F5F4]">{b.name}</span>
                        <span className="ml-2 text-[11px] text-[#71717A]">
                          {b.team} · {b.country}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap text-[#A1A1AA]">
                        {b.styleCategory}
                      </td>
                      <td className="px-3.5 py-2.5 text-right font-mono-num text-[#A1A1AA]">
                        {b.innings}
                      </td>
                      <td className="px-3.5 py-2.5 text-right font-mono-num font-semibold text-[#F5F5F4]">
                        {b.runs}
                      </td>
                      <td className="px-3.5 py-2.5 text-right font-mono-num text-[#A1A1AA]">
                        {b.balls}
                      </td>
                      <td className="px-3.5 py-2.5 text-right font-mono-num">{b.fours}</td>
                      <td className="px-3.5 py-2.5 text-right font-mono-num">{b.sixes}</td>
                      <td
                        className={`px-3.5 py-2.5 text-right font-mono-num font-medium ${
                          b.strikeRate >= 145
                            ? 'text-[#EF4444]'
                            : b.strikeRate >= 130
                              ? 'text-[#F0C95C]'
                              : 'text-[#D4D4D8]'
                        }`}
                      >
                        {b.strikeRate.toFixed(2)}
                      </td>
                      <td className="px-3.5 py-2.5 text-right font-mono-num">{b.dismissals}</td>
                      <td className="px-3.5 py-2.5 text-right font-mono-num font-semibold text-[#F5F5F4]">
                        {b.average !== null ? b.average.toFixed(2) : '∞'}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
