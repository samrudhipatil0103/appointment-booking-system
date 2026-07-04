/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sun, Moon } from 'lucide-react';
import { Button } from './UIComponents';

export interface CalendarProps {
  selectedDate: string; // YYYY-MM-DD
  onChange: (date: string) => void;
  availableDays?: string[]; // e.g., ['Monday', 'Wednesday']
}

export const CustomCalendar: React.FC<CalendarProps> = ({
  selectedDate,
  onChange,
  availableDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
}) => {
  // Simple custom calendar rendering the current/next month
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDayIndex }, (_, i) => i);

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const isToday = (day: number) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    const [selYear, selMonth, selDay] = selectedDate.split('-').map(Number);
    return selYear === year && selMonth === month + 1 && selDay === day;
  };

  const isDayAvailable = (day: number) => {
    // Basic day of week availability check
    const date = new Date(year, month, day);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
    
    // Don't allow booking in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) return false;

    return availableDays.includes(dayName);
  };

  const handleDayClick = (day: number) => {
    if (!isDayAvailable(day)) return;
    const formattedMonth = String(month + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    onChange(`${year}-${formattedMonth}-${formattedDay}`);
  };

  return (
    <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-bold text-gray-900">
          {monthNames[month]} {year}
        </h4>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={prevMonth}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextMonth}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-gray-500 mb-2">
        <div>Su</div>
        <div>Mo</div>
        <div>Tu</div>
        <div>We</div>
        <div>Th</div>
        <div>Fr</div>
        <div>Sa</div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {blanks.map((_, i) => (
          <div key={`blank-${i}`} className="p-2" />
        ))}
        {days.map((day) => {
          const available = isDayAvailable(day);
          const active = isSelected(day);
          const today = isToday(day);

          return (
            <button
              key={`day-${day}`}
              type="button"
              disabled={!available}
              onClick={() => handleDayClick(day)}
              className={`p-2 text-xs font-semibold rounded-xl flex flex-col items-center justify-center transition-all aspect-square relative cursor-pointer ${
                active
                  ? 'bg-blue-600 text-white shadow-xs shadow-blue-100'
                  : available
                  ? 'text-gray-800 hover:bg-blue-50 hover:text-blue-600'
                  : 'text-gray-300 pointer-events-none'
              } ${today && !active ? 'border border-blue-600 text-blue-600' : ''}`}
            >
              <span>{day}</span>
              {available && !active && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-blue-400" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export interface TimeSlotPickerProps {
  selectedSlot: string;
  onChange: (slot: string) => void;
  slots: string[];
}

export const TimeSlotPicker: React.FC<TimeSlotPickerProps> = ({
  selectedSlot,
  onChange,
  slots = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM']
}) => {
  // Group slots into morning (before 12 PM) and afternoon (at or after 12 PM)
  const morningSlots = slots.filter(slot => slot.includes('AM'));
  const afternoonSlots = slots.filter(slot => slot.includes('PM'));

  return (
    <div className="flex flex-col gap-4">
      {morningSlots.length > 0 && (
        <div>
          <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5">
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            Morning Sessions
          </span>
          <div className="grid grid-cols-3 gap-2">
            {morningSlots.map((slot) => {
              const active = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onChange(slot)}
                  className={`py-2.5 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs shadow-blue-100'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-blue-400 hover:text-blue-600'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {afternoonSlots.length > 0 && (
        <div>
          <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5">
            <Moon className="w-3.5 h-3.5 text-blue-500" />
            Afternoon Sessions
          </span>
          <div className="grid grid-cols-3 gap-2">
            {afternoonSlots.map((slot) => {
              const active = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onChange(slot)}
                  className={`py-2.5 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs shadow-blue-100'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-blue-400 hover:text-blue-600'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
