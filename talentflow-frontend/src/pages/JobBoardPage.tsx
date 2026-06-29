import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { Card, Badge, Button, Modal, Textarea, EmptyState, ScoreRing } from '../components/ui';
import { Avatar } from '../components/ui';
import { mockJobs, mockCompanies, mockCandidateProfile, mockApplications, mockStages } from '../utils/mocks';
import type { Job } from '../types';
import { BookmarkIcon, Briefcase, MapPin, DollarSign, Users } from 'lucide-react';

export function JobBoardPage() {
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [remote, setRemote] = useState(false);
  const [level, setLevel] = useState('');
  const [saved, setSaved] = useState<Set<string>>(new Set(['2', '4']));
  const [applied, setApplied] = useState<Set<string>>(new Set());
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [applying, setApplying] = useState(false);

  const jobs = mockJobs.filter((j) => j.status === 'published');

  const filtered = jobs.filter((j) => {
    const matchesSearch =
      !search ||
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.skills?.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchesRemote = !remote || j.remote;
    const matchesLevel = !level || j.experience_level === level;
    return matchesSearch && matchesRemote && matchesLevel;
  });

  const toggleSave = (id: string) => {
    const newSaved = new Set(saved);
    if (newSaved.has(id)) {
      newSaved.delete(id);
      toast('Removed from saved jobs.');
    } else {
      newSaved.add(id);
      toast('Job saved!');
    }
    setSaved(newSaved);
  };

  const apply = () => {
    if (!applyJob) return;
    setApplying(true);
    setTimeout(() => {
      setApplied(new Set([...applied, applyJob.id]));
      setApplying(false);
      setApplyJob(null);
      toast('Application submitted successfully!');
    }, 1000);
  };

  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold">Find Jobs</h2>
        <p className="text-sm text-slate-400">{filtered.length} open positions available.</p>
      </div>

      {/* Filters */}
      <Card>
        <div className="p-4 flex flex-wrap gap-3 items-center">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs, skills..."
            className="flex-1 min-w-[200px] max-w-xs px-3 py-2 rounded-lg bg-bg-3 border border-border text-sm text-slate-200
              placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="px-3 py-2 rounded-lg bg-bg-3 border border-border text-sm text-slate-200"
          >
            <option value="">All Levels</option>
            <option value="junior">Junior</option>
            <option value="mid">Mid-level</option>
            <option value="senior">Senior</option>
          </select>
          <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={remote}
              onChange={(e) => setRemote(e.target.checked)}
              className="rounded border-border"
            />
            Remote only
          </label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearch('');
              setRemote(false);
              setLevel('');
            }}
          >
            Clear
          </Button>
        </div>
      </Card>

      {/* Job cards */}
      <div className="grid gap-4">
        {filtered.map((job) => {
          const company = mockCompanies.find((c) => c.id === job.company_id);
          const isSaved = saved.has(job.id);
          const isApplied = applied.has(job.id);

          return (
            <Card key={job.id} hover>
              <div className="p-5">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg bg-gradient-to-br from-indigo-500 to-indigo-600 text-white flex-shrink-0">
                    {company?.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{job.title}</h3>
                        <p className="text-sm text-indigo-400">{company?.name}</p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={() => toggleSave(job.id)}
                          className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${
                            isSaved
                              ? 'text-amber-400'
                              : 'text-slate-500 hover:text-amber-400'
                          } bg-bg-3`}
                        >
                          <BookmarkIcon className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                        </button>
                        {isApplied ? (
                          <Button variant="secondary" size="sm" disabled>
                            Applied ✓
                          </Button>
                        ) : (
                          <Button size="sm" onClick={() => setApplyJob(job)}>
                            Apply
                          </Button>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 mt-2 line-clamp-2">{job.description}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {job.skills?.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded text-xs bg-bg-3 text-slate-400 border border-border"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />$
                        {(job.salary_min / 1000).toFixed(0)}k–${(job.salary_max / 1000).toFixed(0)}k
                      </span>
                      {job.remote && <span className="flex items-center gap-1">🌐 Remote</span>}
                      <span>⚡ {job.experience_level}</span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {job.applications_count} applicants
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}

        {filtered.length === 0 && (
          <EmptyState
            icon="🔍"
            title="No jobs found"
            description="Try adjusting your search filters."
            action="Clear Filters"
            onAction={() => {
              setSearch('');
              setRemote(false);
              setLevel('');
            }}
          />
        )}
      </div>

      {/* Apply Modal */}
      <Modal open={!!applyJob} onClose={() => setApplyJob(null)} title={`Apply: ${applyJob?.title}`}>
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-bg-3">
            <p className="text-sm font-medium">{applyJob?.title}</p>
            <p className="text-xs mt-1 text-slate-500">
              {mockCompanies.find((c) => c.id === applyJob?.company_id)?.name}
            </p>
          </div>
          <Textarea label="Cover Letter (optional)" rows={4} placeholder="Tell them why you're a great fit..." />
          <div>
            <label className="text-sm font-medium block mb-2 text-slate-400">Resume</label>
            <div className="flex items-center justify-between p-3 rounded-xl bg-bg-3">
              <span className="text-sm">📄 resume_v2.pdf (Primary)</span>
              <button className="text-xs text-indigo-400 hover:text-indigo-300">Change</button>
            </div>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setApplyJob(null)}>
              Cancel
            </Button>
            <Button onClick={apply} loading={applying}>
              {applying ? 'Submitting...' : 'Submit Application'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
