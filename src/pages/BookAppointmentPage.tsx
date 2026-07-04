/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { Service, Doctor } from '../types';
import { 
  CalendarDays, Stethoscope, User, Clock, AlertCircle, 
  CheckCircle2, DollarSign, ArrowRight, ArrowLeft 
} from 'lucide-react';
import { Button, Card, Select, Textarea, Spinner } from '../components/UIComponents';
import { CustomCalendar, TimeSlotPicker } from '../components/CalendarComponents';
import { Dialog } from '../components/Modal';
import toast from 'react-hot-toast';

export const BookAppointmentPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Data states
  const [services, setServices] = useState<Service[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [notes, setNotes] = useState('');

  // UI state
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    const loadBookingData = async () => {
      try {
        const s = await api.services.getServices();
        const d = await api.doctors.getDoctors();
        setServices(s);
        setDoctors(d);

        // Pre-select first item
        if (s.length > 0) setSelectedServiceId(s[0].id);
        if (d.length > 0) setSelectedDoctorId(d[0].id);
      } catch (err) {
        toast.error('Failed to load clinic booking options');
      } finally {
        setLoading(false);
      }
    };
    loadBookingData();
  }, []);

  // Filter doctor options based on specialty mapping if desired, 
  // or show all doctors. Let's make it so when a service is selected, we can optionally map
  // or highlight doctors that can do that service, or just let users choose.
  const activeService = services.find(s => s.id === selectedServiceId);
  const activeDoctor = doctors.find(d => d.id === selectedDoctorId);

  // Ensure selected doctor's available days are respected in calendar
  const doctorDays = activeDoctor ? activeDoctor.availableDays : undefined;
  const doctorSlots = activeDoctor ? activeDoctor.availableSlots : [];

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedServiceId || !selectedDoctorId || !selectedDate || !selectedSlot) {
      toast.error('Please complete all selection steps: Service, Doctor, Date, and Time slot.');
      return;
    }
    setIsConfirmOpen(true);
  };

  const handleConfirmBooking = async () => {
    if (!user) return;
    setIsBooking(true);
    try {
      await api.appointments.bookAppointment({
        userId: user.id,
        doctorId: selectedDoctorId,
        serviceId: selectedServiceId,
        date: selectedDate,
        time: selectedSlot,
        notes: notes
      });
      toast.success('Your healthcare consultation has been booked successfully!');
      setIsConfirmOpen(false);
      navigate('/my-appointments');
    } catch (err: any) {
      toast.error(err.message || 'Booking failed.');
    } finally {
      setIsBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">Schedule Consultation</h2>
          <p className="text-xs text-gray-500 mt-0.5">Configure clinical services, select medical staff, and reserve slots instantly.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Inputs: 7/12 width */}
        <form onSubmit={handleBookSubmit} className="lg:col-span-7 space-y-6">
          
          {/* Step 1: Services */}
          <Card className="p-6 border border-gray-100 space-y-4">
            <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-md">
              Step 1: Choose Medical Service
            </span>
            <div className="space-y-3.5">
              <Select
                id="service-select"
                label="Available Clinics & Services"
                value={selectedServiceId}
                onChange={(e) => {
                  setSelectedServiceId(e.target.value);
                  // Optionally auto-select a doctor matching specialty
                  const service = services.find(s => s.id === e.target.value);
                  if (service) {
                    const matchedDoc = doctors.find(d => d.specialty.toLowerCase().includes(service.category.toLowerCase().split(' ')[0]));
                    if (matchedDoc) setSelectedDoctorId(matchedDoc.id);
                  }
                }}
                options={services.map(s => ({
                  label: `${s.name} - $${s.price} (${s.duration} mins)`,
                  value: s.id
                }))}
              />
              {activeService && (
                <p className="text-xs text-gray-500 italic leading-relaxed">
                  &ldquo;{activeService.description}&rdquo;
                </p>
              )}
            </div>
          </Card>

          {/* Step 2: Doctor */}
          <Card className="p-6 border border-gray-100 space-y-4">
            <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-md">
              Step 2: Choose Specialist
            </span>
            <div className="space-y-3.5">
              <Select
                id="doctor-select"
                label="Board-Certified Practitioner"
                value={selectedDoctorId}
                onChange={(e) => {
                  setSelectedDoctorId(e.target.value);
                  setSelectedDate(''); // clear date to force check available days
                  setSelectedSlot('');
                }}
                options={doctors.map(d => ({
                  label: `${d.name} (${d.specialty}) - Fee: $${d.price}`,
                  value: d.id
                }))}
              />
              {activeDoctor && (
                <div className="flex gap-4 items-center bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                  <img 
                    src={activeDoctor.avatar} 
                    alt={activeDoctor.name} 
                    className="w-10 h-10 rounded-xl object-cover" 
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-gray-900">{activeDoctor.name}</h5>
                    <p className="text-[10px] text-gray-400 font-semibold">{activeDoctor.specialty} • {activeDoctor.experience} yrs exp</p>
                    <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">{activeDoctor.bio}</p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Step 3: Date & Slot Selector */}
          <Card className="p-6 border border-gray-100 space-y-4">
            <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-md">
              Step 3: Select Date & Time Slot
            </span>

            <div className="grid md:grid-cols-2 gap-6 items-start">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Select Consultation Date</label>
                <CustomCalendar
                  selectedDate={selectedDate}
                  onChange={(date) => {
                    setSelectedDate(date);
                    setSelectedSlot(''); // reset slot on date change
                  }}
                  availableDays={doctorDays}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Select Slot (Local Time)</label>
                {selectedDate ? (
                  <TimeSlotPicker
                    selectedSlot={selectedSlot}
                    onChange={(slot) => setSelectedSlot(slot)}
                    slots={doctorSlots}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center h-[260px]">
                    <CalendarDays className="w-8 h-8 text-gray-300 mb-2" />
                    <p className="text-xs font-semibold text-gray-500">Choose Date First</p>
                    <p className="text-[10px] text-gray-400 max-w-[150px] mt-0.5">Slot availabilities depend on the physician&apos;s weekly schedule.</p>
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Step 4: Notes */}
          <Card className="p-6 border border-gray-100 space-y-4">
            <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-md">
              Step 4: Additional Clinical Notes (Optional)
            </span>
            <Textarea
              id="clinical-notes"
              placeholder="List any symptoms, current medications, or consultation goals to brief the doctor..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </Card>

          <Button variant="primary" className="w-full py-3 text-sm font-bold flex items-center justify-center gap-2" type="submit">
            <span>Proceed to Confirmation</span>
            <ArrowRight className="w-4 h-4" />
          </Button>

        </form>

        {/* Right Column - Live Invoice Summary Card: 5/12 width */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-6">
          <Card className="p-6 border border-gray-100 bg-white/60 shadow-md">
            <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              Reservation Invoice Summary
            </h3>

            <div className="py-4 space-y-4 text-sm">
              <div className="flex justify-between items-start gap-4">
                <span className="text-gray-400 font-semibold shrink-0">Medical Care</span>
                <span className="font-bold text-gray-900 text-right">{activeService?.name || 'Unspecified'}</span>
              </div>

              <div className="flex justify-between items-start gap-4">
                <span className="text-gray-400 font-semibold shrink-0">Practitioner</span>
                <span className="font-bold text-gray-900 text-right">{activeDoctor?.name || 'Unspecified'}</span>
              </div>

              <div className="flex justify-between items-start gap-4">
                <span className="text-gray-400 font-semibold shrink-0">Appointment Date</span>
                <span className="font-bold text-blue-600 text-right">{selectedDate || 'Select Date'}</span>
              </div>

              <div className="flex justify-between items-start gap-4">
                <span className="text-gray-400 font-semibold shrink-0">Time Slot</span>
                <span className="font-bold text-blue-600 text-right">{selectedSlot || 'Select Slot'}</span>
              </div>

              {notes && (
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Brief Symptom Notes</span>
                  <p className="text-xs text-gray-600 italic line-clamp-2 leading-relaxed">&ldquo;{notes}&rdquo;</p>
                </div>
              )}

              <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                <span className="text-gray-900 font-extrabold text-base">Total Clinical Fee</span>
                <span className="text-xl font-extrabold text-blue-600">${activeService?.price || 0}</span>
              </div>
            </div>

            <div className="bg-blue-50/50 p-3.5 rounded-xl border border-blue-100 text-[11px] text-blue-700 leading-relaxed flex gap-2.5 items-start mt-4">
              <AlertCircle className="w-4 h-4 shrink-0 text-blue-600 mt-0.5" />
              <span>Cancellations or slot rescheduling must be completed at least 24 hours prior to the consult to guarantee a clinical credits refund.</span>
            </div>
          </Card>
        </div>
      </div>

      {/* --- CONFIRMATION DIALOG DIAL --- */}
      <Dialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmBooking}
        title="Confirm Appointment Reservation"
        description={`Are you sure you want to book this consultation with ${activeDoctor?.name} for ${activeService?.name} on ${selectedDate} at ${selectedSlot}?`}
        confirmText="Confirm Reservation"
        type="info"
        isLoading={isBooking}
      />
    </div>
  );
};
