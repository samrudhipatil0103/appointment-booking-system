/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Doctor, Appointment } from '../types';
import { 
  Calendar, CheckCircle, Clock, DollarSign, Users, Sliders, 
  Settings, UserCheck, Check, X, TrendingUp, HelpCircle 
} from 'lucide-react';
import { Card, Button, Badge, Spinner } from '../components/UIComponents';
import { EmptyState } from '../components/DisplayComponents';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

export const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();
  const [doctorProfile, setDoctorProfile] = useState<Doctor | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Sub tab selection
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'schedule' | 'availability'>('overview');

  // Availability setup state
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [isUpdatingDays, setIsUpdatingDays] = useState(false);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const allTimeSlots = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', 
    '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const loadDoctorDetails = async () => {
    if (!user) return;
    try {
      const docs = await api.doctors.getDoctors();
      // Match doctor profile by email
      const doc = docs.find(d => d.email.toLowerCase() === user.email.toLowerCase());
      if (doc) {
        setDoctorProfile(doc);
        setSelectedDays(doc.availableDays);
        setSelectedSlots(doc.availableSlots);

        // Get appointments
        const allAppts = await api.appointments.getAppointments();
        const docAppts = allAppts.filter(a => a.doctorId === doc.id);
        setAppointments(docAppts);

        // Get analytics
        const reports = await api.reports.getDoctorAnalytics(doc.email);
        setAnalytics(reports);
      } else {
        toast.error('Could not find associated Physician profile.');
      }
    } catch (err) {
      toast.error('Failed to load clinic database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctorDetails();
  }, [user]);

  const handleDayToggle = (day: string) => {
    setSelectedDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSlotToggle = (slot: string) => {
    setSelectedSlots(prev => 
      prev.includes(slot) ? prev.filter(s => s !== slot) : [...prev, slot]
    );
  };

  const handleSaveAvailability = async () => {
    if (!doctorProfile) return;
    setIsUpdatingDays(true);
    try {
      await api.doctors.updateDoctor(doctorProfile.id, {
        availableDays: selectedDays,
        availableSlots: selectedSlots
      });
      toast.success('Your weekly slot availability has been updated!');
      await loadDoctorDetails();
    } catch {
      toast.error('Failed to update availability.');
    } finally {
      setIsUpdatingDays(false);
    }
  };

  const handleUpdateStatus = async (apptId: string, status: 'completed' | 'cancelled') => {
    try {
      await api.appointments.updateStatus(apptId, status);
      toast.success(`Appointment status updated to ${status}`);
      await loadDoctorDetails();
    } catch {
      toast.error('Failed to update appointment status.');
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!doctorProfile) {
    return (
      <div className="p-8 text-center max-w-md mx-auto space-y-4">
        <HelpCircle className="w-12 h-12 text-blue-500 mx-auto" />
        <h3 className="text-lg font-bold">Physician Profile Missing</h3>
        <p className="text-xs text-gray-500">Your accounts metadata does not associate with an onboarded specialist. Please consult clinic administrators.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header and profile description */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gray-100 pb-5">
        <div className="flex gap-4 items-center">
          <img 
            src={doctorProfile.avatar} 
            alt={doctorProfile.name} 
            className="w-14 h-14 rounded-2xl object-cover border border-blue-100"
            referrerPolicy="no-referrer"
          />
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">{doctorProfile.name}</h2>
            <p className="text-xs text-blue-600 font-bold">{doctorProfile.specialty} • Medical Practitioner</p>
          </div>
        </div>

        {/* Doctor panels navigation tab deck */}
        <div className="flex gap-1">
          {(['overview', 'schedule', 'availability'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeSubTab === tab
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white border border-gray-100 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* ================================================== */}
      {/* Tab 1: OVERVIEW & WORKSHEET CHARTS */}
      {/* ================================================== */}
      {activeSubTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats indicators */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-5 flex items-center gap-4 border border-gray-100">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Scheduled</p>
                <p className="text-xl font-extrabold text-gray-900">{analytics?.totalAppointments}</p>
              </div>
            </Card>

            <Card className="p-5 flex items-center gap-4 border border-gray-100">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Upcoming Sessions</p>
                <p className="text-xl font-extrabold text-gray-900">{analytics?.upcomingCount}</p>
              </div>
            </Card>

            <Card className="p-5 flex items-center gap-4 border border-gray-100">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Completed Sessions</p>
                <p className="text-xl font-extrabold text-gray-900">{analytics?.completedCount}</p>
              </div>
            </Card>

            <Card className="p-5 flex items-center gap-4 border border-gray-100">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Workload Earnings</p>
                <p className="text-xl font-extrabold text-gray-900">${analytics?.earnings}</p>
              </div>
            </Card>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Workload line charts */}
            <Card className="p-6 border border-gray-100 lg:col-span-8 space-y-4">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                Workload Performance & Consultation Earnings
              </h3>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics?.monthlyWorkload}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} tickLine={false} />
                    <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="earnings" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Quick Profile bio synopsis */}
            <Card className="p-6 border border-gray-100 lg:col-span-4 space-y-4">
              <h3 className="text-sm font-bold text-gray-900">Physician Biography</h3>
              <p className="text-xs text-gray-500 leading-relaxed italic border-l-2 border-blue-500 pl-3">
                &ldquo;{doctorProfile.bio}&rdquo;
              </p>
              <div className="pt-2 text-xs font-semibold text-gray-600 space-y-2">
                <p className="flex justify-between">
                  <span className="text-gray-400">Clinical Rate:</span>
                  <span className="text-gray-900 font-extrabold">${doctorProfile.price} / slot</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-400">Consultation Rating:</span>
                  <span className="text-amber-500 font-extrabold">★ {doctorProfile.rating}</span>
                </p>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* Tab 2: DOCTOR&apos;S SCHEDULE TABLE */}
      {/* ================================================== */}
      {activeSubTab === 'schedule' && (
        <Card className="overflow-hidden border border-gray-100 bg-white">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-900">Scheduled Patient Invoices & Consults</h3>
          </div>
          {appointments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="px-6 py-4">Patient Name</th>
                    <th className="px-6 py-4">Clinic Service</th>
                    <th className="px-6 py-4">Reserved Slot</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Consult Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-gray-700">
                  {appointments.map((appt) => (
                    <tr key={appt.id} className="hover:bg-gray-50/50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold text-gray-900">{appt.userName}</p>
                          <p className="text-[10px] text-gray-400 font-semibold">{appt.userEmail}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-blue-600 font-bold">{appt.serviceName}</td>
                      <td className="px-6 py-4 text-gray-500 font-medium">{appt.date} at {appt.time}</td>
                      <td className="px-6 py-4">
                        <Badge variant={appt.status === 'upcoming' ? 'info' : appt.status === 'completed' ? 'success' : 'danger'}>
                          {appt.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {appt.status === 'upcoming' && (
                          <div className="flex gap-1.5 justify-end">
                            <button
                              onClick={() => handleUpdateStatus(appt.id, 'completed')}
                              className="px-2.5 py-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 rounded-lg cursor-pointer"
                              title="Mark Consult Completed"
                            >
                              Complete
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(appt.id, 'cancelled')}
                              className="px-2.5 py-1 text-[10px] font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-100 rounded-lg cursor-pointer"
                              title="Cancel slot"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState 
              title="No patient bookings listed" 
              description="Your scheduling sheets will automatically capture bookings once patients secure consultations with you."
            />
          )}
        </Card>
      )}

      {/* ================================================== */}
      {/* Tab 3: MANAGE WEEKLY AVAILABILITY */}
      {/* ================================================== */}
      {activeSubTab === 'availability' && (
        <div className="grid md:grid-cols-2 gap-6 items-start">
          <Card className="p-6 border border-gray-100 space-y-4">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2.5">
              Available Workdays (Monday - Sunday)
            </h3>
            <p className="text-xs text-gray-500">Configure which days of the week patients are allowed to book on your calendar.</p>
            
            <div className="space-y-2.5 pt-2">
              {daysOfWeek.map((day) => {
                const checked = selectedDays.includes(day);
                return (
                  <label key={day} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded-xl transition-all">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleDayToggle(day)}
                      className="w-4.5 h-4.5 text-blue-600 rounded-md border-gray-300 focus:ring-blue-500"
                    />
                    <span className={`text-xs font-semibold ${checked ? 'text-gray-900 font-bold' : 'text-gray-500'}`}>{day}</span>
                  </label>
                );
              })}
            </div>
          </Card>

          <Card className="p-6 border border-gray-100 space-y-4">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2.5">
              Configure Available Time Slots
            </h3>
            <p className="text-xs text-gray-500">Enable or disable specific consultation hours from your daily clinic registry.</p>

            <div className="grid grid-cols-2 gap-2 pt-2">
              {allTimeSlots.map((slot) => {
                const active = selectedSlots.includes(slot);
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => handleSlotToggle(slot)}
                    className={`py-2 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                      active
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>

            <div className="pt-6 border-t border-gray-50 flex justify-end">
              <Button variant="primary" onClick={handleSaveAvailability} isLoading={isUpdatingDays}>
                Save Weekly Availability
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
