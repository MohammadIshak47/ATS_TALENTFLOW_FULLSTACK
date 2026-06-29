import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { Card, CardContent, Badge, Button, Modal, Input, Textarea, Tabs } from '../components/ui';
import { ScoreRing } from '../components/ui';
import { mockCandidateProfile } from '../utils/mocks';
import type { CandidateProfile, Experience, Education } from '../types';

export function ProfilePage() {
  const toast = useToast();
  const [profile, setProfile] = useState<CandidateProfile>(mockCandidateProfile);
  const [tab, setTab] = useState('personal');
  const [showAddExp, setShowAddExp] = useState(false);
  const [showAddEdu, setShowAddEdu] = useState(false);
  const [expForm, setExpForm] = useState<Omit<Experience, 'id'>>({
    company: '',
    title: '',
    start: '',
    end: '',
    description: '',
  });
  const [eduForm, setEduForm] = useState<Omit<Education, 'id'>>({
    institution: '',
    degree: '',
    field: '',
    start_year: 2020,
    end_year: 2024,
    gpa: '',
  });

  const tabs = [
    { id: 'personal', label: 'Personal' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
  ];

  const saveProfile = () => {
    toast('Profile saved!');
  };

  return (
    <div className="p-6 space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold">My Profile</h2>
        <Button onClick={saveProfile}>Save Changes</Button>
      </div>

      {/* Profile header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold bg-gradient-to-br from-indigo-500 to-indigo-600 text-white">
              {profile.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold">{profile.name}</h3>
              <p className="text-sm text-slate-400">{profile.headline}</p>
              <p className="text-sm text-slate-500 mt-1">
                📍 {profile.location} · {profile.email}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <Badge color={profile.status === 'actively_looking' ? 'emerald' : 'slate'}>
                  {profile.status === 'actively_looking' ? '🟢 Open to work' : '🔴 Not looking'}
                </Badge>
                <Badge color="indigo">
                  💰 ${(profile.desired_salary_min! / 1000).toFixed(0)}k–${(profile.desired_salary_max! / 1000).toFixed(0)}k
                </Badge>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <ScoreRing score={profile.resume_score} size={64} />
              <span className="text-xs text-slate-500">ATS Score</span>
            </div>
          </div>
          <div className="mt-4">
            <Textarea
              rows={2}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              placeholder="Write a short bio..."
            />
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {/* Personal */}
      {tab === 'personal' && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
              <Input
                label="Phone"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              />
              <Input
                label="Location"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              />
              <Input
                label="Min Desired Salary ($)"
                type="number"
                value={profile.desired_salary_min}
                onChange={(e) => setProfile({ ...profile, desired_salary_min: Number(e.target.value) })}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Experience */}
      {tab === 'experience' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button size="sm" onClick={() => setShowAddExp(true)}>
              + Add Experience
            </Button>
          </div>
          {profile.experiences.map((exp) => (
            <Card key={exp.id}>
              <CardContent className="p-5">
                <div className="flex justify-between">
                  <div>
                    <h4 className="font-semibold">{exp.title}</h4>
                    <p className="text-sm text-indigo-400">{exp.company}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {exp.start} – {exp.end}
                    </p>
                    <p className="text-sm text-slate-400 mt-2">{exp.description}</p>
                  </div>
                  <button
                    className="text-xs text-rose-400 hover:text-rose-300"
                    onClick={() => {
                      setProfile({
                        ...profile,
                        experiences: profile.experiences.filter((e) => e.id !== exp.id),
                      });
                      toast('Experience removed.', 'info');
                    }}
                  >
                    Remove
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Education */}
      {tab === 'education' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button size="sm" onClick={() => setShowAddEdu(true)}>
              + Add Education
            </Button>
          </div>
          {profile.educations.map((edu) => (
            <Card key={edu.id}>
              <CardContent className="p-5">
                <div className="flex justify-between">
                  <div>
                    <h4 className="font-semibold">{edu.institution}</h4>
                    <p className="text-sm text-indigo-400">
                      {edu.degree} in {edu.field}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {edu.start_year} – {edu.end_year} · GPA: {edu.gpa}
                    </p>
                  </div>
                  <button
                    className="text-xs text-rose-400 hover:text-rose-300"
                    onClick={() => {
                      setProfile({
                        ...profile,
                        educations: profile.educations.filter((e) => e.id !== edu.id),
                      });
                      toast('Removed.', 'info');
                    }}
                  >
                    Remove
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Skills */}
      {tab === 'skills' && (
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {profile.skills.map((s) => (
                <span
                  key={s}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm bg-indigo-500/15 text-indigo-300 border border-indigo-500/20"
                >
                  {s}
                  <button
                    className="ml-1 opacity-60 hover:opacity-100"
                    onClick={() =>
                      setProfile({
                        ...profile,
                        skills: profile.skills.filter((x) => x !== s),
                      })
                    }
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                id="skill-input"
                placeholder="Add a skill..."
                className="flex-1"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.currentTarget.value) {
                    setProfile({
                      ...profile,
                      skills: [...profile.skills, e.currentTarget.value],
                    });
                    e.currentTarget.value = '';
                  }
                }}
              />
              <Button
                size="sm"
                onClick={() => {
                  const inp = document.getElementById('skill-input') as HTMLInputElement;
                  if (inp?.value) {
                    setProfile({ ...profile, skills: [...profile.skills, inp.value] });
                    inp.value = '';
                    toast('Skill added!');
                  }
                }}
              >
                Add
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add Experience Modal */}
      <Modal open={showAddExp} onClose={() => setShowAddExp(false)} title="Add Experience">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Job Title"
              placeholder="Software Engineer"
              value={expForm.title}
              onChange={(e) => setExpForm({ ...expForm, title: e.target.value })}
            />
            <Input
              label="Company"
              placeholder="Acme Corp"
              value={expForm.company}
              onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
            />
            <Input
              label="Start"
              placeholder="Jan 2023"
              value={expForm.start}
              onChange={(e) => setExpForm({ ...expForm, start: e.target.value })}
            />
            <Input
              label="End"
              placeholder="Present"
              value={expForm.end}
              onChange={(e) => setExpForm({ ...expForm, end: e.target.value })}
            />
          </div>
          <Textarea
            label="Description"
            rows={3}
            value={expForm.description}
            onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
          />
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowAddExp(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setProfile({
                  ...profile,
                  experiences: [...profile.experiences, { id: Date.now().toString(), ...expForm }],
                });
                setShowAddExp(false);
                toast('Experience added!');
              }}
            >
              Add
            </Button>
          </div>
        </div>
      </Modal>

      {/* Add Education Modal */}
      <Modal open={showAddEdu} onClose={() => setShowAddEdu(false)} title="Add Education">
        <div className="space-y-4">
          <Input
            label="Institution"
            placeholder="University name"
            value={eduForm.institution}
            onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Degree"
              placeholder="B.Sc."
              value={eduForm.degree}
              onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
            />
            <Input
              label="Field"
              placeholder="Computer Science"
              value={eduForm.field}
              onChange={(e) => setEduForm({ ...eduForm, field: e.target.value })}
            />
            <Input
              label="Start Year"
              type="number"
              value={eduForm.start_year}
              onChange={(e) => setEduForm({ ...eduForm, start_year: Number(e.target.value) })}
            />
            <Input
              label="End Year"
              type="number"
              value={eduForm.end_year}
              onChange={(e) => setEduForm({ ...eduForm, end_year: Number(e.target.value) })}
            />
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowAddEdu(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setProfile({
                  ...profile,
                  educations: [...profile.educations, { id: Date.now().toString(), ...eduForm }],
                });
                setShowAddEdu(false);
                toast('Education added!');
              }}
            >
              Add
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
