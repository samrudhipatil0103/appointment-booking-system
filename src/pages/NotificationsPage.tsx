/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { Notification } from '../types';
import { NotificationCard, EmptyState } from '../components/DisplayComponents';
import { Spinner, Button, Card } from '../components/UIComponents';
import { Check, Trash2, Bell } from 'lucide-react';
import toast from 'react-hot-toast';

export const NotificationsPage: React.FC = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifs = async () => {
    if (!user) return;
    try {
      const data = await api.notifications.getNotifications(user.id);
      setNotifications(data);
    } catch (err) {
      toast.error('Failed to load alert history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifs();
  }, [user]);

  const handleMarkRead = async (id: string) => {
    try {
      await api.notifications.markRead(id);
      setNotifications(prev =>
        prev.map(n => (n.id === id ? { ...n, read: true } : n))
      );
      toast.success('Alert marked as read');
    } catch (err) {
      toast.error('Operation failed');
    }
  };

  const handleMarkAllRead = async () => {
    if (!user) return;
    try {
      await api.notifications.markAllRead(user.id);
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      toast.success('All alerts marked as read');
    } catch (err) {
      toast.error('Operation failed');
    }
  };

  const handleClear = async (id: string) => {
    try {
      await api.notifications.clear(id);
      setNotifications(prev => prev.filter(n => n.id !== id));
      toast.success('Alert removed');
    } catch (err) {
      toast.error('Operation failed');
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            <Bell className="w-6 h-6 text-blue-600" />
            Bulletins & Alerts
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            You have <span className="font-bold text-blue-600">{unreadCount}</span> unread notices regarding clinic slots.
          </p>
        </div>

        {notifications.length > 0 && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1.5"
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0}
            >
              <Check className="w-4 h-4" />
              Mark all read
            </Button>
          </div>
        )}
      </div>

      {notifications.length > 0 ? (
        <Card className="p-6 border border-gray-100 space-y-4">
          {notifications.map((notif) => (
            <NotificationCard
              key={notif.id}
              notification={notif}
              onMarkRead={() => handleMarkRead(notif.id)}
              onClear={() => handleClear(notif.id)}
            />
          ))}
        </Card>
      ) : (
        <EmptyState
          title="All caught up!"
          description="You do not have any new clinic slot notifications or diagnostic bulletins at this moment."
        />
      )}
    </div>
  );
};
