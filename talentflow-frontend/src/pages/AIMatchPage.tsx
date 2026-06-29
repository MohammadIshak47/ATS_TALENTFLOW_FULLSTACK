import { useToast } from '../contexts/ToastContext';
import { Card, Badge, Button, ScoreRing } from '../components/ui';
import { mockJobs, mockCompanies, mockCandidateProfile } from '../utils/mocks';

export function AIMatchPage() {
  const toast = useToast();
  const profile = mockCandidateProfile;
  const publishedJobs = mockJobs.filter((j) => j.status === 'published');

  const calcScore = (job: typeof mockJobs[0]) => {
    const matched = job.skills?.filter((s) => profile.skills.includes(s)) || [];
    const total = job.skills?.length || 1;
    const skillScore = (matched.length / total) * 70;
    const expScore = 20;
    const eduScore = 10;
    return {
      score: Math.min(100, Math.round(skillScore + expScore + eduScore)),
      matched,
      missing: job.skills?.filter((s) => !profile.skills.includes(s)) || [],
    };
  };

  const matches = publishedJobs
    .map((j) => ({ ...j, ...calcScore(j) }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold">AI Job Matching ✨</h2>
        <p className="text-sm text-slate-400">
          Transparent match scores based on your skills, experience, and education.
        </p>
      </div>

      <Card className="bg-indigo-500/5 border-indigo-500/20">
        <div className="p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">ℹ️</span>
            <div>
              <p className="text-sm font-medium mb-1">How scores are calculated</p>
              <p className="text-xs text-slate-400">
                <strong>70%</strong> skill overlap with job requirements ·&nbsp;
                <strong>20%</strong> experience years match ·&nbsp;
                <strong>10%</strong> education level match
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4">
        {matches.map((job) => {
          const company = mockCompanies.find((c) => c.id === job.company_id);
          return (
            <Card key={job.id} hover>
              <div className="p-5">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <ScoreRing score={job.score} size={56} />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-semibold">{job.title}</h3>
                      {job.score >= 80 && <Badge color="emerald">Strong Match</Badge>}
                      {job.score >= 60 && job.score < 80 && <Badge color="amber">Good Match</Badge>}
                      {job.score < 60 && <Badge color="slate">Partial Match</Badge>}
                    </div>
                    <p className="text-sm text-indigo-400">{company?.name}</p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-3">
                      <div className="flex-1">
                        <p className="text-xs mb-1 text-emerald-400">✓ Matched Skills</p>
                        <div className="flex flex-wrap gap-1">
                          {job.matched.length > 0 ? (
                            job.matched.map((s) => (
                              <span
                                key={s}
                                className="px-2 py-0.5 rounded text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              >
                                {s}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-slate-500">None</span>
                          )}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs mb-1 text-rose-400">✕ Missing Skills</p>
                        <div className="flex flex-wrap gap-1">
                          {job.missing.length > 0 ? (
                            job.missing.map((s) => (
                              <span
                                key={s}
                                className="px-2 py-0.5 rounded text-xs bg-rose-500/10 text-rose-400 border border-rose-500/20"
                              >
                                {s}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-slate-500">None!</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" onClick={() => toast(`Applying to ${job.title}!`)}>
                    Apply
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
