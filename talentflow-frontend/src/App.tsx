import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth, ToastProvider } from './contexts';
import { Sidebar, Header } from './components/layout';
import {
  LoginPage,
  DashboardPage,
  JobsPage,
  PipelinePage,
  AnalyticsPage,
  InterviewsPage,
  JobBoardPage,
  ProfilePage,
  NotificationsPage,
  CandidatesPage,
  AIMatchPage,
  AssessmentsPage,
  CompanyPage,
  BillingPage,
  ResumePage,
  SavedJobsPage,
} from './pages';

function AppLayout() {
  const { user, isLoading } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Auto-collapse sidebar on mobile
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCollapsed(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0f0f13] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold">T</span>
          </div>
          <div className="text-slate-400 text-sm">Loading...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  const isRecruiter = user.role !== 'candidate';

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path === '/jobs') return isRecruiter ? 'Jobs' : 'Find Jobs';
    if (path === '/pipeline') return 'Pipeline';
    if (path === '/candidates') return 'Candidates';
    if (path === '/interviews') return 'Interviews';
    if (path === '/analytics') return 'Analytics';
    if (path === '/assessments') return 'Assessments';
    if (path === '/company') return 'Company';
    if (path === '/billing') return 'Billing';
    if (path === '/notifications') return 'Notifications';
    if (path === '/applications') return 'My Applications';
    if (path === '/profile') return 'My Profile';
    if (path === '/resume') return 'Resume';
    if (path === '/saved') return 'Saved Jobs';
    if (path === '/ai-match') return 'AI Match';
    return 'TalentFlow';
  };

  return (
    <div className="flex min-h-screen bg-[#0f0f13]">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title={getPageTitle()} />
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <Routes>
            {/* Recruiter Routes */}
            {isRecruiter ? (
              <>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/jobs" element={<JobsPage />} />
                <Route path="/pipeline" element={<PipelinePage />} />
                <Route path="/candidates" element={<CandidatesPage />} />
                <Route path="/interviews" element={<InterviewsPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/assessments" element={<AssessmentsPage />} />
                <Route path="/company" element={<CompanyPage />} />
                <Route path="/billing" element={<BillingPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </>
            ) : (
              <>
                {/* Candidate Routes */}
                <Route path="/" element={<Navigate to="/jobs" replace />} />
                <Route path="/jobs" element={<JobBoardPage />} />
                <Route path="/applications" element={<DashboardPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/resume" element={<ResumePage />} />
                <Route path="/saved" element={<SavedJobsPage />} />
                <Route path="/interviews" element={<InterviewsPage />} />
                <Route path="/ai-match" element={<AIMatchPage />} />
                <Route path="*" element={<Navigate to="/jobs" replace />} />
              </>
            )}
            {/* Shared Routes */}
            <Route path="/notifications" element={<NotificationsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <AppLayout />
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
