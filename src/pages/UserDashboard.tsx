/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { Appointment, Notification } from '../types';
import { 
  CalendarDays, CheckCircle, Clock, Ban, Bell, ArrowRight, PlusCircle, 
  User as UserIcon, Settings, Compass, HelpCircle, Activity
} from 'lucide-react';
import { Card, Button, Avatar, Spinner } from '../components/UIComponents';
import { AppointmentCard, NotificationCard, EmptyState } from '../components/DisplayComponents';
import toast from 'react-hot-toast';

export const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      try {
        const allAppts = await api.appointments.getAppointments();
        const userAppts = allAppts.filter(a => a.userId === user.id);
        setAppointments(userAppts);

        const allNotifs = await api.notifications.getNotifications(user.id);
        setNotifications(allNotifs.slice(0, 3)); // top 3
      } catch (err) {
        console.error('Failed to load dashboard data', err);
        toast.error('Could not load dashboard statistics');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  // --- STATS CALCULATIONS ---
  const totalBookings = appointments.length;
  const upcoming = appointments.filter(a => a.status === 'upcoming');
  const completed = appointments.filter(a => a.status === 'completed');
  const cancelled = appointments.filter(a => a.status === 'cancelled');

  const nextAppointment = upcoming.length > 0 
    ? upcoming.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0]
    : null;

  return (
    <div className="space-y-8">
      {/* --- WELCOME CARD --- */}
      <div className="relative bg-linear-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 md:p-8 text-white shadow-lg overflow-hidden border border-blue-500">
        {/* Abstract decorative graphic */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-12 -translate-y-12 shrink-0 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-white/5 rounded-full translate-y-8 shrink-0 pointer-events-none" />

        <div className="relative z-10 space-y-3.5 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/15 text-white backdrop-blur-xs">
            <Activity className="w-3.5 h-3.5" />
            Patient Health Companion
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Hello, {user?.name}!
          </h2>
          <p className="text-sm text-blue-100 leading-relaxed">
            Welcome back to your healthcare dashboard. You can book medical consultations, review diagnostic fees, change account parameters, and update notifications with ease.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Button 
              variant="secondary" 
              className="bg-white text-blue-700 hover:bg-blue-50 shadow-sm text-xs font-bold"
              onClick={() => navigate('/book-appointment')}
            >
              <PlusCircle className="w-4 h-4 mr-2 text-blue-600" />
              Schedule Appointment
            </Button>
            <Button 
              variant="outline" 
              className="border-white/20 hover:bg-white/10 text-white text-xs font-bold"
              onClick={() => navigate('/profile')}
            >
              Update Medical Profile
            </Button>
          </div>
        </div>
      </div>

      {/* --- STATS CARD DECK --- */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 flex items-center gap-4 border border-gray-100">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Booked</p>
            <p className="text-xl font-extrabold text-gray-900">{totalBookings}</p>
          </div>
        </Card>

        <Card className="p-5 flex items-center gap-4 border border-gray-100">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Upcoming</p>
            <p className="text-xl font-extrabold text-gray-900">{upcoming.length}</p>
          </div>
        </Card>

        <Card className="p-5 flex items-center gap-4 border border-gray-100">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Completed</p>
            <p className="text-xl font-extrabold text-gray-900">{completed.length}</p>
          </div>
        </Card>

        <Card className="p-5 flex items-center gap-4 border border-gray-100">
          <div className="p-3 bg-red-50 text-red-600 rounded-xl">
            <Ban className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Cancelled</p>
            <p className="text-xl font-extrabold text-gray-900">{cancelled.length}</p>
          </div>
        </Card>
      </div>

      {/* --- CORE SECTIONS: APPOINTMENTS & LOGS --- */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Appointments */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-blue-600" />
              Upcoming Consultation
            </h3>
            <Link to="/my-appointments" className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              <span>View All Bookings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {nextAppointment ? (
            <AppointmentCard 
              appointment={nextAppointment}
              onCancel={async () => {
                if (confirm('Are you sure you want to cancel this appointment?')) {
                  await api.appointments.cancelAppointment(nextAppointment.id);
                  toast.success('Appointment cancelled');
                  window.location.reload();
                }
              }}
              onReschedule={() => navigate('/my-appointments')}
            />
          ) : (
            <EmptyState 
              title="No upcoming consultations" 
              description="Keep your health on track! Schedule a routine, diagnostic, or clinical checkup with a specialist."
              actionText="Schedule Consultation"
              onAction={() => navigate('/book-appointment')}
            />
          )}

          {/* Quick actions panel */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-gray-900">Patient Quick Launcher</h4>
            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="p-5 flex items-start gap-4 hover:border-blue-200" onClick={() => navigate('/book-appointment')}>
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-gray-900 mb-1">Browse Specialties</h5>
                  <p className="text-xs text-gray-500 leading-relaxed">Filter doctors and clinic offerings by medical specialty.</p>
                </div>
              </Card>

              <Card className="p-5 flex items-start gap-4 hover:border-blue-200" onClick={() => navigate('/profile')}>
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-gray-900 mb-1">Medical Files</h5>
                  <p className="text-xs text-gray-500 leading-relaxed">Update your vital info, emergency contacts, and allergies list.</p>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Notifications & Assistance */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Bell className="w-5 h-5 text-blue-600" />
              Recent Bulletins
            </h3>
            <Link to="/notifications" className="text-xs font-bold text-blue-600 hover:text-blue-700">
              Clear All
            </Link>
          </div>

          <div className="space-y-4">
            {notifications.length > 0 ? (
              notifications.map((notif) => (
                <NotificationCard 
                  key={notif.id} 
                  notification={notif}
                  onMarkRead={async () => {
                    await api.notifications.markRead(notif.id);
                    setNotifications(prev => prev.filter(n => n.id !== notif.id));
                    toast.success('Notification marked as read');
                  }}
                />
              ))
            ) : (
              <div className="text-center py-8 text-gray-400 bg-gray-50/50 border border-gray-100 rounded-2xl text-xs font-medium">
                No new alerts
              </div>
            )}
          </div>

          <Card className="p-6 bg-linear-to-b from-blue-50/30 to-blue-50/10 border border-blue-100/50 rounded-2xl text-center space-y-4">
            <div className="p-2.5 bg-blue-100/80 text-blue-700 rounded-xl inline-block">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-gray-900">Need Clinical Support?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Our support supervisors are online 24/7 to clarify prescription codes and assist bookings.</p>
            </div>
            <a href="mailto:support@caresync.com" className="block">
              <Button variant="secondary" size="sm" className="w-full">
                Contact Medical Planners
              </Button>
            </a>
          </Card>
        </div>
      </div>
    </div>
  );
};
