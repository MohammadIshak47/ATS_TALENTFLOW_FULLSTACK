import { useEffect, useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { Card, CardContent, Badge, Button, Modal, Input, Textarea, Select, EmptyState, Skeleton } from '../components/ui';
import { jobsApi } from '../api/jobs';
import type { Job, JobStatus } from '../types';
import { Plus, MapPin, DollarSign, Users, Calendar } from 'lucide-react';

const statusColors: Record<JobStatus, 'emerald' | 'slate' | 'amber' | 'rose'> = {
  published: 'emerald',
  draft: 'slate',
  paused: 'amber',
  closed: 'rose',
};

export function JobsPage() {
  const toast = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [filter, setFilter] = useState<JobStatus | 'all'>('all');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: '',
    department: '',
    salary_min: '',
    salary_max: '',
    remote: true,
    experience_level: 'mid' as 'junior' | 'mid' | 'senior',
    description: '',
    skills: '',
  });

  async function loadJobs() {
    try {
      const result = await jobsApi.list();
      setJobs(result);
    } catch (err) {
      toast('Could not load jobs');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
  }, []);

  const filtered = filter === 'all' ? jobs : jobs.filter((j) => j.status === filter);

  const createJob = async () => {
    if (!form.title.trim()) {
      toast('Job title is required');
      return;
    }

    setIsSaving(true);
    try {
      await jobsApi.create({
        title: form.title,
        department: form.department,
        salary_min: Number(form.salary_min) || 0,
        salary_max: Number(form.salary_max) || 0,
        experience_level: form.experience_level,
        type: 'full_time',
        remote: form.remote,
        description: form.description,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        status: 'draft',
      });
      setShowModal(false);
      setForm({
        title: '',
        department: '',
        salary_min: '',
        salary_max: '',
        remote: true,
        experience_level: 'mid',
        description: '',
        skills: '',
      });
      toast("Job created! It's saved as a draft.");
      await loadJobs();
    } catch (err: any) {
      toast(err?.message || 'Could not create job');
    } finally {
      setIsSaving(false);
    }
  };

  const publishJob = async (id: string) => {
    try {
      await jobsApi.publish(id);
      toast('Job published!');
      await loadJobs();
    } catch (err: any) {
      toast(err?.message || 'Could not publish job');
    }
  };

  const pauseJob = async (id: string) => {
    try {
      await jobsApi.pause(id);
      toast('Job paused.');
      await loadJobs();
    } catch (err: any) {
      toast(err?.message || 'Could not pause job');
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-10 w-48" />
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Jobs</h2>
          <p className="text-sm text-slate-400">
            Manage your open positions and hiring pipeline.
          </p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4" />
          New Job
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {(['all', 'published', 'draft', 'paused', 'closed'] as const).map((f) => (
          <button
            key={f}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              filter === f
                ? 'bg-indigo-500/15 text-indigo-300'
                : 'text-slate-400 hover:text-slate-200 hover:bg-bg-3'
            }`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Jobs list */}
      <div className="grid gap-4">
        {filtered.map((job) => (
          <Card key={job.id} hover>
            <CardContent className="p-5">
              <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="font-semibold">{job.title}</h3>
                    <Badge color={statusColors[job.status]}>{job.status}</Badge>
                    {job.remote && <Badge color="sky">Remote</Badge>}
                  </div>
                  <p className="text-sm text-slate-400 mb-3 line-clamp-2">{job.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {job.skills?.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded text-xs bg-bg-3 text-slate-400 border border-border"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />$
                      {(job.salary_min / 1000).toFixed(0)}k–${(job.salary_max / 1000).toFixed(0)}k
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {job.applications_count} applicants
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(job.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
                  <Button variant="secondary" size="sm" onClick={() => toast(`Viewing ${job.title}`)}>
                    View
                  </Button>
                  {job.status === 'draft' && (
                    <Button size="sm" onClick={() => publishJob(job.id)}>
                      Publish
                    </Button>
                  )}
                  {job.status === 'published' && (
                    <Button variant="secondary" size="sm" onClick={() => pauseJob(job.id)}>
                      Pause
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filtered.length === 0 && (
          <EmptyState
            icon="💼"
            title="No jobs found"
            description="Create your first job posting to start hiring."
            action="+ New Job"
            onAction={() => setShowModal(true)}
          />
        )}
      </div>

      {/* Create Job Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Create New Job" wide>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Job Title *"
              placeholder="e.g. Senior Python Developer"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <Input
              label="Department"
              placeholder="Engineering"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Min Salary ($)"
              type="number"
              placeholder="70000"
              value={form.salary_min}
              onChange={(e) => setForm({ ...form, salary_min: e.target.value })}
            />
            <Input
              label="Max Salary ($)"
              type="number"
              placeholder="100000"
              value={form.salary_max}
              onChange={(e) => setForm({ ...form, salary_max: e.target.value })}
            />
            <Select
              label="Experience"
              value={form.experience_level}
              onChange={(e) => setForm({ ...form, experience_level: e.target.value as 'junior' | 'mid' | 'senior' })}
              options={[
                { value: 'junior', label: 'Junior' },
                { value: 'mid', label: 'Mid-level' },
                { value: 'senior', label: 'Senior' },
              ]}
            />
          </div>
          <Input
            label="Skills (comma-separated)"
            placeholder="Python, FastAPI, PostgreSQL"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
          />
          <Textarea
            label="Job Description"
            rows={4}
            placeholder="Describe the role, responsibilities, and requirements..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="remote"
              checked={form.remote}
              onChange={(e) => setForm({ ...form, remote: e.target.checked })}
              className="rounded border-border"
            />
            <label htmlFor="remote" className="text-sm text-slate-400">
              This is a remote position
            </label>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)} disabled={isSaving}>
              Cancel
            </Button>
            <Button onClick={createJob} disabled={isSaving}>
              {isSaving ? 'Creating...' : 'Create Job'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}