import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { useAuth } from '../../contexts/AuthContext';
import { Avatar } from '../ui';
import {
  LayoutDashboard,
  Briefcase,
  GitBranch,
  Users,
  Calendar,
  BarChart3,
  FileText,
  Building2,
  CreditCard,
  Bell,
  Search,
  UserCircle,
  FileText as FileTextIcon,
  Bookmark,
  Sparkles,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const recruiterNav = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { id: 'jobs', icon: Briefcase, label: 'Jobs', path: '/jobs' },
  { id: 'pipeline', icon: GitBranch, label: 'Pipeline', path: '/pipeline' },
  { id: 'candidates', icon: Users, label: 'Candidates', path: '/candidates' },
  { id: 'interviews', icon: Calendar, label: 'Interviews', path: '/interviews' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { id: 'assessments', icon: FileText, label: 'Assessments', path: '/assessments' },
  { id: 'company', icon: Building2, label: 'Company', path: '/company' },
  { id: 'billing', icon: CreditCard, label: 'Billing', path: '/billing' },
];

const candidateNav = [
  { id: 'job-board', icon: Search, label: 'Find Jobs', path: '/jobs' },
  { id: 'applications', icon: FileTextIcon, label: 'My Applications', path: '/applications' },
  { id: 'profile', icon: UserCircle, label: 'Profile', path: '/profile' },
  { id: 'resume', icon: FileText, label: 'Resume', path: '/resume' },
  { id: 'saved', icon: Bookmark, label: 'Saved Jobs', path: '/saved' },
  { id: 'interviews', icon: Calendar, label: 'Interviews', path: '/interviews' },
  { id: 'ai-match', icon: Sparkles, label: 'AI Match', path: '/ai-match' },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();
  const { user } = useAuth();
  const isRecruiter = user?.role !== 'candidate';
  const nav = isRecruiter ? recruiterNav : candidateNav;

  return (
    <aside
      className={cn(
        'flex flex-col h-screen sticky top-0 flex-shrink-0 transition-all duration-300',
        'bg-bg-2 border-r border-border'
      )}
      style={{ width: collapsed ? 64 : 220 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 h-16 px-4 border-b border-border">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-indigo-500 to-indigo-600">
          <span className="text-white font-bold text-sm">T</span>
        </div>
        {!collapsed && <span className="font-bold text-base">TalentFlow</span>}
        <button
          onClick={onToggle}
          className="ml-auto w-6 h-6 flex items-center justify-center rounded text-slate-500 hover:text-slate-300 hover:bg-bg-3 transition-colors"
        >
          {collapsed ? <ChevronsRight className="w-4 h-4" /> : <ChevronsLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {nav.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                isActive
                  ? 'bg-indigo-500/12 text-indigo-300 border-l-2 border-indigo-500'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-bg-3'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Notifications */}
      <div className="p-2 border-t border-border">
        <Link
          to="/notifications"
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all',
            location.pathname === '/notifications'
              ? 'bg-indigo-500/12 text-indigo-300'
              : 'text-slate-400 hover:text-slate-200 hover:bg-bg-3'
          )}
        >
          <Bell className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Notifications</span>}
          {!collapsed && (
            <span className="ml-auto px-2 py-0.5 text-xs rounded-full bg-rose-500 text-white">
              2
            </span>
          )}
        </Link>
      </div>

      {/* User */}
      <div className="p-2 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-2">
          <Avatar initials={user?.avatar || 'U'} size="sm" />
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="text-xs font-semibold truncate">{user?.name}</p>
              <p className="text-xs truncate text-slate-500">{user?.role?.replace('_', ' ')}</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
