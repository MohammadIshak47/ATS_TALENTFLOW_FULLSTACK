import { useState } from 'react';
import { Card, CardContent, Button, Badge, EmptyState } from '../components/ui';
import { mockJobs } from '../utils/mocks';
import { Bookmark, MapPin, Briefcase, DollarSign, Trash2 } from 'lucide-react';

export function SavedJobsPage() {
  const [savedJobs, setSavedJobs] = useState(mockJobs.slice(0, 3));

  const handleRemove = (jobId: string) => {
    setSavedJobs(savedJobs.filter((j) => j.id !== jobId));
  };

  if (savedJobs.length === 0) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2">Saved Jobs</h2>
        <p className="text-sm text-slate-400 mb-6">Jobs you've bookmarked for later.</p>
        <EmptyState
          icon={<Bookmark className="w-12 h-12" />}
          title="No saved jobs"
          description="Start saving jobs you're interested in to review them later."
          action="Browse Jobs"
          onAction={() => window.location.href = '/jobs'}
        />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold">Saved Jobs</h2>
        <p className="text-sm text-slate-400">{savedJobs.length} jobs saved for later.</p>
      </div>

      <div className="space-y-4">
        {savedJobs.map((job) => (
          <Card key={job.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{job.title}</h3>
                    <Badge variant={job.status === 'published' ? 'success' : 'secondary'}>
                      {job.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-indigo-400">{job.department}</p>
                  <p className="text-sm text-slate-400 mt-2 line-clamp-2">{job.description}</p>
                  <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-slate-400">
                    <div className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {job.experience_level}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.remote ? 'Remote' : 'On-site'}
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {(job.salary_min / 1000).toFixed(0)}k - {(job.salary_max / 1000).toFixed(0)}k
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {job.skills.slice(0, 4).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2 ml-4">
                  <Button size="sm">Apply Now</Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-rose-400 hover:text-rose-300"
                    onClick={() => handleRemove(job.id)}
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Remove
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
