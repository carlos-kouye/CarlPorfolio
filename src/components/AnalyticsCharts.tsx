import { useMemo, useState } from 'react';
import type { ContactMessageItem, SiteVisitItem } from '../types/portfolio';

interface AnalyticsChartsProps {
  visits: SiteVisitItem[];
  messages: ContactMessageItem[];
}

export function AnalyticsCharts({ visits, messages }: AnalyticsChartsProps) {
  const [rangeDays, setRangeDays] = useState<7 | 14>(7);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const dailyData = useMemo(() => {
    const days: { key: string; label: string; count: number }[] = [];
    const now = new Date();
    for (let i = rangeDays - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate(),
      ).padStart(2, '0')}`;
      const label = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(
        2,
        '0',
      )}`;
      days.push({ key, label, count: 0 });
    }
    const indexMap = new Map(days.map((d, idx) => [d.key, idx]));
    visits.forEach((v) => {
      const idx = indexMap.get(v.dateKey);
      if (idx !== undefined) days[idx].count += 1;
    });
    return days;
  }, [visits, rangeDays]);

  const topPages = useMemo(() => {
    const counts = new Map<string, number>();
    visits.forEach((v) => {
      const p = v.path || '/';
      counts.set(p, (counts.get(p) || 0) + 1);
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [visits]);

  const serviceBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    messages.forEach((m) => {
      const label = m.requestedService || 'Non précisé';
      counts.set(label, (counts.get(label) || 0) + 1);
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [messages]);

  const deviceStats = useMemo(() => {
    const res = { desktop: 0, mobile: 0, tablet: 0 };
    visits.forEach((v) => {
      if (v.device === 'mobile') res.mobile += 1;
      else if (v.device === 'tablet') res.tablet += 1;
      else res.desktop += 1;
    });
    const total = Math.max(1, visits.length);
    return [
      { label: 'Desktop', count: res.desktop, pct: Math.round((res.desktop / total) * 100) },
      { label: 'Mobile', count: res.mobile, pct: Math.round((res.mobile / total) * 100) },
      { label: 'Tablette', count: res.tablet, pct: Math.round((res.tablet / total) * 100) },
    ];
  }, [visits]);

  // SVG Chart dimensions
  const width = 620;
  const height = 210;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 34;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;
  const maxY = Math.max(4, ...dailyData.map((d) => d.count));

  const points = dailyData.map((d, i) => {
    const x =
      dailyData.length > 1 ? padLeft + (i / (dailyData.length - 1)) * innerW : padLeft + innerW / 2;
    const y = padTop + innerH - (d.count / maxY) * innerH;
    return { ...d, x, y };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + innerH).toFixed(
          1,
        )} L ${points[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`
      : '';

  const maxPageCount = Math.max(1, ...topPages.map((p) => p[1]));
  const maxServiceCount = Math.max(1, ...serviceBreakdown.map((s) => s[1]));

  return (
    <div className="space-y-6">
      {/* Main SVG Area Chart */}
      <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="font-display text-lg font-bold text-[#141a26] dark:text-[#f1f5f9]">
              Visites quotidiennes
            </h3>
            <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">
              Suivi des sessions enregistrées sur votre portfolio
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] p-0.5 bg-[#f6f4ef] dark:bg-[#0e0e1d]">
            {([7, 14] as const).map((days) => (
              <button
                key={days}
                type="button"
                onClick={() => setRangeDays(days)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  rangeDays === days
                    ? 'bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14]'
                    : 'text-[#566070] dark:text-[#9aa7bd]'
                }`}
              >
                {days} jours
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full min-w-[440px] h-52 overflow-visible"
            role="img"
            aria-label="Graphique des visites quotidiennes"
          >
            <defs>
              <linearGradient id="visitAreaGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#6d4aff" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#6d4aff" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {[0, 0.5, 1].map((ratio) => {
              const y = padTop + innerH * (1 - ratio);
              const val = Math.round(maxY * ratio);
              return (
                <g key={ratio}>
                  <line
                    x1={padLeft}
                    x2={width - padRight}
                    y1={y}
                    y2={y}
                    stroke="currentColor"
                    strokeOpacity="0.12"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={padLeft - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-[#566070] dark:fill-[#9aa7bd] text-[10px] font-mono-nums"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {areaPath && <path d={areaPath} fill="url(#visitAreaGrad)" />}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="#6d4aff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {points.map((pt, idx) => {
              const showLabel = rangeDays === 7 || idx % 2 === 0 || idx === points.length - 1;
              const active = hoveredIdx === idx;
              return (
                <g
                  key={pt.key}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={active ? 5.5 : 3.5}
                    className="fill-[#6d4aff] dark:fill-[#a07cff]"
                  />
                  <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                  {showLabel && (
                    <text
                      x={pt.x}
                      y={height - 10}
                      textAnchor="middle"
                      className="fill-[#566070] dark:fill-[#9aa7bd] text-[10px] font-mono-nums"
                    >
                      {pt.label}
                    </text>
                  )}
                  {active && (
                    <g transform={`translate(${Math.min(width - 96, Math.max(12, pt.x - 42))}, ${Math.max(4, pt.y - 36)})`}>
                      <rect
                        width="84"
                        height="26"
                        rx="6"
                        className="fill-[#141a26] dark:fill-[#f1f5f9]"
                      />
                      <text
                        x="42"
                        y="17"
                        textAnchor="middle"
                        className="fill-white dark:fill-[#0a0a14] text-[11px] font-semibold font-mono-nums"
                      >
                        {pt.label} : {pt.count}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Bottom 3-column analytics breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Pages */}
        <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-5">
          <h4 className="font-display font-bold text-sm text-[#141a26] dark:text-[#f1f5f9] mb-4">
            Pages les plus visitées
          </h4>
          {topPages.length === 0 ? (
            <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">
              Aucune visite enregistrée pour le moment.
            </p>
          ) : (
            <div className="space-y-3">
              {topPages.map(([page, count]) => (
                <div key={page}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-[#141a26] dark:text-[#f1f5f9] truncate max-w-[75%]">
                      {page}
                    </span>
                    <span className="font-mono-nums text-[#566070] dark:text-[#9aa7bd]">
                      {count}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#eeebe3] dark:bg-[#0e0e1d] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#6d4aff] dark:bg-[#a07cff]"
                      style={{ width: `${Math.round((count / maxPageCount) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Service Inquiries */}
        <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-5">
          <h4 className="font-display font-bold text-sm text-[#141a26] dark:text-[#f1f5f9] mb-4">
            Demandes par service
          </h4>
          {serviceBreakdown.length === 0 ? (
            <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">
              Aucune demande client reçue pour le moment.
            </p>
          ) : (
            <div className="space-y-3">
              {serviceBreakdown.map(([svc, count]) => (
                <div key={svc}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-[#141a26] dark:text-[#f1f5f9] truncate max-w-[75%]">
                      {svc}
                    </span>
                    <span className="font-mono-nums text-[#566070] dark:text-[#9aa7bd]">
                      {count}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#eeebe3] dark:bg-[#0e0e1d] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#2f6fe8] dark:bg-[#5a9eff]"
                      style={{ width: `${Math.round((count / maxServiceCount) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Devices */}
        <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-5">
          <h4 className="font-display font-bold text-sm text-[#141a26] dark:text-[#f1f5f9] mb-4">
            Répartition par appareil
          </h4>
          <div className="space-y-3">
            {deviceStats.map((d) => (
              <div key={d.label}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-[#141a26] dark:text-[#f1f5f9]">{d.label}</span>
                  <span className="font-mono-nums text-[#566070] dark:text-[#9aa7bd]">
                    {d.count} ({d.pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#eeebe3] dark:bg-[#0e0e1d] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#b5780c] dark:bg-[#f5b042]"
                    style={{ width: `${d.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
