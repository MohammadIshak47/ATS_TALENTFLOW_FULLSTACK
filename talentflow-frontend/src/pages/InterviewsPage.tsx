import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Card, Badge, Button, Modal, Input, Select } from '../components/ui';
import { mockInterviews, mockApplications, mockJobs } from '../utils/mocks';
import type { Interview } from '../types';
import { Plus } from 'lucide-react';

export function InterviewsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [interviews, setInterviews] = useState<Interview[]>(mockInterviews);
  const [showSchedule, setShowSchedule] = useState(false);
  const [form, setForm] = useState({
    date: '',
    time: '',
    type: 'Technical',
    link: '',
    interviewer: '',
  });

  const schedule = () => {
    const newInterview: Interview = {
      id: Date.now().toString(),
      application_id: '1',
      scheduled_at: `${form.date}T${form.time}:00`,
      interviewer: form.interviewer || user?.name || 'Recruiter',
      type: form.type,
      link: form.link,
      status: 'scheduled',
    };
    setInterviews([...interviews, newInterview]);
    setShowSchedule(false);
    toast('Interview scheduled!');
  };

  const cancelInterview = (id: string) => {
    setInterviews(interviews.filter((i) => i.id !== id));
    toast('Interview cancelled.', 'info');
  };

  const isRecruiter = user?.role !== 'candidate';

  return (
    <div className="p-6 space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold">Interviews</h2>
        {isRecruiter && (
          <Button onClick={() => setShowSchedule(true)}>
            <Plus className="w-4 h-4" />
            Schedule Interview
          </Button>
        )}
      </div>

      <div className="grid gap-4">
        {interviews.map((iv) => {
          const app = mockApplications.find((a) => a.id === iv.application_id);
          const dt = new Date(iv.scheduled_at);
          return (
            <Card key={iv.id} hover>
              <div className="p-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl flex flex-col items-center justify-center bg-indigo-500/15">
                      <span className="text-lg font-bold text-indigo-300">{dt.getDate()}</span>
                      <span className="text-xs text-slate-500">
                        {dt.toLocaleString('default', { month: 'short' })}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold">{app?.candidate.name || 'Candidate'}</h3>
                      <p className="text-sm text-slate-400">
                        {iv.type} Interview · {dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      <p className="text-sm mt-1 text-slate-500">
                        Interviewer: {iv.interviewer}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge color={iv.status === 'scheduled' ? 'emerald' : 'slate'}>
                      {iv.status}
                    </Badge>
                    <a
                      href={iv.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-indigo-400 hover:text-indigo-300"
                    >
                      Join Meeting
                    </a>
                    <button
                      className="text-xs text-rose-400 hover:text-rose-300"
                      onClick={() => cancelInterview(iv.id)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}

        {interviews.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📅</div>
            <h3 className="font-semibold mb-2">No interviews scheduled</h3>
            <p className="text-sm text-slate-400">
              Schedule your first interview from the Pipeline view.
            </p>
          </div>
        )}
      </div>

      <Modal open={showSchedule} onClose={() => setShowSchedule(false)} title="Schedule Interview">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Date"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            <Input
              label="Time"
              type="time"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
            />
          </div>
          <Select
            label="Interview Type"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            options={[
              { value: 'Technical', label: 'Technical' },
              { value: 'Cultural Fit', label: 'Cultural Fit' },
              { value: 'HR Screening', label: 'HR Screening' },
              { value: 'Final Round', label: 'Final Round' },
            ]}
          />
          <Input
            label="Meeting Link"
            placeholder="https://meet.google.com/..."
            value={form.link}
            onChange={(e) => setForm({ ...form, link: e.target.value })}
          />
          <Input
            label="Interviewer"
            placeholder={user?.name}
            value={form.interviewer}
            onChange={(e) => setForm({ ...form, interviewer: e.target.value })}
          />
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowSchedule(false)}>
              Cancel
            </Button>
            <Button onClick={schedule}>Schedule</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
