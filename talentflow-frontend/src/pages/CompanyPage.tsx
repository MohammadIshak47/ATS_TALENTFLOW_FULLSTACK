import { useState } from 'react';
import { Card, CardContent, Button, Badge, Modal } from '../components/ui';
import { mockCompanies, mockTeamMembers, mockPlans } from '../utils/mocks';
import { Building2, Globe, Users, Settings, Edit } from 'lucide-react';

export function CompanyPage() {
  const [showEdit, setShowEdit] = useState(false);
  const company = mockCompanies[0];
  const team = mockTeamMembers;
  const currentPlan = mockPlans.find((p) => p.id === '2');

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Company Settings</h2>
          <p className="text-sm text-slate-400">Manage your company profile and team.</p>
        </div>
        <Button variant="secondary" onClick={() => setShowEdit(true)}>
          <Edit className="w-4 h-4 mr-2" />
          Edit
        </Button>
      </div>

      {/* Company Info */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">{company.logo}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold">{company.name}</h3>
              <p className="text-sm text-slate-400 mt-1">{company.description}</p>
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Building2 className="w-4 h-4" />
                  {company.industry}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Users className="w-4 h-4" />
                  {company.size} employees
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Globe className="w-4 h-4" />
                  <a href={company.website} className="hover:text-indigo-400" target="_blank" rel="noreferrer">
                    {company.website}
                  </a>
                </div>
              </div>
            </div>
            <Badge variant={company.plan === 'pro' ? 'success' : 'secondary'}>
              {company.plan.charAt(0).toUpperCase() + company.plan.slice(1)} Plan
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Current Plan */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Current Plan: {currentPlan?.name}</h3>
              <p className="text-sm text-slate-400 mt-1">
                ${currentPlan?.price}/month · {currentPlan?.max_active_jobs} active jobs ·{' '}
                {currentPlan?.max_team_members} team members
              </p>
            </div>
            <Button variant="secondary">
              <Settings className="w-4 h-4 mr-2" />
              Change Plan
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Team */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Team Members ({team.length})</h3>
            <Button size="sm">
              <Users className="w-4 h-4 mr-2" />
              Invite
            </Button>
          </div>
          <div className="space-y-3">
            {team.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-3 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-sm font-medium text-indigo-300">
                    {member.avatar}
                  </div>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-xs text-slate-400">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">{member.role}</Badge>
                  <span className="text-xs text-slate-500">Joined {member.joined}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Modal open={showEdit} onClose={() => setShowEdit(false)} title="Edit Company">
        <div className="space-y-4 p-4">
          <div>
            <label className="text-sm font-medium block mb-2">Company Name</label>
            <input
              type="text"
              defaultValue={company.name}
              className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Industry</label>
            <input
              type="text"
              defaultValue={company.industry}
              className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Description</label>
            <textarea
              rows={3}
              defaultValue={company.description}
              className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Website</label>
            <input
              type="url"
              defaultValue={company.website}
              className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowEdit(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowEdit(false)}>Save Changes</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
