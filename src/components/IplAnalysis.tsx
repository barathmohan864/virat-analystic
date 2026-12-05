import { useMemo, useState } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  getMatchLogsForSeason,
  IPL_SEASONS,
  summarizeSeasons,
  type SeasonStat,
} from '../data/kohliData';

type EraFilter = 'all' | 'early' | 'peak' | 'modern';
type SortKey = 'season' | 'runs' | 'average' | 'strikeRate' | 'fours' | 'sixes' | 'boundaries' | 'ballsFaced';

interface IplAnalysisProps {
  selectedSeason: number;
  onSelectSeason: (season: number) => void;
}

const ERA_OPTIONS: Array<{ id: EraFilter; label: string }> = [
  { id: 'all', label: 'All Seasons (2008–26)' },
  { id: 'early', label: '2008–2012' },
  { id: 'peak', label: '2013–2019' },
  { id: 'modern', label: '2020–2026' },
];

export function IplAnalysis({ selectedSeason, onSelectSeason }: IplAnalysisProps) {
  const [era, setEra] = useState<EraFilter>('all');
  const [boundaryMode, setBoundaryMode] = useState<'count' | 'runs'>('count');
  const [sortKey, setSortKey] = useState<SortKey>('season');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [tableQuery, setTableQuery] = useState('');

  const filteredSeasons = useMemo(() => {
    return IPL_SEASONS.filter((s) => {
      if (era === 'early') return s.season <= 2012;
      if (era === 'peak') return s.season >= 2013 && s.season <= 2019;
      if (era === 'modern') return s.season >= 2020;
      return true;
    });
  }, [era]);

  const summary = useMemo(() => summarizeSeasons(filteredSeasons), [filteredSeasons]);

  const topSeasons = useMemo(() => {
    return [...IPL_SEASONS]
      .sort((a, b) => b.runs - a.runs)
      .slice(0, 8)
      .map((s) => ({
        ...s,
        label: String(s.season),
      }));
  }, []);

  const boundaryChartData = useMemo(() => {
    return filteredSeasons.map((s) => ({
      season: s.season,
      foursVal: boundaryMode === 'count' ? s.fours : s.fours * 4,
      sixesVal: boundaryMode === 'count' ? s.sixes : s.sixes * 6,
      total: boundaryMode === 'count' ? s.boundaries : s.fours * 4 + s.sixes * 6,
    }));
  }, [filteredSeasons, boundaryMode]);

  const matchLogs = useMemo(
    () => getMatchLogsForSeason(selectedSeason),
    [selectedSeason]
  );

  const selectedSeasonObj = useMemo(
    () => IPL_SEASONS.find((s) => s.season === selectedSeason) ?? IPL_SEASONS[IPL_SEASONS.length - 1],
    [selectedSeason]
  );

  const sortedTableRows = useMemo(() => {
    const q = tableQuery.trim().toLowerCase();
    const rows = filteredSeasons.filter((s) => {
      if (!q) return true;
      return (
        String(s.season).includes(q) ||
        (s.note && s.note.toLowerCase().includes(q)) ||
        (s.orangeCap && 'orange cap'.includes(q)) ||
        (s.champion && 'champion'.includes(q))
      );
    });
    return [...rows].sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortDir === 'asc' ? diff : -diff;
    });
  }, [filteredSeasons, tableQuery, sortKey, sortDir]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  return (
    <div className="space-y-10">
      {/* Header + Era Segmented Control */}
      <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#D4AF37]">
            Royal Challengers Bengaluru · 2008–2026
          </p>
          <h1 className="font-display mt-1 text-4xl font-bold tracking-tight text-[#F5F5F4] sm:text-5xl">
            IPL Batting Analysis
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#A1A1AA]">
            Season-by-season output, boundary composition, match-wise innings breakdown, and scoring efficiency across 19 IPL campaigns.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0E0E12] p-1"
          role="group"
          aria-label="Filter by career era"
        >
          {ERA_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setEra(opt.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                era === opt.id
                  ? 'bg-[#DC2626] text-white'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Era Summary Strip */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4 lg:grid-cols-8">
        {[
          { label: 'Runs', value: summary.runs.toLocaleString(), tone: 'crimson' },
          { label: 'Balls Faced', value: summary.ballsFaced.toLocaleString() },
          { label: 'Average', value: summary.average.toFixed(2) },
          { label: 'Strike Rate', value: summary.strikeRate.toFixed(2) },
          { label: 'Fours / Sixes', value: `${summary.fours} / ${summary.sixes}` },
          { label: 'Boundaries', value: summary.boundaries.toLocaleString(), tone: 'gold' },
          { label: 'Not-Outs', value: String(summary.notOuts) },
          { label: '100s / 50s', value: `${summary.centuries} / ${summary.fifties}`, tone: 'gold' },
        ].map((stat) => (
          <div key={stat.label} className="bg-[#0E0E12] px-4 py-4">
            <p className="text-[11px] font-medium text-[#A1A1AA]">{stat.label}</p>
            <p
              className={`font-mono-num mt-1.5 text-lg font-semibold ${
                stat.tone === 'crimson'
                  ? 'text-[#EF4444]'
                  : stat.tone === 'gold'
                    ? 'text-[#F0C95C]'
                    : 'text-[#F5F5F4]'
              }`}
            >
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Chart 1: Runs per IPL Season (Interactive bar click loads Match-Wise chart) */}
      <section className="rounded-xl border border-white/[0.08] bg-[#0E0E12] p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
              Runs per IPL Season
            </h2>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              Click any season bar to inspect its match-wise innings below.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#A1A1AA]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#D4AF37]" />
              Orange Cap (2016, 2024)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#EF4444]" />
              IPL Champion (2025, 2026)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#52525B]" />
              Other Seasons
            </span>
          </div>
        </div>

        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={filteredSeasons}
              margin={{ top: 10, right: 10, left: -12, bottom: 0 }}
            >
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
                cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                contentStyle={{
                  backgroundColor: '#111116',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#F5F5F4',
                }}
                formatter={(value, _name, props) => {
                  const row = props.payload as SeasonStat;
                  return [
                    `${Number(value)} runs · Avg ${row.average.toFixed(2)} · SR ${row.strikeRate.toFixed(1)}`,
                    `IPL ${row.season}`,
                  ];
                }}
              />
              <Bar
                dataKey="runs"
                radius={[4, 4, 0, 0]}
                onClick={(entry) => {
                  const payload = entry?.payload as SeasonStat | undefined;
                  if (payload && !Number.isNaN(payload.season)) {
                    onSelectSeason(payload.season);
                  }
                }}
                className="cursor-pointer"
              >
                {filteredSeasons.map((entry) => {
                  const isSelected = entry.season === selectedSeason;
                  let fill = '#52525B';
                  if (entry.orangeCap) fill = '#D4AF37';
                  else if (entry.champion) fill = '#EF4444';
                  else if (entry.runs >= 600) fill = '#991B1B';
                  return (
                    <Cell
                      key={entry.season}
                      fill={fill}
                      stroke={isSelected ? '#F5F5F4' : 'none'}
                      strokeWidth={isSelected ? 2 : 0}
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Chart 2 & Chart 3 Side-by-Side: Fours vs Sixes + Year-Wise Avg vs SR */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-white/[0.08] bg-[#0E0E12] p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
                Fours vs Sixes
              </h2>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">
                {boundaryMode === 'count'
                  ? 'Boundary count per season'
                  : 'Runs scored via 4s and 6s'}
              </p>
            </div>
            <div className="inline-flex rounded-md border border-white/[0.08] bg-[#070709] p-0.5">
              <button
                type="button"
                onClick={() => setBoundaryMode('count')}
                className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  boundaryMode === 'count'
                    ? 'bg-[#1F1F29] text-[#F5F5F4]'
                    : 'text-[#71717A] hover:text-[#F5F5F4]'
                }`}
              >
                Count
              </button>
              <button
                type="button"
                onClick={() => setBoundaryMode('runs')}
                className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  boundaryMode === 'runs'
                    ? 'bg-[#1F1F29] text-[#F5F5F4]'
                    : 'text-[#71717A] hover:text-[#F5F5F4]'
                }`}
              >
                Boundary Runs
              </button>
            </div>
          </div>

          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={boundaryChartData}
                margin={{ top: 10, right: 8, left: -14, bottom: 0 }}
              >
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
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Bar
                  dataKey="foursVal"
                  name={boundaryMode === 'count' ? 'Fours (4s)' : 'Runs in 4s'}
                  fill="#DC2626"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="sixesVal"
                  name={boundaryMode === 'count' ? 'Sixes (6s)' : 'Runs in 6s'}
                  fill="#D4AF37"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-xl border border-white/[0.08] bg-[#0E0E12] p-6">
          <div className="mb-5">
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
              Year-Wise Performance
            </h2>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              Dual-axis progression of Batting Average and Strike Rate
            </p>
          </div>

          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={filteredSeasons}
                margin={{ top: 10, right: 8, left: -14, bottom: 0 }}
              >
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="season"
                  stroke="#71717A"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  yAxisId="left"
                  stroke="#D4AF37"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 95]}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#EF4444"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[95, 175]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111116',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F5F5F4',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="average"
                  name="Batting Average"
                  stroke="#D4AF37"
                  strokeWidth={2.2}
                  dot={{ r: 3, fill: '#D4AF37' }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="strikeRate"
                  name="Strike Rate"
                  stroke="#EF4444"
                  strokeWidth={2.2}
                  dot={{ r: 3, fill: '#EF4444' }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Chart 4 & Chart 5: Match-Wise Runs Explorer + Highest Scoring Seasons */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-white/[0.08] bg-[#0E0E12] p-6 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
                Runs per Match · IPL {selectedSeason}
              </h2>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">
                {selectedSeasonObj.runs} runs · {selectedSeasonObj.innings} innings · Avg{' '}
                {selectedSeasonObj.average.toFixed(2)} · SR{' '}
                {selectedSeasonObj.strikeRate.toFixed(2)} · HS {selectedSeasonObj.highestScore}
                {selectedSeasonObj.orangeCap ? ' · Orange Cap' : ''}
                {selectedSeasonObj.champion ? ' · Champion' : ''}
              </p>
            </div>
            <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              <span>Season</span>
              <select
                value={selectedSeason}
                onChange={(e) => onSelectSeason(Number(e.target.value))}
                className="rounded-md border border-white/[0.12] bg-[#14141A] px-3 py-1.5 font-mono-num text-xs text-[#F5F5F4] cursor-pointer"
              >
                {[...IPL_SEASONS].reverse().map((s) => (
                  <option key={s.season} value={s.season}>
                    {s.season} ({s.runs} runs)
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={matchLogs}
                margin={{ top: 10, right: 8, left: -14, bottom: 0 }}
              >
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="opponent"
                  stroke="#71717A"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val, idx) => `M${idx + 1} ${val}`}
                  interval={0}
                  angle={-35}
                  textAnchor="end"
                  height={48}
                />
                <YAxis
                  stroke="#71717A"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 125]}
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
                  formatter={(_value, _name, props) => {
                    const m = props.payload;
                    return [
                      `${m.runs}${m.notOut ? '*' : ''} (${m.balls}b) · ${m.fours}×4, ${m.sixes}×6 · SR ${m.strikeRate}`,
                      `vs ${m.opponent} (${m.venue})`,
                    ];
                  }}
                  labelFormatter={(_label, payload) => {
                    const m = payload?.[0]?.payload;
                    return m ? `Match ${m.matchNo} · ${m.stage}` : '';
                  }}
                />
                <Bar dataKey="runs" radius={[3, 3, 0, 0]}>
                  {matchLogs.map((m) => (
                    <Cell
                      key={m.matchNo}
                      fill={
                        m.runs >= 100
                          ? '#D4AF37'
                          : m.runs >= 50
                            ? '#EF4444'
                            : '#52525B'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 text-[11px] text-[#71717A]">
            <span>Gold bars = 100+ · Crimson bars = 50–99 · Gray bars = under 50</span>
            {selectedSeasonObj.note && (
              <span className="text-[#A1A1AA]">{selectedSeasonObj.note}</span>
            )}
          </div>
        </section>

        <section className="rounded-xl border border-white/[0.08] bg-[#0E0E12] p-6 lg:col-span-5">
          <div className="mb-5">
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
              Highest Scoring Seasons
            </h2>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              Top 8 IPL campaigns ranked by total runs scored
            </p>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topSeasons}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 0, bottom: 0 }}
              >
                <CartesianGrid stroke="rgba(255,255,255,0.06)" horizontal={false} />
                <XAxis
                  type="number"
                  stroke="#71717A"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 1020]}
                />
                <YAxis
                  type="category"
                  dataKey="label"
                  stroke="#F5F5F4"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  width={44}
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
                  formatter={(value, _name, props) => {
                    const row = props.payload as SeasonStat;
                    return [
                      `${Number(value)} runs · ${row.centuries}×100, ${row.fifties}×50 · SR ${row.strikeRate}`,
                      `IPL ${row.season}`,
                    ];
                  }}
                />
                <Bar
                  dataKey="runs"
                  radius={[0, 4, 4, 0]}
                  barSize={22}
                  onClick={(entry) => {
                    const payload = entry?.payload as SeasonStat | undefined;
                    if (payload && !Number.isNaN(payload.season)) {
                      onSelectSeason(payload.season);
                    }
                  }}
                  className="cursor-pointer"
                >
                  {topSeasons.map((entry, idx) => (
                    <Cell
                      key={entry.season}
                      fill={
                        entry.orangeCap
                          ? '#D4AF37'
                          : entry.champion
                            ? '#EF4444'
                            : idx < 5
                              ? '#B91C1C'
                              : '#52525B'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Complete Season-by-Season Sortable Data Table */}
      <section className="rounded-xl border border-white/[0.08] bg-[#0E0E12]">
        <div className="flex flex-col gap-3 border-b border-white/[0.08] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F4]">
              Season-by-Season Record
            </h2>
            <p className="text-xs text-[#A1A1AA]">
              Click any column header to sort, or click a row to load its match log above.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]" />
            <input
              type="text"
              value={tableQuery}
              onChange={(e) => setTableQuery(e.target.value)}
              placeholder="Filter year or honor..."
              className="h-9 w-full rounded-md border border-white/[0.1] bg-[#14141A] pl-9 pr-3 text-xs text-[#F5F5F4] placeholder:text-[#71717A] focus:border-[#DC2626]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#121218] text-[#A1A1AA]">
                {[
                  { key: 'season' as SortKey, label: 'Season', align: 'left' },
                  { key: null, label: 'Mat', align: 'right' },
                  { key: null, label: 'Inn', align: 'right' },
                  { key: null, label: 'NO', align: 'right' },
                  { key: 'runs' as SortKey, label: 'Runs', align: 'right' },
                  { key: 'ballsFaced' as SortKey, label: 'Balls', align: 'right' },
                  { key: null, label: 'HS', align: 'right' },
                  { key: 'average' as SortKey, label: 'Avg', align: 'right' },
                  { key: 'strikeRate' as SortKey, label: 'SR', align: 'right' },
                  { key: 'fours' as SortKey, label: '4s', align: 'right' },
                  { key: 'sixes' as SortKey, label: '6s', align: 'right' },
                  { key: 'boundaries' as SortKey, label: 'Bdry', align: 'right' },
                  { key: null, label: '100/50', align: 'right' },
                  { key: null, label: 'Honor', align: 'left' },
                ].map((col) => (
                  <th
                    key={col.label}
                    className={`px-3.5 py-3 font-medium whitespace-nowrap ${
                      col.align === 'right' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {col.key ? (
                      <button
                        type="button"
                        onClick={() => handleSort(col.key!)}
                        className={`inline-flex items-center gap-1 hover:text-[#F5F5F4] cursor-pointer ${
                          sortKey === col.key ? 'text-[#F0C95C]' : ''
                        }`}
                      >
                        {col.label}
                        <ArrowUpDown className="h-3 w-3 opacity-60" />
                      </button>
                    ) : (
                      col.label
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] font-mono-num">
              {sortedTableRows.length === 0 ? (
                <tr>
                  <td colSpan={14} className="px-4 py-10 text-center font-sans text-sm text-[#71717A]">
                    No seasons match &ldquo;{tableQuery}&rdquo;.{' '}
                    <button
                      type="button"
                      onClick={() => setTableQuery('')}
                      className="text-[#EF4444] underline cursor-pointer"
                    >
                      Clear filter
                    </button>
                  </td>
                </tr>
              ) : (
                sortedTableRows.map((row) => {
                  const isActive = row.season === selectedSeason;
                  return (
                    <tr
                      key={row.season}
                      onClick={() => onSelectSeason(row.season)}
                      className={`h-10 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#DC2626]/12 text-[#F5F5F4]'
                          : 'text-[#D4D4D8] hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="px-3.5 py-2.5 font-semibold text-[#F5F5F4]">
                        {row.season}
                      </td>
                      <td className="px-3.5 py-2.5 text-right">{row.matches}</td>
                      <td className="px-3.5 py-2.5 text-right">{row.innings}</td>
                      <td className="px-3.5 py-2.5 text-right text-[#A1A1AA]">{row.notOuts}</td>
                      <td className="px-3.5 py-2.5 text-right font-semibold text-[#F5F5F4]">
                        {row.runs}
                      </td>
                      <td className="px-3.5 py-2.5 text-right text-[#A1A1AA]">{row.ballsFaced}</td>
                      <td className="px-3.5 py-2.5 text-right">{row.highestScore}</td>
                      <td className="px-3.5 py-2.5 text-right">{row.average.toFixed(2)}</td>
                      <td className="px-3.5 py-2.5 text-right">{row.strikeRate.toFixed(2)}</td>
                      <td className="px-3.5 py-2.5 text-right">{row.fours}</td>
                      <td className="px-3.5 py-2.5 text-right">{row.sixes}</td>
                      <td className="px-3.5 py-2.5 text-right text-[#A1A1AA]">{row.boundaries}</td>
                      <td className="px-3.5 py-2.5 text-right">
                        <span className={row.centuries > 0 ? 'text-[#F0C95C] font-semibold' : ''}>
                          {row.centuries}
                        </span>
                        <span className="text-[#52525B]"> / </span>
                        {row.fifties}
                      </td>
                      <td className="px-3.5 py-2.5 font-sans text-[11px] whitespace-nowrap">
                        {row.orangeCap && (
                          <span className="font-medium text-[#F0C95C]">Orange Cap</span>
                        )}
                        {row.champion && (
                          <span className="font-medium text-[#EF4444]">IPL Champion</span>
                        )}
                        {!row.orangeCap && !row.champion && (
                          <span className="text-[#52525B]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            <tfoot>
              <tr className="border-t border-white/[0.14] bg-[#14141A] font-mono-num font-semibold text-[#F5F5F4]">
                <td className="px-3.5 py-3 font-sans text-xs">
                  {era === 'all' ? 'Career Total' : 'Filtered Total'}
                </td>
                <td className="px-3.5 py-3 text-right">{summary.matches}</td>
                <td className="px-3.5 py-3 text-right">{summary.innings}</td>
                <td className="px-3.5 py-3 text-right">{summary.notOuts}</td>
                <td className="px-3.5 py-3 text-right text-[#EF4444]">
                  {summary.runs.toLocaleString()}
                </td>
                <td className="px-3.5 py-3 text-right">{summary.ballsFaced.toLocaleString()}</td>
                <td className="px-3.5 py-3 text-right">{summary.highestScore}</td>
                <td className="px-3.5 py-3 text-right">{summary.average.toFixed(2)}</td>
                <td className="px-3.5 py-3 text-right">{summary.strikeRate.toFixed(2)}</td>
                <td className="px-3.5 py-3 text-right">{summary.fours}</td>
                <td className="px-3.5 py-3 text-right">{summary.sixes}</td>
                <td className="px-3.5 py-3 text-right">{summary.boundaries.toLocaleString()}</td>
                <td className="px-3.5 py-3 text-right text-[#F0C95C]">
                  {summary.centuries} / {summary.fifties}
                </td>
                <td className="px-3.5 py-3 font-sans text-[11px] text-[#A1A1AA]">
                  {summary.orangeCaps} OC · {summary.iplTitles} Titles
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
}
