/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Doctor, Service, Appointment, Notification, Review, User } from '../types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 's1',
    name: 'General Health Consultation',
    description: 'Comprehensive health review, vital signs check, and personalized medical advice.',
    duration: 30,
    price: 75,
    category: 'General Practice',
    icon: 'Stethoscope'
  },
  {
    id: 's2',
    name: 'Cardiology Assessment',
    description: 'Advanced heart monitoring, ECG analysis, and cardiovascular risk evaluation.',
    duration: 45,
    price: 150,
    category: 'Specialist Care',
    icon: 'HeartPulse'
  },
  {
    id: 's3',
    name: 'Dermatological Exam',
    description: 'Full body skin check, mole screening, and diagnosis of dermatological conditions.',
    duration: 30,
    price: 110,
    category: 'Specialist Care',
    icon: 'Sparkles'
  },
  {
    id: 's4',
    name: 'Pediatric Checkup',
    description: 'Growth and development screening, vaccinations, and pediatric wellness consulting.',
    duration: 40,
    price: 90,
    category: 'Pediatrics',
    icon: 'Baby'
  },
  {
    id: 's5',
    name: 'Mental Health Consultation',
    description: 'Therapeutic guidance, anxiety/depression screening, and mental wellness planning.',
    duration: 50,
    price: 120,
    category: 'Psychiatry',
    icon: 'Brain'
  },
  {
    id: 's6',
    name: 'Orthopedic Consultation',
    description: 'Joint pain assessment, bone density review, and sports injury rehabilitation planning.',
    duration: 45,
    price: 130,
    category: 'Specialist Care',
    icon: 'Activity'
  }
];

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Sarah Jenkins',
    email: 'sarah.jenkins@hospital.com',
    specialty: 'Cardiologist',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
    rating: 4.9,
    reviewsCount: 124,
    experience: 14,
    price: 150,
    bio: 'Dr. Jenkins is a board-certified cardiologist with over 14 years of experience specializing in preventative cardiovascular medicine and coronary heart disease treatment.',
    availableDays: ['Monday', 'Wednesday', 'Thursday'],
    availableSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM']
  },
  {
    id: 'd2',
    name: 'Dr. Marcus Vance',
    email: 'marcus.vance@hospital.com',
    specialty: 'Dermatologist',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
    rating: 4.8,
    reviewsCount: 98,
    experience: 10,
    price: 110,
    bio: 'Dr. Vance specializes in standard and cosmetic dermatology, skin cancer screenings, and advanced laser treatments for various skin conditions.',
    availableDays: ['Tuesday', 'Thursday', 'Friday'],
    availableSlots: ['09:30 AM', '10:30 AM', '11:30 AM', '01:30 PM', '02:30 PM', '03:30 PM']
  },
  {
    id: 'd3',
    name: 'Dr. Elena Rostova',
    email: 'elena.rostova@hospital.com',
    specialty: 'Pediatrician',
    avatar: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300',
    rating: 4.9,
    reviewsCount: 185,
    experience: 12,
    price: 90,
    bio: 'Dr. Rostova has a gentle approach to children of all ages. She is dedicated to pediatric wellness, immunization guidance, and childhood development monitoring.',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
    availableSlots: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '03:00 PM', '04:00 PM']
  },
  {
    id: 'd4',
    name: 'Dr. James Carter',
    email: 'james.carter@hospital.com',
    specialty: 'General Physician',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300',
    rating: 4.7,
    reviewsCount: 210,
    experience: 16,
    price: 75,
    bio: 'Dr. Carter provides comprehensive medical care for adults. He focuses on chronic illness management, weight management, and health optimization counseling.',
    availableDays: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
    availableSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    doctorId: 'd1',
    userName: 'John Doe',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'Dr. Jenkins took her time to explain my ECG results thoroughly. She is extremely comforting and knowledgeable.',
    date: '2026-06-15'
  },
  {
    id: 'r2',
    doctorId: 'd1',
    userName: 'Mary Higgins',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'Fantastic doctor! The cardiological clinic was top-notch and the scheduling was extremely smooth.',
    date: '2026-06-28'
  },
  {
    id: 'r3',
    doctorId: 'd2',
    userName: 'Robert Dow',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    rating: 4,
    comment: 'Dr. Vance quickly diagnosed my skin allergy. The treatment worked within three days. Highly recommended.',
    date: '2026-06-10'
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    name: 'Samuel Patil',
    email: 'samrudhipatil0103@gmail.com',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    phone: '+1 (555) 019-2834',
    dob: '1995-03-12',
    bloodGroup: 'O+',
    address: '123 Health Ave, San Francisco, CA 94102',
    gender: 'Female',
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      darkMode: false
    }
  },
  {
    id: 'u2',
    name: 'Dr. Sarah Jenkins',
    email: 'sarah.jenkins@hospital.com',
    role: 'doctor',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150',
    phone: '+1 (555) 019-5832',
    dob: '1982-08-24',
    address: '456 Cardiac Way, Medical District, SF',
    gender: 'Female',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      darkMode: false
    }
  },
  {
    id: 'u3',
    name: 'Admin Supervisor',
    email: 'admin@hospital.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    phone: '+1 (555) 011-2233',
    dob: '1978-11-05',
    address: 'Hospital HQ, Suite 100',
    gender: 'Male',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      darkMode: false
    }
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    userId: 'u1',
    doctorId: 'd1',
    serviceId: 's2',
    date: '2026-07-10',
    time: '10:00 AM',
    status: 'upcoming',
    notes: 'Routine cardiovascular follow-up check.',
    price: 150,
    doctorName: 'Dr. Sarah Jenkins',
    doctorSpecialty: 'Cardiologist',
    doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
    serviceName: 'Cardiology Assessment',
    userName: 'Samuel Patil',
    userEmail: 'samrudhipatil0103@gmail.com'
  },
  {
    id: 'a2',
    userId: 'u1',
    doctorId: 'd2',
    serviceId: 's3',
    date: '2026-06-25',
    time: '02:30 PM',
    status: 'completed',
    notes: 'Acne scar treatment review.',
    price: 110,
    doctorName: 'Dr. Marcus Vance',
    doctorSpecialty: 'Dermatologist',
    doctorAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
    serviceName: 'Dermatological Exam',
    userName: 'Samuel Patil',
    userEmail: 'samrudhipatil0103@gmail.com'
  },
  {
    id: 'a3',
    userId: 'u1',
    doctorId: 'd4',
    serviceId: 's1',
    date: '2026-06-01',
    time: '09:00 AM',
    status: 'cancelled',
    notes: 'Slight fever and seasonal flu consultation.',
    price: 75,
    doctorName: 'Dr. James Carter',
    doctorSpecialty: 'General Physician',
    doctorAvatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300',
    serviceName: 'General Health Consultation',
    userName: 'Samuel Patil',
    userEmail: 'samrudhipatil0103@gmail.com'
  },
  {
    id: 'a4',
    userId: 'u1',
    doctorId: 'd3',
    serviceId: 's4',
    date: '2026-07-15',
    time: '11:00 AM',
    status: 'upcoming',
    notes: 'Consultation for minor childhood allergies.',
    price: 90,
    doctorName: 'Dr. Elena Rostova',
    doctorSpecialty: 'Pediatrician',
    doctorAvatar: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300',
    serviceName: 'Pediatric Checkup',
    userName: 'Samuel Patil',
    userEmail: 'samrudhipatil0103@gmail.com'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    userId: 'u1',
    title: 'Appointment Booked',
    message: 'Your Cardiology Assessment with Dr. Sarah Jenkins is booked for 2026-07-10 at 10:00 AM.',
    date: '2026-07-01T08:30:00.000Z',
    read: false,
    type: 'success'
  },
  {
    id: 'n2',
    userId: 'u1',
    title: 'Prescription Ready',
    message: 'Dr. Marcus Vance uploaded your skincare prescription report.',
    date: '2026-06-25T16:00:00.000Z',
    read: true,
    type: 'info'
  },
  {
    id: 'n3',
    userId: 'u1',
    title: 'Reminder',
    message: 'Please complete your pre-appointment checklist for Cardiology.',
    date: '2026-07-03T10:00:00.000Z',
    read: false,
    type: 'warning'
  }
];

// LocalStorage helpers
export const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(data) as T;
  } catch {
    return defaultValue;
  }
};

export const saveToStorage = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const initializeMockData = () => {
  loadFromStorage('bookingsystem_services', INITIAL_SERVICES);
  loadFromStorage('bookingsystem_doctors', INITIAL_DOCTORS);
  loadFromStorage('bookingsystem_users', INITIAL_USERS);
  loadFromStorage('bookingsystem_appointments', INITIAL_APPOINTMENTS);
  loadFromStorage('bookingsystem_notifications', INITIAL_NOTIFICATIONS);
  loadFromStorage('bookingsystem_reviews', INITIAL_REVIEWS);
};
