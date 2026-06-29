import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Button } from '../components/ui';
import { CheckCircle } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const toast = useToast();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('admin@acme.com');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState<'candidate' | 'recruiter'>('candidate');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      await login({ email, password });
      toast('Welcome back!');
      navigate('/');
    } catch (err) {
      setError('Invalid credentials. Try a demo account below.');
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || password.length < 6) {
      setError('Please fill in your name, email, and a password of at least 6 characters.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await register({ name, email, password, role });
      toast('Account created! Welcome to TalentFlow.');
      navigate('/');
    } catch (err: any) {
      setError(err?.message || 'Could not create account. That email may already be registered.');
      setLoading(false);
    }
  };

  const demoAccounts = [
    { label: 'Company Admin', email: 'admin@acme.com', role: 'company_admin' },
    { label: 'Recruiter', email: 'recruiter@acme.com', role: 'recruiter' },
    { label: 'Candidate', email: 'candidate@gmail.com', role: 'candidate' },
  ];

  return (
    <div className="min-h-screen flex bg-[#0f0f13]">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 bg-[#17171f] border-r border-[#2d2d3f]">
        <div>
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-indigo-500 to-indigo-600">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-xl font-bold text-white">TalentFlow</span>
          </div>
          <h1 className="text-4xl font-bold leading-tight mb-6 text-white">
            The ATS that
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-indigo-300 bg-clip-text text-transparent">
              works for you.
            </span>
          </h1>
          <p className="text-base text-slate-400">
            Full-stack applicant tracking with AI matching, Kanban pipeline, analytics
            dashboards, and assessment tools — all in one place.
          </p>
        </div>

        <div className="space-y-4">
          {[
            '5-stage configurable hiring pipeline',
            'AI candidate-job matching scores',
            'Real-time analytics & funnel insights',
            'Assessment builder with auto-grading',
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full flex items-center justify-center bg-indigo-500/20">
                <CheckCircle className="w-3 h-3 text-indigo-400" />
              </div>
              <span className="text-sm text-slate-400">{f}</span>
            </div>
          ))}
        </div>

        <div className="text-xs text-slate-500">Built by Mohammad Ishak · TalentFlow ATS v3</div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-bold mb-2 text-white">
            {mode === 'signin' ? 'Sign in' : 'Create your account'}
          </h2>
          <p className="text-sm mb-8 text-slate-400">
            {mode === 'signin' ? 'Welcome back to TalentFlow.' : 'Join TalentFlow as a candidate or recruiter.'}
          </p>

          {mode === 'signin' && (
            <div className="mb-4 p-3 rounded-xl bg-[#1e1e2a] border border-[#2d2d3f]">
              <p className="text-xs mb-2 text-slate-500">Quick demo access:</p>
              <div className="flex gap-2 flex-wrap">
                {demoAccounts.map((a) => (
                  <button
                    key={a.email}
                    className="px-3 py-1.5 text-xs rounded-lg bg-[#17171f] border border-[#2d2d3f] text-slate-300
                      hover:bg-[#252535] hover:border-[#3a3a50] transition-all"
                    onClick={() => {
                      setEmail(a.email);
                      setPassword('password123');
                    }}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="text-sm font-medium block mb-2 text-slate-300">Full name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                    placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            )}

            <div>
              <label className="text-sm font-medium block mb-2 text-slate-300">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                  placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2 text-slate-300">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full px-3 py-2 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f] text-sm text-white
                  placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {mode === 'signup' && (
              <div>
                <label className="text-sm font-medium block mb-2 text-slate-300">I am a...</label>
                <div className="flex gap-2">
                  {(['candidate', 'recruiter'] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setRole(r)}
                      className={`flex-1 px-3 py-2 rounded-lg text-sm border transition-all ${
                        role === r
                          ? 'bg-indigo-500/15 border-indigo-500 text-indigo-300'
                          : 'bg-[#1e1e2a] border-[#2d2d3f] text-slate-400'
                      }`}
                    >
                      {r === 'candidate' ? 'Candidate' : 'Recruiter / Company'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {error && <p className="text-sm text-rose-400">{error}</p>}

            <Button
              className="w-full"
              onClick={mode === 'signin' ? handleLogin : handleRegister}
              loading={loading}
            >
              {loading
                ? mode === 'signin'
                  ? 'Signing in...'
                  : 'Creating account...'
                : mode === 'signin'
                ? 'Sign in'
                : 'Create account'}
            </Button>
          </div>

          <div className="flex gap-4 mt-6 text-sm text-slate-500">
            <button
              className="hover:text-indigo-400 transition-colors"
              onClick={() => {
                setMode(mode === 'signin' ? 'signup' : 'signin');
                setError('');
              }}
            >
              {mode === 'signin' ? 'Create account' : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}