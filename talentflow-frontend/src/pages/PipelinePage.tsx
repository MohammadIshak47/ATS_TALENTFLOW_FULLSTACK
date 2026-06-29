import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { Card, Badge, Button, Modal, Textarea, ScoreRing, EmptyState } from '../components/ui';
import { Avatar } from '../components/ui';
import { mockJobs, mockStages, mockApplications } from '../utils/mocks';
import type { Application } from '../types';

export function PipelinePage() {
  const toast = useToast();
  const [selectedJob, setSelectedJob] = useState('1');
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  const job = mockJobs.find((j) => j.id === selectedJob);
  const stages = mockStages.filter((s) => s.company_id === '1').sort((a, b) => a.order - b.order);
  const jobApps = applications.filter((a) => a.job_id === selectedJob);

  const handleDrop = (stageId: string) => {
    if (!draggingId) return;
    setApplications(
      applications.map((a) => (a.id === draggingId ? { ...a, stage_id: stageId } : a))
    );
    toast(`Candidate moved to ${stages.find((s) => s.id === stageId)?.name}`);
    setDraggingId(null);
  };

  const moveCandidate = (appId: string, stageId: string) => {
    setApplications(applications.map((a) => (a.id === appId ? { ...a, stage_id: stageId } : a)));
    if (selectedApp?.id === appId) {
      setSelectedApp({ ...selectedApp, stage_id: stageId });
    }
    toast(`Moved to ${stages.find((s) => s.id === stageId)?.name}`);
  };

  const rejectCandidate = (appId: string) => {
    setApplications(
      applications.map((a) => (a.id === appId ? { ...a, stage_id: '6', status: 'rejected' } : a))
    );
    setSelectedApp(null);
    toast('Candidate rejected.', 'error');
  };

  return (
    <div className="p-6 space-y-5 h-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold">Pipeline</h2>
        <select
          value={selectedJob}
          onChange={(e) => setSelectedJob(e.target.value)}
          className="px-3 py-2 rounded-lg bg-bg-3 border border-border text-sm text-slate-200"
        >
          {mockJobs
            .filter((j) => j.company_id === '1')
            .map((j) => (
              <option key={j.id} value={j.id}>
                {j.title}
              </option>
            ))}
        </select>
      </div>

      <div className="flex items-center gap-2 text-sm text-slate-400">
        <span>{job?.title}</span>
        <span className="text-slate-600">·</span>
        <span>{jobApps.length} candidates in pipeline</span>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin" style={{ minHeight: 400 }}>
        {stages.map((stage) => {
          const stageApps = jobApps.filter((a) => a.stage_id === stage.id);
          return (
            <div
              key={stage.id}
              className="flex-shrink-0 w-[220px] sm:w-[240px] bg-bg-2 border border-border rounded-xl"
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(stage.id)}
            >
              {/* Column header */}
              <div className="flex items-center justify-between p-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: stage.color }} />
                  <span className="text-sm font-medium">{stage.name}</span>
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ background: `${stage.color}20`, color: stage.color }}
                >
                  {stageApps.length}
                </span>
              </div>

              {/* Cards */}
              <div className="p-2 space-y-2 min-h-[200px]">
                {stageApps.map((app) => (
                  <div
                    key={app.id}
                    draggable
                    onDragStart={() => setDraggingId(app.id)}
                    onClick={() => setSelectedApp(app)}
                    className="p-3 bg-bg-3 border border-border rounded-lg cursor-grab hover:border-border-2 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Avatar
                        initials={app.candidate.avatar || 'U'}
                        size="sm"
                        color={['#6366f1', '#10b981', '#f59e0b', '#0ea5e9', '#f43f5e'][Number(app.id) % 5]}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{app.candidate.name}</p>
                        <p className="text-xs truncate text-slate-500">{app.applied_at}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <ScoreRing score={app.score} size={34} />
                    </div>
                  </div>
                ))}
                {stageApps.length === 0 && (
                  <div className="text-center py-8 text-xs text-slate-600">Drop here</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Application Detail Modal */}
      <Modal open={!!selectedApp} onClose={() => setSelectedApp(null)} title="Application Details" wide>
        {selectedApp && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar
                initials={selectedApp.candidate.avatar || 'U'}
                size="lg"
                color={['#6366f1', '#10b981', '#f59e0b', '#0ea5e9', '#f43f5e'][Number(selectedApp.id) % 5]}
              />
              <div className="flex-1">
                <h3 className="font-bold text-lg">{selectedApp.candidate.name}</h3>
                <p className="text-sm text-slate-400">{selectedApp.candidate.email}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: `${mockStages.find((s) => s.id === selectedApp.stage_id)?.color}20`,
                      color: mockStages.find((s) => s.id === selectedApp.stage_id)?.color,
                    }}
                  >
                    {mockStages.find((s) => s.id === selectedApp.stage_id)?.name}
                  </span>
                </div>
              </div>
              <ScoreRing score={selectedApp.score} size={64} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {stages
                .filter((s) => s.id !== selectedApp.stage_id)
                .slice(0, 4)
                .map((s) => (
                  <Button
                    key={s.id}
                    variant="secondary"
                    size="sm"
                    onClick={() => moveCandidate(selectedApp.id, s.id)}
                  >
                    Move to {s.name}
                  </Button>
                ))}
            </div>

            <div>
              <label className="text-sm font-medium block mb-2 text-slate-400">Add Note</label>
              <Textarea
                rows={2}
                placeholder="Internal notes about this candidate..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <Button
                size="sm"
                className="mt-2"
                onClick={() => {
                  setNoteText('');
                  toast('Note saved!');
                }}
              >
                Save Note
              </Button>
            </div>

            <div className="flex gap-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => toast('Interview scheduling coming!')}
              >
                Schedule Interview
              </Button>
              <Button
                variant="danger"
                className="flex-1"
                onClick={() => rejectCandidate(selectedApp.id)}
              >
                Reject
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
