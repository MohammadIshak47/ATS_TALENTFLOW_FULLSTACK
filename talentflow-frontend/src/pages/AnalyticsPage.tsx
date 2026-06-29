import { Card, CardContent, ProgressBar } from '../components/ui';
import { mockAnalytics } from '../utils/mocks';

export function AnalyticsPage() {
  const stats = mockAnalytics;

  const metrics = [
    { label: 'Applications', value: stats.total_candidates, delta: '+18%' },
    { label: 'Time to Hire', value: `${stats.time_to_hire} days`, delta: '-2 days' },
    { label: 'Offer Rate', value: '16%', delta: '+3%' },
    { label: 'Offer Acceptance', value: `${stats.offer_acceptance}%`, delta: '+5%' },
  ];

  const sources = [
    { source: 'LinkedIn', apps: 28, hired: 3, color: '#0ea5e9' },
    { source: 'Direct', apps: 19, hired: 2, color: '#6366f1' },
    { source: 'Referral', apps: 12, hired: 1, color: '#10b981' },
    { source: 'Job Board', apps: 8, hired: 0, color: '#f59e0b' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold">Analytics</h2>
        <p className="text-sm text-slate-400">
          Hiring funnel, time-to-hire, and source performance metrics.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.label}>
            <CardContent className="p-4">
              <p className="text-sm mb-3 text-slate-400">{m.label}</p>
              <p className="text-3xl font-bold mb-1">{m.value}</p>
              <p className="text-xs text-emerald-400">{m.delta} vs last period</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Funnel chart */}
        <Card>
          <CardContent className="p-5">
            <h3 className="font-semibold mb-5">Conversion Funnel</h3>
            <div className="space-y-4">
              {stats.funnel.map((f, i) => {
                const next = stats.funnel[i + 1];
                const convRate = next ? Math.round((next.count / f.count) * 100) : null;
                return (
                  <div key={f.stage}>
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ background: f.color }} />
                        <span className="text-sm font-medium">{f.stage}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        {convRate !== null && (
                          <span className="text-xs text-slate-500">→ {convRate}%</span>
                        )}
                        <span className="font-bold">{f.count}</span>
                      </div>
                    </div>
                    <ProgressBar
                      value={(f.count / stats.funnel[0].count) * 100}
                      color={f.color}
                      className="h-2"
                    />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Monthly chart */}
        <Card>
          <CardContent className="p-5">
            <h3 className="font-semibold mb-5">Monthly Applications</h3>
            <div className="flex items-end gap-2 h-40">
              {stats.over_time.map((d) => {
                const max = Math.max(...stats.over_time.map((x) => x.apps));
                const h = (d.apps / max) * 100;
                return (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs text-slate-500">{d.apps}</span>
                    <div
                      className="w-full rounded-t-lg"
                      style={{
                        height: `${h}%`,
                        background: 'linear-gradient(to top, #4f46e5, #818cf8)',
                        minHeight: 8,
                      }}
                    />
                    <span className="text-xs text-slate-500">{d.month}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Source performance */}
      <Card>
        <CardContent className="p-5">
          <h3 className="font-semibold mb-4">Source Performance</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {sources.map((s) => (
              <div key={s.source} className="p-4 rounded-xl bg-bg-3 border border-border">
                <div
                  className="w-8 h-8 rounded-lg mb-3 flex items-center justify-center text-sm"
                  style={{ background: `${s.color}20`, color: s.color }}
                >
                  ●
                </div>
                <p className="font-semibold">{s.source}</p>
                <p className="text-xs mt-1 text-slate-500">
                  {s.apps} applications · {s.hired} hired
                </p>
                <ProgressBar value={(s.hired / s.apps) * 100} color={s.color} className="mt-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
