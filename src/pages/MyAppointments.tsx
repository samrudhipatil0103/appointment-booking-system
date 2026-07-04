/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { Appointment, Doctor } from '../types';
import { Tabs, AppointmentCard, EmptyState } from '../components/DisplayComponents';
import { Spinner, Button, Select } from '../components/UIComponents';
import { CustomCalendar, TimeSlotPicker } from '../components/CalendarComponents';
import { Modal, Dialog } from '../components/Modal';
import { CalendarDays, Clock, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

export const MyAppointments: React.FC = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  // Interactive Reschedule state
  const [reschedulingAppt, setReschedulingAppt] = useState<Appointment | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleSlot, setRescheduleSlot] = useState('');
  const [isRescheduling, setIsRescheduling] = useState(false);

  // Cancellation state
  const [cancellingAppt, setCancellingAppt] = useState<Appointment | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  // View Details state
  const [viewingAppt, setViewingAppt] = useState<Appointment | null>(null);

  const loadData = async () => {
    if (!user) return;
    try {
      const allAppts = await api.appointments.getAppointments();
      const userAppts = allAppts.filter(a => a.userId === user.id);
      setAppointments(userAppts);

      const docs = await api.doctors.getDoctors();
      setDoctors(docs);
    } catch (err) {
      toast.error('Failed to retrieve consultation reports');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleCancelClick = (appt: Appointment) => {
    setCancellingAppt(appt);
  };

  const handleConfirmCancel = async () => {
    if (!cancellingAppt) return;
    setIsCancelling(true);
    try {
      await api.appointments.cancelAppointment(cancellingAppt.id);
      toast.success('Your appointment reservation was cancelled.');
      setCancellingAppt(null);
      await loadData();
    } catch (err) {
      toast.error('Failed to cancel consultation.');
    } finally {
      setIsCancelling(false);
    }
  };

  const handleRescheduleClick = (appt: Appointment) => {
    setReschedulingAppt(appt);
    setRescheduleDate(appt.date);
    setRescheduleSlot(appt.time);
  };

  const handleConfirmReschedule = async () => {
    if (!reschedulingAppt || !rescheduleDate || !rescheduleSlot) {
      toast.error('Please complete both slot and date parameters.');
      return;
    }
    setIsRescheduling(true);
    try {
      await api.appointments.rescheduleAppointment(reschedulingAppt.id, rescheduleDate, rescheduleSlot);
      toast.success('Your appointment reservation was updated successfully!');
      setReschedulingAppt(null);
      await loadData();
    } catch (err) {
      toast.error('Failed to update consultation slot.');
    } finally {
      setIsRescheduling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  // Filter appointments for active tab
  const filteredAppointments = appointments.filter(a => a.status === activeTab);

  // Get active doctor slots for the reschedule modal
  const activeDoctor = reschedulingAppt 
    ? doctors.find(d => d.id === reschedulingAppt.doctorId)
    : null;
  const activeDoctorDays = activeDoctor?.availableDays;
  const activeDoctorSlots = activeDoctor?.availableSlots || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">My Consultations</h2>
        <p className="text-xs text-gray-500 mt-0.5">View medical session invoices, download prescription checkups, and update calendars.</p>
      </div>

      {/* Navigation tabs */}
      <Tabs
        tabs={[
          { id: 'upcoming', label: 'Upcoming sessions' },
          { id: 'completed', label: 'Historic clinics' },
          { id: 'cancelled', label: 'Cancelled logs' }
        ]}
        activeTab={activeTab}
        onChange={(tabId) => setActiveTab(tabId as any)}
      />

      {/* Appointment grid */}
      {filteredAppointments.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredAppointments.map((appt) => (
            <AppointmentCard
              key={appt.id}
              appointment={appt}
              onCancel={() => handleCancelClick(appt)}
              onReschedule={() => handleRescheduleClick(appt)}
              onView={() => setViewingAppt(appt)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={`No ${activeTab} appointments found`}
          description={
            activeTab === 'upcoming'
              ? 'Schedule a routine checkup or specialized consultation with our board-certified clinical team.'
              : 'Completed consultations and billing invoices will populate here once clinical sessions conclude.'
          }
        />
      )}

      {/* --- CANCELLATION CONFIRMATION DIALOG --- */}
      <Dialog
        isOpen={!!cancellingAppt}
        onClose={() => setCancellingAppt(null)}
        onConfirm={handleConfirmCancel}
        title="Cancel Appointment Reservation"
        description={`Are you sure you want to cancel your consultation with ${cancellingAppt?.doctorName} on ${cancellingAppt?.date}? This cannot be undone.`}
        confirmText="Confirm Cancellation"
        type="danger"
        isLoading={isCancelling}
      />

      {/* --- DETAILS MODAL --- */}
      <Modal
        isOpen={!!viewingAppt}
        onClose={() => setViewingAppt(null)}
        title="Consultation Record Details"
        size="md"
      >
        {viewingAppt && (
          <div className="space-y-6">
            <div className="flex gap-4 items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <img 
                src={viewingAppt.doctorAvatar} 
                alt={viewingAppt.doctorName} 
                className="w-12 h-12 rounded-xl object-cover shrink-0" 
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="text-sm font-bold text-gray-900">{viewingAppt.doctorName}</h4>
                <p className="text-xs text-blue-600 font-bold">{viewingAppt.doctorSpecialty}</p>
                <p className="text-[10px] text-gray-400 font-medium">Session ID: {viewingAppt.id}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 border border-gray-100 rounded-xl">
                <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  <CalendarDays className="w-3.5 h-3.5 text-blue-500" />
                  Reserve Date
                </span>
                <span className="text-xs font-bold text-gray-800">{viewingAppt.date}</span>
              </div>

              <div className="p-3 border border-gray-100 rounded-xl">
                <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  <Clock className="w-3.5 h-3.5 text-blue-500" />
                  Reserve Slot
                </span>
                <span className="text-xs font-bold text-gray-800">{viewingAppt.time}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Clinical Specialty Service</span>
              <p className="text-sm font-extrabold text-gray-900">{viewingAppt.serviceName}</p>
            </div>

            <div className="space-y-1.5">
              <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                <FileText className="w-3.5 h-3.5 text-gray-400" />
                Additional Clinical Notes
              </span>
              <div className="bg-gray-50/50 p-3.5 rounded-xl border border-gray-100 text-xs text-gray-600 italic leading-relaxed">
                {viewingAppt.notes ? `“${viewingAppt.notes}”` : 'No additional briefing notes provided.'}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 flex justify-between items-center text-sm">
              <span className="text-gray-400 font-semibold">Consultation Cost</span>
              <span className="font-extrabold text-blue-600 text-base">${viewingAppt.price}</span>
            </div>

            <Button variant="outline" className="w-full py-2.5 text-xs font-bold" onClick={() => setViewingAppt(null)}>
              Close Record
            </Button>
          </div>
        )}
      </Modal>

      {/* --- RESCHEDULE INTERACTIVE CALENDAR MODAL --- */}
      <Modal
        isOpen={!!reschedulingAppt}
        onClose={() => setReschedulingAppt(null)}
        title="Reschedule Appointment"
        size="lg"
      >
        {reschedulingAppt && (
          <div className="space-y-6">
            <p className="text-xs text-gray-500">
              Pick a new date and time slot for your consultation with <span className="font-bold text-gray-800">{reschedulingAppt.doctorName}</span>.
            </p>

            <div className="grid md:grid-cols-2 gap-6 items-start">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Select New Date</label>
                <CustomCalendar
                  selectedDate={rescheduleDate}
                  onChange={(date) => {
                    setRescheduleDate(date);
                    setRescheduleSlot(''); // clear slot on date change
                  }}
                  availableDays={activeDoctorDays}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Select New Time Slot</label>
                {rescheduleDate ? (
                  <TimeSlotPicker
                    selectedSlot={rescheduleSlot}
                    onChange={(slot) => setRescheduleSlot(slot)}
                    slots={activeDoctorSlots}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center h-[260px]">
                    <CalendarDays className="w-8 h-8 text-gray-300 mb-2" />
                    <p className="text-xs font-semibold text-gray-500">Select Date first</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setReschedulingAppt(null)}
                disabled={isRescheduling}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleConfirmReschedule}
                isLoading={isRescheduling}
                disabled={!rescheduleDate || !rescheduleSlot}
              >
                Confirm Reschedule
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
