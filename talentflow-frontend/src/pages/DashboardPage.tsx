import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Card, CardContent, Badge, ScoreRing, ProgressBar, Button, Skeleton } from '../components/ui';
import { Avatar } from '../components/ui';
import { analyticsApi } from '../api/analytics';
import { applicationsApi, stagesApi } from '../api/applications';
import { jobsApi } from '../api/jobs';
import type { AnalyticsData, Application, Job, Stage } from '../types';
import { Plus, Users, Clock, CheckCircle } from 'lucide-react';

export function DashboardPage() {
  const { user } = useAuth();
  const toast = useToast();

  const [stats, setStats] = useState<AnalyticsData | null>(null);
  const [recentApps, setRecentApps] = useState<Application[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [stages, setStages] = useState<Stage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [analytics, applications, jobList] = await Promise.all([
          analyticsApi.getDashboard(),
          applicationsApi.list(),
          jobsApi.list(),
        ]);
        if (cancelled) return;

        setStats(analytics);
        setRecentApps(applications.slice(0, 5));
        setJobs(jobList);

        if (user?.company_id) {
          const stageList = await stagesApi.list(user.company_id);
          if (!cancelled) setStages(stageList);
        }
      } catch (err) {
        if (!cancelled) toast('Could not load dashboard data');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [user?.company_id]);

  if (isLoading || !stats) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Active Jobs', value: stats.active_jobs, icon: Briefcase, color: '#6366f1' },
    { label: 'Total Candidates', value: stats.total_candidates, icon: Users, color: '#10b981' },
    { label: 'Avg. Time to Hire', value: `${stats.time_to_hire}d`, icon: Clock, color: '#f59e0b' },
    { label: 'Offer Acceptance', value: `${stats.offer_acceptance}%`, icon: CheckCircle, color: '#0ea5e9' },
  ];

  const maxOverTime = Math.max(1, ...stats.over_time.map((x) => x.apps));
  const maxFunnel = stats.funnel[0]?.count || 1;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Good morning, {user?.name?.split(' ')[0]}</h2>
          <p className="text-sm text-slate-400 mt-1">
            Here's what's happening with your hiring today.
          </p>
        </div>
        <Button onClick={() => toast('Job creation modal')}>
          <Plus className="w-4 h-4" />
          Post a Job
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${s.color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: s.color }} />
                  </div>
                </div>
                <div className="text-3xl font-bold mb-1">{s.value}</div>
                <div className="text-sm text-slate-400">{s.label}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Applications over time */}
        <Card className="lg:col-span-2">
          <CardContent className="p-5">
            <h3 className="font-semibold mb-4">Applications Over Time</h3>
            {stats.over_time.length === 0 ? (
              <p className="text-sm text-slate-500">No application data yet.</p>
            ) : (
              <div className="flex items-end gap-2 h-32">
                {stats.over_time.map((d) => {
                  const h = (d.apps / maxOverTime) * 100;
                  return (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs text-slate-500">{d.apps}</span>
                      <div
                        className="w-full rounded-t-md"
                        style={{
                          height: `${h}%`,
                          background: 'linear-gradient(to top, #4f46e5, #818cf8)',
                          minHeight: 4,
                        }}
                      />
                      <span className="text-xs text-slate-500">{d.month}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Hiring Funnel */}
        <Card>
          <CardContent className="p-5">
            <h3 className="font-semibold mb-4">Hiring Funnel</h3>
            {stats.funnel.length === 0 ? (
              <p className="text-sm text-slate-500">No pipeline activity yet.</p>
            ) : (
              <div className="space-y-3">
                {stats.funnel.map((f) => {
                  const pct = Math.round((f.count / maxFunnel) * 100);
                  return (
                    <div key={f.stage}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">{f.stage}</span>
                        <span className="text-slate-200">{f.count}</span>
                      </div>
                      <ProgressBar value={pct} color={f.color} />
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent applications */}
      <Card>
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-semibold">Recent Applications</h3>
          <Badge color="slate">{recentApps.length} applications</Badge>
        </div>
        <div className="divide-y divide-border">
          {recentApps.length === 0 && (
            <p className="text-sm text-slate-500 p-5">No applications yet.</p>
          )}
          {recentApps.map((app, i) => {
            const job = jobs.find((j) => j.id === app.job_id);
            const stage = stages.find((s) => s.id === app.stage_id);
            return (
              <div
                key={app.id}
                className="flex items-center gap-4 p-4 hover:bg-bg-3/30 transition-colors"
              >
                <Avatar
                  initials={app.candidate.avatar || app.candidate.name?.[0] || 'U'}
                  size="sm"
                  color={['#6366f1', '#10b981', '#f59e0b', '#0ea5e9', '#f43f5e'][i % 5]}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{app.candidate.name}</p>
                  <p className="text-xs truncate text-slate-500">{job?.title}</p>
                </div>
                <ScoreRing score={app.score} size={40} />
                {stage && (
                  <span
                    className="px-3 py-1 rounded-full text-xs font-medium hidden sm:inline"
                    style={{ background: `${stage.color}20`, color: stage.color }}
                  >
                    {stage.name}
                  </span>
                )}
                <span className="text-xs text-slate-500">
                  {new Date(app.applied_at).toLocaleDateString()}
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function Briefcase({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}
