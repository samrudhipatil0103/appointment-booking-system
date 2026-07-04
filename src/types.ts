/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'user' | 'doctor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  dob?: string;
  bloodGroup?: string;
  address?: string;
  gender?: string;
  preferences?: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    darkMode: boolean;
  };
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  specialty: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  experience: number;
  price: number;
  bio: string;
  availableDays: string[]; // e.g., ['Monday', 'Tuesday', 'Wednesday']
  availableSlots: string[]; // e.g., ['09:00 AM', '10:00 AM', '11:00 AM']
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number;
  category: string;
  icon: string; // Lucide icon name
}

export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g., "10:00 AM"
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
  price: number;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatar: string;
  serviceName: string;
  userName: string;
  userEmail: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: string; // ISO string
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'danger';
}

export interface Review {
  id: string;
  doctorId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}
