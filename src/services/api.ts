/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Doctor, Service, Appointment, Notification, Review } from '../types';
import { loadFromStorage, saveToStorage, INITIAL_SERVICES, INITIAL_DOCTORS, INITIAL_USERS, INITIAL_APPOINTMENTS, INITIAL_NOTIFICATIONS, INITIAL_REVIEWS } from '../data/mockData';

// Simulated delay function
const delay = (ms: number = 600) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // --- AUTH ENDPOINTS ---
  auth: {
    async getCurrentUser(): Promise<User | null> {
      await delay(200);
      const user = localStorage.getItem('bookingsystem_current_user');
      if (!user) return null;
      try {
        return JSON.parse(user) as User;
      } catch {
        return null;
      }
    },

    async login(email: string, role: 'user' | 'doctor' | 'admin' = 'user'): Promise<User> {
      await delay(800);
      const users = loadFromStorage<User[]>('bookingsystem_users', INITIAL_USERS);
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!user) {
        // Create an automatic demo user if it doesn't exist
        const newUser: User = {
          id: `u_${Date.now()}`,
          name: email.split('@')[0].toUpperCase(),
          email: email.toLowerCase(),
          role: role,
          avatar: role === 'user' 
            ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
            : role === 'doctor'
            ? 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150'
            : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
          phone: '+1 (555) 019-1234',
          dob: '1990-01-01',
          preferences: { emailNotifications: true, smsNotifications: true, darkMode: false }
        };
        users.push(newUser);
        saveToStorage('bookingsystem_users', users);
        localStorage.setItem('bookingsystem_current_user', JSON.stringify(newUser));
        return newUser;
      }

      // If user exists, save to current user
      localStorage.setItem('bookingsystem_current_user', JSON.stringify(user));
      return user;
    },

    async register(name: string, email: string, role: 'user' | 'doctor' | 'admin' = 'user'): Promise<User> {
      await delay(800);
      const users = loadFromStorage<User[]>('bookingsystem_users', INITIAL_USERS);
      
      if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error('Email is already registered.');
      }

      const newUser: User = {
        id: `u_${Date.now()}`,
        name,
        email: email.toLowerCase(),
        role,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        phone: '+1 (555) 000-0000',
        dob: '1995-01-01',
        preferences: { emailNotifications: true, smsNotifications: false, darkMode: false }
      };

      users.push(newUser);
      saveToStorage('bookingsystem_users', users);
      localStorage.setItem('bookingsystem_current_user', JSON.stringify(newUser));
      return newUser;
    },

    async logout(): Promise<void> {
      await delay(300);
      localStorage.removeItem('bookingsystem_current_user');
    },

    async updateProfile(userId: string, data: Partial<User>): Promise<User> {
      await delay(600);
      const users = loadFromStorage<User[]>('bookingsystem_users', INITIAL_USERS);
      const index = users.findIndex(u => u.id === userId);
      if (index === -1) throw new Error('User not found');

      const updatedUser = { ...users[index], ...data };
      users[index] = updatedUser;
      saveToStorage('bookingsystem_users', users);
      
      const currentUser = await this.getCurrentUser();
      if (currentUser && currentUser.id === userId) {
        localStorage.setItem('bookingsystem_current_user', JSON.stringify(updatedUser));
      }

      return updatedUser;
    }
  },

  // --- SERVICES ---
  services: {
    async getServices(): Promise<Service[]> {
      await delay(400);
      return loadFromStorage<Service[]>('bookingsystem_services', INITIAL_SERVICES);
    },

    async createService(data: Omit<Service, 'id'>): Promise<Service> {
      await delay(600);
      const services = loadFromStorage<Service[]>('bookingsystem_services', INITIAL_SERVICES);
      const newService: Service = { id: `s_${Date.now()}`, ...data };
      services.push(newService);
      saveToStorage('bookingsystem_services', services);
      return newService;
    },

    async updateService(id: string, data: Partial<Service>): Promise<Service> {
      await delay(600);
      const services = loadFromStorage<Service[]>('bookingsystem_services', INITIAL_SERVICES);
      const index = services.findIndex(s => s.id === id);
      if (index === -1) throw new Error('Service not found');
      const updated = { ...services[index], ...data };
      services[index] = updated;
      saveToStorage('bookingsystem_services', services);
      return updated;
    },

    async deleteService(id: string): Promise<void> {
      await delay(500);
      const services = loadFromStorage<Service[]>('bookingsystem_services', INITIAL_SERVICES);
      const filtered = services.filter(s => s.id !== id);
      saveToStorage('bookingsystem_services', filtered);
    }
  },

  // --- DOCTORS ---
  doctors: {
    async getDoctors(): Promise<Doctor[]> {
      await delay(400);
      return loadFromStorage<Doctor[]>('bookingsystem_doctors', INITIAL_DOCTORS);
    },

    async createDoctor(data: Omit<Doctor, 'id'>): Promise<Doctor> {
      await delay(600);
      const doctors = loadFromStorage<Doctor[]>('bookingsystem_doctors', INITIAL_DOCTORS);
      const newDoctor: Doctor = { id: `d_${Date.now()}`, ...data };
      doctors.push(newDoctor);
      saveToStorage('bookingsystem_doctors', doctors);
      return newDoctor;
    },

    async updateDoctor(id: string, data: Partial<Doctor>): Promise<Doctor> {
      await delay(600);
      const doctors = loadFromStorage<Doctor[]>('bookingsystem_doctors', INITIAL_DOCTORS);
      const index = doctors.findIndex(d => d.id === id);
      if (index === -1) throw new Error('Doctor not found');
      const updated = { ...doctors[index], ...data };
      doctors[index] = updated;
      saveToStorage('bookingsystem_doctors', doctors);
      return updated;
    },

    async deleteDoctor(id: string): Promise<void> {
      await delay(500);
      const doctors = loadFromStorage<Doctor[]>('bookingsystem_doctors', INITIAL_DOCTORS);
      const filtered = doctors.filter(d => d.id !== id);
      saveToStorage('bookingsystem_doctors', filtered);
    },

    async getReviews(doctorId: string): Promise<Review[]> {
      await delay(300);
      const reviews = loadFromStorage<Review[]>('bookingsystem_reviews', INITIAL_REVIEWS);
      return reviews.filter(r => r.doctorId === doctorId);
    }
  },

  // --- APPOINTMENTS ---
  appointments: {
    async getAppointments(): Promise<Appointment[]> {
      await delay(500);
      return loadFromStorage<Appointment[]>('bookingsystem_appointments', INITIAL_APPOINTMENTS);
    },

    async bookAppointment(data: {
      userId: string;
      doctorId: string;
      serviceId: string;
      date: string;
      time: string;
      notes?: string;
    }): Promise<Appointment> {
      await delay(800);
      const appointments = loadFromStorage<Appointment[]>('bookingsystem_appointments', INITIAL_APPOINTMENTS);
      const doctors = loadFromStorage<Doctor[]>('bookingsystem_doctors', INITIAL_DOCTORS);
      const services = loadFromStorage<Service[]>('bookingsystem_services', INITIAL_SERVICES);
      const users = loadFromStorage<User[]>('bookingsystem_users', INITIAL_USERS);

      const doctor = doctors.find(d => d.id === data.doctorId);
      const service = services.find(s => s.id === data.serviceId);
      const user = users.find(u => u.id === data.userId);

      if (!doctor || !service || !user) {
        throw new Error('Doctor, Service, or User details are invalid.');
      }

      const newAppt: Appointment = {
        id: `a_${Date.now()}`,
        userId: data.userId,
        doctorId: data.doctorId,
        serviceId: data.serviceId,
        date: data.date,
        time: data.time,
        status: 'upcoming',
        notes: data.notes,
        price: service.price,
        doctorName: doctor.name,
        doctorSpecialty: doctor.specialty,
        doctorAvatar: doctor.avatar,
        serviceName: service.name,
        userName: user.name,
        userEmail: user.email
      };

      appointments.push(newAppt);
      saveToStorage('bookingsystem_appointments', appointments);

      // Add a notification for the booking
      const notifications = loadFromStorage<Notification[]>('bookingsystem_notifications', INITIAL_NOTIFICATIONS);
      notifications.unshift({
        id: `n_${Date.now()}`,
        userId: data.userId,
        title: 'New Appointment Booked',
        message: `Your appointment with ${doctor.name} for ${service.name} is scheduled on ${data.date} at ${data.time}.`,
        date: new Date().toISOString(),
        read: false,
        type: 'success'
      });
      saveToStorage('bookingsystem_notifications', notifications);

      return newAppt;
    },

    async rescheduleAppointment(id: string, date: string, time: string): Promise<Appointment> {
      await delay(700);
      const appointments = loadFromStorage<Appointment[]>('bookingsystem_appointments', INITIAL_APPOINTMENTS);
      const index = appointments.findIndex(a => a.id === id);
      if (index === -1) throw new Error('Appointment not found');

      appointments[index].date = date;
      appointments[index].time = time;
      appointments[index].status = 'upcoming'; // reset just in case
      saveToStorage('bookingsystem_appointments', appointments);

      // Notify
      const notifications = loadFromStorage<Notification[]>('bookingsystem_notifications', INITIAL_NOTIFICATIONS);
      notifications.unshift({
        id: `n_${Date.now()}`,
        userId: appointments[index].userId,
        title: 'Appointment Rescheduled',
        message: `Your appointment with ${appointments[index].doctorName} was rescheduled to ${date} at ${time}.`,
        date: new Date().toISOString(),
        read: false,
        type: 'warning'
      });
      saveToStorage('bookingsystem_notifications', notifications);

      return appointments[index];
    },

    async cancelAppointment(id: string): Promise<Appointment> {
      await delay(600);
      const appointments = loadFromStorage<Appointment[]>('bookingsystem_appointments', INITIAL_APPOINTMENTS);
      const index = appointments.findIndex(a => a.id === id);
      if (index === -1) throw new Error('Appointment not found');

      appointments[index].status = 'cancelled';
      saveToStorage('bookingsystem_appointments', appointments);

      // Notify
      const notifications = loadFromStorage<Notification[]>('bookingsystem_notifications', INITIAL_NOTIFICATIONS);
      notifications.unshift({
        id: `n_${Date.now()}`,
        userId: appointments[index].userId,
        title: 'Appointment Cancelled',
        message: `Your appointment with ${appointments[index].doctorName} on ${appointments[index].date} has been cancelled.`,
        date: new Date().toISOString(),
        read: false,
        type: 'danger'
      });
      saveToStorage('bookingsystem_notifications', notifications);

      return appointments[index];
    },

    async updateStatus(id: string, status: 'upcoming' | 'completed' | 'cancelled'): Promise<Appointment> {
      await delay(500);
      const appointments = loadFromStorage<Appointment[]>('bookingsystem_appointments', INITIAL_APPOINTMENTS);
      const index = appointments.findIndex(a => a.id === id);
      if (index === -1) throw new Error('Appointment not found');

      appointments[index].status = status;
      saveToStorage('bookingsystem_appointments', appointments);
      return appointments[index];
    }
  },

  // --- NOTIFICATIONS ---
  notifications: {
    async getNotifications(userId: string): Promise<Notification[]> {
      await delay(300);
      const notifications = loadFromStorage<Notification[]>('bookingsystem_notifications', INITIAL_NOTIFICATIONS);
      return notifications.filter(n => n.userId === userId);
    },

    async markRead(id: string): Promise<Notification> {
      const notifications = loadFromStorage<Notification[]>('bookingsystem_notifications', INITIAL_NOTIFICATIONS);
      const index = notifications.findIndex(n => n.id === id);
      if (index === -1) throw new Error('Notification not found');
      notifications[index].read = true;
      saveToStorage('bookingsystem_notifications', notifications);
      return notifications[index];
    },

    async markAllRead(userId: string): Promise<void> {
      const notifications = loadFromStorage<Notification[]>('bookingsystem_notifications', INITIAL_NOTIFICATIONS);
      notifications.forEach(n => {
        if (n.userId === userId) n.read = true;
      });
      saveToStorage('bookingsystem_notifications', notifications);
    },

    async clear(id: string): Promise<void> {
      const notifications = loadFromStorage<Notification[]>('bookingsystem_notifications', INITIAL_NOTIFICATIONS);
      const filtered = notifications.filter(n => n.id !== id);
      saveToStorage('bookingsystem_notifications', filtered);
    }
  },

  // --- USERS / CLIENT PANEL ---
  users: {
    async getUsers(): Promise<User[]> {
      await delay(400);
      return loadFromStorage<User[]>('bookingsystem_users', INITIAL_USERS);
    },

    async createUser(data: Omit<User, 'id'>): Promise<User> {
      await delay(600);
      const users = loadFromStorage<User[]>('bookingsystem_users', INITIAL_USERS);
      const newUser: User = { id: `u_${Date.now()}`, ...data };
      users.push(newUser);
      saveToStorage('bookingsystem_users', users);
      return newUser;
    },

    async updateUser(id: string, data: Partial<User>): Promise<User> {
      await delay(500);
      const users = loadFromStorage<User[]>('bookingsystem_users', INITIAL_USERS);
      const index = users.findIndex(u => u.id === id);
      if (index === -1) throw new Error('User not found');
      const updated = { ...users[index], ...data };
      users[index] = updated;
      saveToStorage('bookingsystem_users', users);
      return updated;
    },

    async deleteUser(id: string): Promise<void> {
      await delay(500);
      const users = loadFromStorage<User[]>('bookingsystem_users', INITIAL_USERS);
      const filtered = users.filter(u => u.id !== id);
      saveToStorage('bookingsystem_users', filtered);
    }
  },

  // --- REPORT & ANALYTICS ENDPOINTS ---
  reports: {
    async getAdminAnalytics() {
      await delay(500);
      const appointments = loadFromStorage<Appointment[]>('bookingsystem_appointments', INITIAL_APPOINTMENTS);
      const users = loadFromStorage<User[]>('bookingsystem_users', INITIAL_USERS);
      const doctors = loadFromStorage<Doctor[]>('bookingsystem_doctors', INITIAL_DOCTORS);
      const services = loadFromStorage<Service[]>('bookingsystem_services', INITIAL_SERVICES);

      const patientCount = users.filter(u => u.role === 'user').length;
      const doctorCount = doctors.length;
      const appointmentCount = appointments.length;

      // Revenue: only sum completed and upcoming (potential revenue)
      const totalRevenue = appointments
        .filter(a => a.status !== 'cancelled')
        .reduce((sum, a) => sum + a.price, 0);

      // Chart data: Monthly bookings distribution
      const monthlyData = [
        { name: 'Jan', appointments: 15, revenue: 1200 },
        { name: 'Feb', appointments: 22, revenue: 1800 },
        { name: 'Mar', appointments: 28, revenue: 2400 },
        { name: 'Apr', appointments: 35, revenue: 3100 },
        { name: 'May', appointments: 40, revenue: 3600 },
        { name: 'Jun', appointments: 48, revenue: 4200 },
        { name: 'Jul', appointments: appointmentCount, revenue: totalRevenue }
      ];

      // Appointments by specialty count
      const specialtyData = doctors.map(doc => {
        const count = appointments.filter(a => a.doctorId === doc.id).length;
        return { name: doc.specialty, value: count || 1 };
      });

      return {
        totalPatients: patientCount,
        totalDoctors: doctorCount,
        totalAppointments: appointmentCount,
        totalRevenue,
        monthlyData,
        specialtyData
      };
    },

    async getDoctorAnalytics(doctorEmail: string) {
      await delay(500);
      const doctors = loadFromStorage<Doctor[]>('bookingsystem_doctors', INITIAL_DOCTORS);
      const doctor = doctors.find(d => d.email === doctorEmail);
      if (!doctor) throw new Error('Doctor not found');

      const appointments = loadFromStorage<Appointment[]>('bookingsystem_appointments', INITIAL_APPOINTMENTS);
      const doctorAppts = appointments.filter(a => a.doctorId === doctor.id);

      const totalAppts = doctorAppts.length;
      const completedCount = doctorAppts.filter(a => a.status === 'completed').length;
      const upcomingCount = doctorAppts.filter(a => a.status === 'upcoming').length;
      const cancelledCount = doctorAppts.filter(a => a.status === 'cancelled').length;

      const earnings = doctorAppts
        .filter(a => a.status === 'completed')
        .reduce((sum, a) => sum + a.price, 0);

      // Monthly workload for doctor
      const monthlyWorkload = [
        { name: 'May', appointments: 8, earnings: 800 },
        { name: 'Jun', appointments: 12, earnings: 1300 },
        { name: 'Jul', appointments: totalAppts, earnings: earnings }
      ];

      return {
        doctorName: doctor.name,
        totalAppointments: totalAppts,
        completedCount,
        upcomingCount,
        cancelledCount,
        earnings,
        monthlyWorkload
      };
    }
  }
};
