/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, SlidersHorizontal, Calendar, Clock, Stethoscope, 
  HeartPulse, Sparkles, Baby, Brain, Activity, Star, 
  MapPin, ShieldAlert, CheckCircle, RefreshCcw, Bell, Trash2, CalendarDays
} from 'lucide-react';
import { Card, Badge, Button, Avatar } from './UIComponents';
import { Service, Doctor, Appointment, Notification } from '../types';

// Map icon name string to Lucide component
export const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Stethoscope': return <Stethoscope className="w-5 h-5" />;
    case 'HeartPulse': return <HeartPulse className="w-5 h-5" />;
    case 'Sparkles': return <Sparkles className="w-5 h-5" />;
    case 'Baby': return <Baby className="w-5 h-5" />;
    case 'Brain': return <Brain className="w-5 h-5" />;
    case 'Activity': return <Activity className="w-5 h-5" />;
    default: return <Stethoscope className="w-5 h-5" />;
  }
};

// --- CUSTOM TABS ---
export interface TabsProps {
  tabs: { id: string; label: string }[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange, className = '' }) => {
  return (
    <div className={`flex border-b border-gray-100 ${className}`}>
      {tabs.map((tab) => {
        const active = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`py-3 px-5 text-sm font-semibold border-b-2 -mb-[2px] transition-all relative shrink-0 cursor-pointer ${
              active 
                ? 'text-blue-600 border-blue-600 font-bold' 
                : 'text-gray-500 border-transparent hover:text-gray-800'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

// --- SEARCH BAR ---
export interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, placeholder = 'Search...', className = '' }) => {
  return (
    <div className={`relative w-full ${className}`}>
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-sm"
      />
    </div>
  );
};

// --- FILTER DROPDOWN ---
export interface FilterDropdownProps {
  value: string;
  onChange: (val: string) => void;
  options: { label: string; value: string }[];
  placeholder?: string;
  className?: string;
}

export const FilterDropdown: React.FC<FilterDropdownProps> = ({ 
  value, 
  onChange, 
  options, 
  placeholder = 'All', 
  className = '' 
}) => {
  return (
    <div className={`relative flex items-center shrink-0 ${className}`}>
      <SlidersHorizontal className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 pr-8 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all appearance-none cursor-pointer"
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

// --- PAGINATION ---
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange, className = '' }) => {
  if (totalPages <= 1) return null;

  return (
    <div className={`flex items-center justify-between py-3 border-t border-gray-100 ${className}`}>
      <div className="text-xs text-gray-500">
        Page <span className="font-semibold text-gray-800">{currentPage}</span> of <span className="font-semibold text-gray-800">{totalPages}</span>
      </div>
      <div className="flex gap-1.5">
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

// --- SERVICE CARD ---
export const ServiceCard: React.FC<{ service: Service; onClick?: () => void }> = ({ service, onClick }) => {
  return (
    <Card onClick={onClick} className="p-6 h-full flex flex-col items-start gap-4 hover:translate-y-[-2px]">
      <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
        {getServiceIcon(service.icon)}
      </div>
      <div>
        <h4 className="text-base font-bold text-gray-900 mb-1.5">{service.name}</h4>
        <p className="text-sm text-gray-500 leading-relaxed">{service.description}</p>
      </div>
      <div className="mt-auto pt-3 flex justify-between items-center w-full border-t border-gray-50">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{service.duration} mins</span>
        <span className="text-sm font-extrabold text-blue-600">${service.price}</span>
      </div>
    </Card>
  );
};

// --- DOCTOR CARD ---
export const DoctorCard: React.FC<{ 
  doctor: Doctor; 
  onBook?: () => void;
  onViewReviews?: () => void;
}> = ({ doctor, onBook, onViewReviews }) => {
  return (
    <Card className="overflow-hidden hover:translate-y-[-2px]">
      <div className="p-6 flex flex-col md:flex-row gap-5 items-start">
        <Avatar src={doctor.avatar} alt={doctor.name} size="lg" className="rounded-2xl" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <h4 className="text-base font-bold text-gray-900 truncate">{doctor.name}</h4>
            <Badge variant="info" className="text-[10px] py-0 px-2">{doctor.specialty}</Badge>
          </div>
          <p className="text-xs text-gray-500 mb-2.5 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="font-bold text-gray-700">{doctor.rating}</span>
            <span>({doctor.reviewsCount} reviews)</span>
            <span className="mx-1">•</span>
            <span className="font-bold text-gray-700">{doctor.experience} yrs exp</span>
          </p>
          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-4">
            {doctor.bio}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {doctor.availableDays.slice(0, 3).map((day) => (
              <span key={day} className="text-[11px] font-semibold bg-gray-50 text-gray-600 px-2.5 py-0.5 rounded-lg border border-gray-100">
                {day}
              </span>
            ))}
            {doctor.availableDays.length > 3 && (
              <span className="text-[11px] font-semibold text-gray-400 px-1 py-0.5">
                +{doctor.availableDays.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Consultation Fee</p>
          <p className="text-base font-extrabold text-blue-600">${doctor.price}</p>
        </div>
        <div className="flex gap-2">
          {onViewReviews && (
            <Button variant="outline" size="sm" onClick={onViewReviews}>
              Reviews
            </Button>
          )}
          {onBook && (
            <Button variant="primary" size="sm" onClick={onBook}>
              Book Now
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

// --- APPOINTMENT CARD ---
export const AppointmentCard: React.FC<{ 
  appointment: Appointment; 
  onCancel?: () => void;
  onReschedule?: () => void;
  onView?: () => void;
}> = ({ appointment, onCancel, onReschedule, onView }) => {
  const statusColors = {
    upcoming: 'info' as const,
    completed: 'success' as const,
    cancelled: 'danger' as const
  };

  return (
    <Card className="p-5 hover:border-gray-200">
      <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 mb-4">
        <div className="flex gap-4 items-start">
          <Avatar src={appointment.doctorAvatar} alt={appointment.doctorName} size="md" className="rounded-xl" />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-sm font-bold text-gray-900">{appointment.doctorName}</h4>
              <Badge variant={statusColors[appointment.status]}>{appointment.status}</Badge>
            </div>
            <p className="text-xs text-gray-500 font-medium mb-1.5">{appointment.doctorSpecialty}</p>
            <p className="text-xs font-bold text-blue-600">{appointment.serviceName}</p>
          </div>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Fee Charged</p>
          <p className="text-base font-extrabold text-gray-900">${appointment.price}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 py-3 border-y border-gray-50 mb-4 bg-gray-50/50 p-3 rounded-xl">
        <div className="flex items-center gap-2 text-xs text-gray-600 font-semibold">
          <Calendar className="w-4 h-4 text-blue-500" />
          <span>{appointment.date}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600 font-semibold">
          <Clock className="w-4 h-4 text-blue-500" />
          <span>{appointment.time}</span>
        </div>
      </div>

      {appointment.notes && (
        <div className="text-xs text-gray-500 italic line-clamp-1 mb-4 leading-relaxed">
          &ldquo;{appointment.notes}&rdquo;
        </div>
      )}

      <div className="flex justify-end gap-2 pt-1">
        {onView && (
          <Button variant="ghost" size="sm" onClick={onView}>
            Details
          </Button>
        )}
        {appointment.status === 'upcoming' && (
          <>
            {onCancel && (
              <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50 hover:text-red-700 border-red-100 hover:border-red-200" onClick={onCancel}>
                Cancel
              </Button>
            )}
            {onReschedule && (
              <Button variant="secondary" size="sm" onClick={onReschedule}>
                Reschedule
              </Button>
            )}
          </>
        )}
      </div>
    </Card>
  );
};

// --- NOTIFICATION CARD ---
export const NotificationCard: React.FC<{ 
  notification: Notification; 
  onMarkRead?: () => void;
  onClear?: () => void;
}> = ({ notification, onMarkRead, onClear }) => {
  const typeIcons = {
    info: <Bell className="w-4 h-4 text-blue-500" />,
    success: <CheckCircle className="w-4 h-4 text-emerald-500" />,
    warning: <ShieldAlert className="w-4 h-4 text-amber-500" />,
    danger: <ShieldAlert className="w-4 h-4 text-red-500" />
  };

  const bgStyles = {
    info: 'bg-blue-50/30 border-blue-50',
    success: 'bg-emerald-50/30 border-emerald-50',
    warning: 'bg-amber-50/30 border-amber-50',
    danger: 'bg-red-50/30 border-red-50'
  };

  return (
    <div className={`p-4 border rounded-xl flex gap-3.5 items-start justify-between transition-all ${bgStyles[notification.type]} ${!notification.read ? 'ring-1 ring-blue-100' : ''}`}>
      <div className="flex gap-3 items-start">
        <div className="p-2 bg-white rounded-lg border border-gray-100 shrink-0">
          {typeIcons[notification.type]}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h5 className="text-sm font-bold text-gray-900">{notification.title}</h5>
            {!notification.read && <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />}
          </div>
          <p className="text-xs text-gray-600 leading-relaxed mb-1.5">{notification.message}</p>
          <span className="text-[10px] font-semibold text-gray-400">
            {new Date(notification.date).toLocaleString()}
          </span>
        </div>
      </div>
      <div className="flex gap-1.5 shrink-0">
        {!notification.read && onMarkRead && (
          <button 
            onClick={onMarkRead} 
            className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-blue-600 transition-colors cursor-pointer"
            title="Mark as read"
          >
            <CheckCircle className="w-4 h-4" />
          </button>
        )}
        {onClear && (
          <button 
            onClick={onClear} 
            className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
            title="Delete notification"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

// --- EMPTY STATE ---
export const EmptyState: React.FC<{ 
  title: string; 
  description: string; 
  actionText?: string;
  onAction?: () => void;
}> = ({ title, description, actionText, onAction }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 border border-dashed border-gray-200 rounded-2xl bg-gray-50/30 text-center">
      <CalendarDays className="w-12 h-12 text-gray-300 mb-4" />
      <h4 className="text-base font-bold text-gray-900 mb-1">{title}</h4>
      <p className="text-sm text-gray-500 max-w-xs mb-6 leading-relaxed">{description}</p>
      {actionText && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
};

// --- ERROR STATE ---
export const ErrorState: React.FC<{ 
  message?: string; 
  onRetry?: () => void;
}> = ({ message = 'Something went wrong while retrieving details.', onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
      <ShieldAlert className="w-10 h-10 text-red-500 mb-3" />
      <h4 className="text-base font-bold text-gray-900 mb-1">Retrieval Failed</h4>
      <p className="text-sm text-gray-500 max-w-xs mb-5">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" className="flex items-center gap-1.5" onClick={onRetry}>
          <RefreshCcw className="w-3.5 h-3.5" />
          Retry
        </Button>
      )}
    </div>
  );
};
