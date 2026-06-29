import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Card, Button, Badge } from '../components/ui';
import { mockNotifications } from '../utils/mocks';
import type { Notification } from '../types';

export function NotificationsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [notifications, setNotifications] = useState<Notification[]>(
    mockNotifications.filter((n) => n.user_id === user?.id)
  );

  const markRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAll = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    toast('All notifications marked as read.');
  };

  const icons: Record<string, string> = {
    stage_change: '⬡',
    new_application: '📋',
    interview: '📅',
    alert: '🔔',
  };

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Notifications</h2>
        <Button variant="secondary" size="sm" onClick={markAll}>
          Mark all read
        </Button>
      </div>

      <Card>
        {notifications.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔔</div>
            <h3 className="font-semibold mb-2">All caught up!</h3>
            <p className="text-sm text-slate-400">No notifications right now.</p>
          </div>
        )}
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex items-start gap-4 p-4 cursor-pointer hover:bg-bg-3/30 transition-colors ${
              n.read ? 'opacity-60' : ''
            }`}
            onClick={() => markRead(n.id)}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
              style={{ background: n.read ? 'var(--bg-3)' : 'rgba(99, 102, 241, 0.15)' }}
            >
              {icons[n.type] || '🔔'}
            </div>
            <div className="flex-1">
              <p className={`text-sm ${n.read ? 'text-slate-500' : 'text-slate-200'}`}>
                {n.message}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {new Date(n.created_at).toLocaleString()}
              </p>
            </div>
            {!n.read && (
              <div className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0 mt-2" />
            )}
          </div>
        ))}
      </Card>
    </div>
  );
}
