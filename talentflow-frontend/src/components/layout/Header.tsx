import { useState } from 'react';
import { Search, Bell } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Button, Avatar } from '../ui';
import { Link } from 'react-router-dom';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const { user, logout } = useAuth();
  const [search, setSearch] = useState('');

  return (
    <header className="flex items-center gap-4 px-4 lg:px-6 h-16 border-b border-border bg-bg sticky top-0 z-10">
      <h1 className="text-base font-semibold flex-shrink-0">{title}</h1>

      <div className="flex-1 max-w-md relative hidden sm:block ml-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search jobs, candidates..."
          className="w-full pl-8 pr-3 py-1.5 text-sm rounded-lg bg-bg-3 border border-border
            text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
        />
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Link to="/notifications">
          <button className="relative p-2 rounded-lg hover:bg-bg-3 text-slate-400 hover:text-slate-200 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
          </button>
        </Link>

        <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">
          <Avatar initials={user?.avatar || 'U'} size="sm" />
          <span className="hidden lg:inline">{user?.name}</span>
        </div>

        <Button variant="secondary" size="sm" onClick={logout}>
          Sign out
        </Button>
      </div>
    </header>
  );
}
