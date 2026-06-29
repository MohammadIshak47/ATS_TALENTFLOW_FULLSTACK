import { useState } from 'react';
import { Card, CardContent, Button, Badge, Modal } from '../components/ui';
import { mockAssessments, mockJobs } from '../utils/mocks';
import { Plus, Clock, CheckCircle, Trash2, Edit } from 'lucide-react';

export function AssessmentsPage() {
  const [showCreate, setShowCreate] = useState(false);
  const assessments = mockAssessments;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Assessments</h2>
          <p className="text-sm text-slate-400">Create and manage skills tests for your job postings.</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Assessment
        </Button>
      </div>

      <div className="grid gap-4">
        {assessments.map((a) => {
          const job = mockJobs.find((j) => j.id === a.job_id);
          return (
            <Card key={a.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{a.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Linked to: {job?.title || 'Unknown Job'}
                    </p>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1.5 text-sm text-slate-400">
                        <Clock className="w-4 h-4" />
                        {a.time_limit} mins
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-slate-400">
                        <CheckCircle className="w-4 h-4" />
                        {a.passing_score}% to pass
                      </div>
                      <Badge variant="secondary">{a.questions_count} questions</Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-rose-400 hover:text-rose-300">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {assessments.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400">No assessments created yet.</p>
          </div>
        )}
      </div>

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Create Assessment">
        <div className="space-y-4 p-4">
          <div>
            <label className="text-sm font-medium block mb-2">Assessment Title</label>
            <input
              type="text"
              placeholder="e.g., Python Skills Test"
              className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Linked Job</label>
            <select
              className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                focus:outline-none focus:border-indigo-500"
            >
              {mockJobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">Time Limit (mins)</label>
              <input
                type="number"
                defaultValue={30}
                className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                  focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Passing Score (%)</label>
              <input
                type="number"
                defaultValue={70}
                className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                  focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowCreate(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowCreate(false)}>Create Assessment</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
