import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { Card, Badge, Button, ScoreRing } from '../components/ui';
import { Avatar } from '../components/ui';
import type { CandidateProfile } from '../types';

export function CandidatesPage() {
  const toast = useToast();
  const [search, setSearch] = useState('');

  const candidates: (CandidateProfile & { avatar: string })[] = [
    { id: '3', name: 'Alex Hossain', email: 'alex@gmail.com', avatar: 'AH', skills: ['Python', 'FastAPI', 'React'], resume_score: 82, status: 'actively_looking', location: 'Dhaka, BD', headline: '', educations: [], experiences: [], languages: [], certifications: [] },
    { id: '4', name: 'Priya Patel', email: 'priya@email.com', avatar: 'PP', skills: ['React', 'TypeScript', 'Node.js'], resume_score: 74, status: 'open', location: 'Mumbai, IN', headline: '', educations: [], experiences: [], languages: [], certifications: [] },
    { id: '5', name: 'Jake Wilson', email: 'jake@email.com', avatar: 'JW', skills: ['Django', 'PostgreSQL', 'AWS'], resume_score: 66, status: 'not_looking', location: 'London, UK', headline: '', educations: [], experiences: [], languages: [], certifications: [] },
    { id: '6', name: 'Fatima Malik', email: 'fatima@email.com', avatar: 'FM', skills: ['React', 'Vue', 'Tailwind'], resume_score: 88, status: 'actively_looking', location: 'Lahore, PK', headline: '', educations: [], experiences: [], languages: [], certifications: [] },
    { id: '7', name: 'Chris Lee', email: 'chris@email.com', avatar: 'CL', skills: ['Python', 'Data Science', 'SQL'], resume_score: 41, status: 'not_looking', location: 'NYC, US', headline: '', educations: [], experiences: [], languages: [], certifications: [] },
  ];

  const filtered = candidates.filter(
    (c) =>
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6 space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold">Candidates</h2>
        <div className="flex gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidates..."
            className="px-3 py-2 rounded-lg bg-bg-3 border border-border text-sm text-slate-200 w-[200px]
              placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <select className="px-3 py-2 rounded-lg bg-bg-3 border border-border text-sm text-slate-200">
            <option>All Statuses</option>
            <option>Actively Looking</option>
            <option>Open</option>
          </select>
        </div>
      </div>

      <Card>
        {filtered.map((c, i) => (
          <div
            key={c.id}
            className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 hover:bg-bg-3/30 transition-colors ${
              i < filtered.length - 1 ? 'border-b border-border' : ''
            }`}
          >
            <Avatar
              initials={c.avatar}
              size="md"
              color={['#6366f1', '#10b981', '#f59e0b', '#0ea5e9', '#f43f5e'][i % 5]}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">{c.name}</p>
              <p className="text-xs text-slate-500">
                {c.email} · 📍{c.location}
              </p>
              <div className="flex flex-wrap gap-1 mt-1">
                {c.skills.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded text-xs bg-bg-3 text-slate-400 border border-border"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <Badge
              color={
                c.status === 'actively_looking'
                  ? 'emerald'
                  : c.status === 'open'
                  ? 'amber'
                  : 'slate'
              }
            >
              {c.status.replace('_', ' ')}
            </Badge>
            <ScoreRing score={c.resume_score} size={40} />
            <Button
              variant="secondary"
              size="sm"
              onClick={() => toast(`Viewing ${c.name}'s profile`)}
            >
              View Profile
            </Button>
          </div>
        ))}
      </Card>
    </div>
  );
}
