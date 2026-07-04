/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { User, Doctor, Service, Appointment } from '../types';
import { 
  Users, Heart, Calendar, DollarSign, Search, Plus, Edit, Trash2, 
  ChevronLeft, ChevronRight, SlidersHorizontal, ArrowUpDown, TrendingUp, BarChart3, Star, Check, X, ShieldAlert 
} from 'lucide-react';
import { Card, Button, Input, Select, Badge, Spinner } from '../components/UIComponents';
import { Modal, Dialog } from '../components/Modal';
import { EmptyState, ErrorState } from '../components/DisplayComponents';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from 'recharts';
import toast from 'react-hot-toast';

export const AdminDashboard: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'doctors' | 'appointments' | 'services' | 'reports'>('dashboard');

  // Core Data States
  const [users, setUsers] = useState<User[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Table parameters: search, filter, sorting, pagination
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('');
  const [sortField, setSortField] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modals management
  const [isDoctorModalOpen, setIsDoctorModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  // Dialog deletion states
  const [deletingType, setDeletingType] = useState<'user' | 'doctor' | 'service' | null>(null);
  const [deletingId, setDeletingId] = useState<string>('');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  // Form states
  const [docForm, setDocForm] = useState({ name: '', specialty: '', rating: 5, reviewsCount: 0, experience: 5, price: 100, bio: '' });
  const [userForm, setUserForm] = useState({ name: '', email: '', role: 'user' as any, phone: '', address: '' });
  const [serviceForm, setServiceForm] = useState({ name: '', description: '', duration: 30, price: 50, category: 'General', icon: 'Stethoscope' });

  const loadAllAdminData = async () => {
    try {
      const u = await api.users.getUsers();
      const d = await api.doctors.getDoctors();
      const a = await api.appointments.getAppointments();
      const s = await api.services.getServices();
      const reports = await api.reports.getAdminAnalytics();

      setUsers(u);
      setDoctors(d);
      setAppointments(a);
      setServices(s);
      setAnalytics(reports);
    } catch (err) {
      toast.error('Failed to load portal configuration reports');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllAdminData();
  }, []);

  // Reset table parameters on tab changes
  useEffect(() => {
    setSearchQuery('');
    setStatusFilter('');
    setSpecialtyFilter('');
    setSortField('');
    setCurrentPage(1);
  }, [activeTab]);

  const handleSort = (field: string) => {
    const order = sortField === field && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortField(field);
    setSortOrder(order);
  };

  // --- CRUD DISPATCHERS ---
  const openDoctorModal = (doctor: Doctor | null) => {
    if (doctor) {
      setEditingDoctor(doctor);
      setDocForm({
        name: doctor.name,
        specialty: doctor.specialty,
        rating: doctor.rating,
        reviewsCount: doctor.reviewsCount,
        experience: doctor.experience,
        price: doctor.price,
        bio: doctor.bio
      });
    } else {
      setEditingDoctor(null);
      setDocForm({ name: '', specialty: 'General Practice', rating: 5, reviewsCount: 0, experience: 8, price: 80, bio: '' });
    }
    setIsDoctorModalOpen(true);
  };

  const handleDoctorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingDoctor) {
        await api.doctors.updateDoctor(editingDoctor.id, docForm);
        toast.success('Doctor details updated!');
      } else {
        await api.doctors.createDoctor({
          ...docForm,
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300',
          availableDays: ['Monday', 'Wednesday', 'Friday'],
          availableSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM']
        });
        toast.success('New doctor profile instantiated!');
      }
      setIsDoctorModalOpen(false);
      loadAllAdminData();
    } catch (err) {
      toast.error('Operation failed');
    }
  };

  const openUserModal = (user: User | null) => {
    if (user) {
      setEditingUser(user);
      setUserForm({
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone || '',
        address: user.address || ''
      });
    } else {
      setEditingUser(null);
      setUserForm({ name: '', email: '', role: 'user', phone: '', address: '' });
    }
    setIsUserModalOpen(true);
  };

  const handleUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await api.users.updateUser(editingUser.id, userForm);
        toast.success('User credentials modified!');
      } else {
        await api.users.createUser(userForm);
        toast.success('New patient account instantiated!');
      }
      setIsUserModalOpen(false);
      loadAllAdminData();
    } catch (err) {
      toast.error('Operation failed');
    }
  };

  const openServiceModal = (service: Service | null) => {
    if (service) {
      setEditingService(service);
      setServiceForm({
        name: service.name,
        description: service.description,
        duration: service.duration,
        price: service.price,
        category: service.category,
        icon: service.icon
      });
    } else {
      setEditingService(null);
      setServiceForm({ name: '', description: '', duration: 30, price: 60, category: 'General Care', icon: 'Stethoscope' });
    }
    setIsServiceModalOpen(true);
  };

  const handleServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingService) {
        await api.services.updateService(editingService.id, serviceForm);
        toast.success('Clinic service pricing revised!');
      } else {
        await api.services.createService(serviceForm);
        toast.success('New clinic service launched!');
      }
      setIsServiceModalOpen(false);
      loadAllAdminData();
    } catch (err) {
      toast.error('Operation failed');
    }
  };

  const triggerDelete = (type: 'user' | 'doctor' | 'service', id: string) => {
    setDeletingType(type);
    setDeletingId(id);
    setDeleteConfirmOpen(true);
  };

  const confirmDeleteAction = async () => {
    try {
      if (deletingType === 'user') {
        await api.users.deleteUser(deletingId);
        toast.success('Patient record expunged');
      } else if (deletingType === 'doctor') {
        await api.doctors.deleteDoctor(deletingId);
        toast.success('Doctor profile deleted');
      } else if (deletingType === 'service') {
        await api.services.deleteService(deletingId);
        toast.success('Clinical service delisted');
      }
      setDeleteConfirmOpen(false);
      loadAllAdminData();
    } catch {
      toast.error('Deletion failure');
    }
  };

  const handleToggleAppointmentStatus = async (id: string, currentStatus: string) => {
    try {
      const nextStatus = currentStatus === 'upcoming' ? 'completed' : 'upcoming';
      await api.appointments.updateStatus(id, nextStatus as any);
      toast.success(`Session status revised to ${nextStatus}!`);
      loadAllAdminData();
    } catch {
      toast.error('Status modification failed');
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  // --- FILTER & SORT LOGIC FOR TABLES ---
  const getFilteredData = () => {
    if (activeTab === 'users') {
      let result = [...users];
      if (searchQuery) result = result.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase()));
      if (statusFilter) result = result.filter(u => u.role === statusFilter);
      return result;
    }
    if (activeTab === 'doctors') {
      let result = [...doctors];
      if (searchQuery) result = result.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.specialty.toLowerCase().includes(searchQuery.toLowerCase()));
      if (specialtyFilter) result = result.filter(d => d.specialty === specialtyFilter);
      if (sortField) {
        result.sort((a: any, b: any) => {
          const valA = a[sortField];
          const valB = b[sortField];
          return sortOrder === 'asc' ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
        });
      }
      return result;
    }
    if (activeTab === 'appointments') {
      let result = [...appointments];
      if (searchQuery) result = result.filter(a => a.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) || a.userName.toLowerCase().includes(searchQuery.toLowerCase()) || a.serviceName.toLowerCase().includes(searchQuery.toLowerCase()));
      if (statusFilter) result = result.filter(a => a.status === statusFilter);
      return result;
    }
    if (activeTab === 'services') {
      let result = [...services];
      if (searchQuery) result = result.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.category.toLowerCase().includes(searchQuery.toLowerCase()));
      return result;
    }
    return [];
  };

  const tableData = getFilteredData();
  const totalPages = Math.ceil(tableData.length / itemsPerPage);
  const paginatedData = tableData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">Clinical Administration</h2>
          <p className="text-xs text-gray-500 mt-0.5">Manage physician timetables, patient lists, diagnostic service catalogs, and revenue reporting.</p>
        </div>

        {/* Admin Navigation Controls */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full">
          {(['dashboard', 'users', 'doctors', 'appointments', 'services', 'reports'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shrink-0 cursor-pointer ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-xs shadow-blue-100'
                  : 'bg-white border border-gray-100 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* ================================================== */}
      {/* 1. ADMIN OVERVIEW METRICS VIEW */}
      {/* ================================================== */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Stats Deck */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-5 flex items-center gap-4 border border-gray-100">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Patients Registered</p>
                <p className="text-xl font-extrabold text-gray-900">{analytics?.totalPatients}</p>
              </div>
            </Card>

            <Card className="p-5 flex items-center gap-4 border border-gray-100">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Clinical Specialists</p>
                <p className="text-xl font-extrabold text-gray-900">{analytics?.totalDoctors}</p>
              </div>
            </Card>

            <Card className="p-5 flex items-center gap-4 border border-gray-100">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Appointments booked</p>
                <p className="text-xl font-extrabold text-gray-900">{analytics?.totalAppointments}</p>
              </div>
            </Card>

            <Card className="p-5 flex items-center gap-4 border border-gray-100">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <DollarSign className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Clinical Revenue</p>
                <p className="text-xl font-extrabold text-gray-900">${analytics?.totalRevenue}</p>
              </div>
            </Card>
          </div>

          {/* Core Analytics charts */}
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="p-6 border border-gray-100 lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-50 pb-3">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  Monthly Clinical Traffic & Invoicing
                </h3>
                <span className="text-xs text-gray-400 font-semibold">Real-time calculations</span>
              </div>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics?.monthlyData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} tickLine={false} />
                    <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6 border border-gray-100 lg:col-span-4 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-50 pb-3">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-blue-600" />
                  Specialties Share
                </h3>
              </div>
              <div className="h-[220px] flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics?.specialtyData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {analytics?.specialtyData.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute text-center">
                  <p className="text-xs font-bold text-gray-400 uppercase">Clinics</p>
                  <p className="text-lg font-extrabold text-gray-900">{analytics?.specialtyData.length}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-gray-500 pt-2 border-t border-gray-50">
                {analytics?.specialtyData.map((entry: any, index: number) => (
                  <div key={entry.name} className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span className="truncate">{entry.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* 2. MANAGE USERS SUBPAGE */}
      {/* ================================================== */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 border border-gray-100 rounded-2xl">
            <div className="flex flex-1 gap-2 w-full">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 focus:outline-hidden"
              >
                <option value="">All Roles</option>
                <option value="user">Patients</option>
                <option value="doctor">Doctors</option>
                <option value="admin">Admins</option>
              </select>
            </div>
            <Button variant="primary" size="sm" className="w-full sm:w-auto flex items-center gap-1.5" onClick={() => openUserModal(null)}>
              <Plus className="w-4 h-4" />
              Add Patient / Staff
            </Button>
          </div>

          <Card className="overflow-hidden border border-gray-100 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="px-6 py-4">User Details</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Phone</th>
                    <th className="px-6 py-4">System Role</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-gray-700">
                  {paginatedData.map((usr) => (
                    <tr key={usr.id} className="hover:bg-gray-50/50">
                      <td className="px-6 py-4 font-bold text-gray-900">{usr.name}</td>
                      <td className="px-6 py-4 text-gray-500">{usr.email}</td>
                      <td className="px-6 py-4 text-gray-500">{usr.phone || 'N/A'}</td>
                      <td className="px-6 py-4">
                        <Badge variant={usr.role === 'admin' ? 'danger' : usr.role === 'doctor' ? 'warning' : 'info'}>
                          {usr.role}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right flex justify-end gap-1.5">
                        <button onClick={() => openUserModal(usr)} className="p-1 text-gray-400 hover:text-blue-600 rounded-lg cursor-pointer">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => triggerDelete('user', usr.id)} className="p-1 text-gray-400 hover:text-red-500 rounded-lg cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="px-6 py-4 border-t border-gray-50 flex justify-between items-center bg-gray-50/25">
                <span className="text-xs text-gray-400">Showing page {currentPage} of {totalPages}</span>
                <div className="flex gap-1">
                  <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} className="p-1.5 rounded-lg border hover:bg-gray-50 cursor-pointer"><ChevronLeft className="w-4 h-4" /></button>
                  <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} className="p-1.5 rounded-lg border hover:bg-gray-50 cursor-pointer"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
            )}
          </Card>
        </div>
      )}

      {/* ================================================== */}
      {/* 3. MANAGE DOCTORS SUBPAGE */}
      {/* ================================================== */}
      {activeTab === 'doctors' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 border border-gray-100 rounded-2xl">
            <div className="flex flex-1 gap-2 w-full">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search doctors by name or specialty..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                />
              </div>
              <select
                value={sortField}
                onChange={(e) => handleSort(e.target.value)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 focus:outline-hidden cursor-pointer"
              >
                <option value="">Sort By</option>
                <option value="experience">Experience</option>
                <option value="price">Consultation Fee</option>
                <option value="rating">Rating</option>
              </select>
            </div>
            <Button variant="primary" size="sm" className="w-full sm:w-auto flex items-center gap-1.5" onClick={() => openDoctorModal(null)}>
              <Plus className="w-4 h-4" />
              Onboard Doctor
            </Button>
          </div>

          <Card className="overflow-hidden border border-gray-100 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="px-6 py-4">Specialist</th>
                    <th className="px-6 py-4">Specialty</th>
                    <th className="px-6 py-4">Rating</th>
                    <th className="px-6 py-4">Experience</th>
                    <th className="px-6 py-4">Consultation Fee</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-gray-700">
                  {paginatedData.map((doc) => (
                    <tr key={doc.id} className="hover:bg-gray-50/50">
                      <td className="px-6 py-4 font-bold text-gray-900">{doc.name}</td>
                      <td className="px-6 py-4 text-blue-600 font-bold">{doc.specialty}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 text-xs text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          {doc.rating} ({doc.reviewsCount})
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">{doc.experience} Years</td>
                      <td className="px-6 py-4 text-gray-900 font-extrabold">${doc.price}</td>
                      <td className="px-6 py-4 text-right flex justify-end gap-1.5">
                        <button onClick={() => openDoctorModal(doc)} className="p-1 text-gray-400 hover:text-blue-600 rounded-lg cursor-pointer">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => triggerDelete('doctor', doc.id)} className="p-1 text-gray-400 hover:text-red-500 rounded-lg cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* ================================================== */}
      {/* 4. MANAGE APPOINTMENTS SUBPAGE */}
      {/* ================================================== */}
      {activeTab === 'appointments' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 border border-gray-100 rounded-2xl">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search appointments by patient, doctor, or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 focus:outline-hidden cursor-pointer shrink-0"
            >
              <option value="">All Statuses</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <Card className="overflow-hidden border border-gray-100 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="px-6 py-4">Patient Name</th>
                    <th className="px-6 py-4">Doctor</th>
                    <th className="px-6 py-4">Scheduled Slot</th>
                    <th className="px-6 py-4">Clinic Fee</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-gray-700">
                  {paginatedData.map((appt) => (
                    <tr key={appt.id} className="hover:bg-gray-50/50">
                      <td className="px-6 py-4 font-bold text-gray-900">{appt.userName}</td>
                      <td className="px-6 py-4 text-gray-500">{appt.doctorName}</td>
                      <td className="px-6 py-4 text-gray-500 font-medium">
                        {appt.date} • {appt.time}
                      </td>
                      <td className="px-6 py-4 text-gray-900 font-extrabold">${appt.price}</td>
                      <td className="px-6 py-4">
                        <Badge variant={appt.status === 'upcoming' ? 'info' : appt.status === 'completed' ? 'success' : 'danger'}>
                          {appt.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {appt.status !== 'cancelled' && (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="text-[10px] py-1 px-2.5 font-bold"
                            onClick={() => handleToggleAppointmentStatus(appt.id, appt.status)}
                          >
                            {appt.status === 'upcoming' ? 'Mark Completed' : 'Mark Upcoming'}
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* ================================================== */}
      {/* 5. MANAGE SERVICES SUBPAGE */}
      {/* ================================================== */}
      {activeTab === 'services' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 border border-gray-100 rounded-2xl">
            <h3 className="text-sm font-bold text-gray-900">Clinic Catalog Services</h3>
            <Button variant="primary" size="sm" className="flex items-center gap-1.5" onClick={() => openServiceModal(null)}>
              <Plus className="w-4 h-4" />
              Configure Service
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="p-5 border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md uppercase tracking-wider">{service.category}</span>
                    <span className="text-sm font-extrabold text-gray-900">${service.price}</span>
                  </div>
                  <h4 className="text-base font-bold text-gray-900 mb-1.5">{service.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4">{service.description}</p>
                </div>
                <div className="border-t border-gray-50 pt-3 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-gray-400">{service.duration} Mins</span>
                  <div className="flex gap-1">
                    <button onClick={() => openServiceModal(service)} className="p-1.5 text-gray-400 hover:text-blue-600 rounded-lg cursor-pointer"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => triggerDelete('service', service.id)} className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* 6. SYSTEM REPORTS PANEL */}
      {/* ================================================== */}
      {activeTab === 'reports' && (
        <Card className="p-6 border border-gray-100 space-y-6">
          <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3">Monthly Workloads & Diagnostic Audits</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics?.monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} tickLine={false} />
                <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="appointments" name="Total Appointments Booked" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {/* ================================================== */}
      {/* CRUD MODALS */}
      {/* ================================================== */}

      {/* Doctor CRUD Modal */}
      <Modal isOpen={isDoctorModalOpen} onClose={() => setIsDoctorModalOpen(false)} title={editingDoctor ? 'Onboard Physician Details' : 'Onboard Clinical Specialist'}>
        <form onSubmit={handleDoctorSubmit} className="space-y-4">
          <Input label="Physician Name" id="doc-name" value={docForm.name} onChange={(e) => setDocForm({ ...docForm, name: e.target.value })} required />
          <Input label="Medical Specialty" id="doc-specialty" value={docForm.specialty} onChange={(e) => setDocForm({ ...docForm, specialty: e.target.value })} required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Experience (Years)" id="doc-exp" type="number" value={docForm.experience} onChange={(e) => setDocForm({ ...docForm, experience: Number(e.target.value) })} required />
            <Input label="Consultation Fee ($)" id="doc-price" type="number" value={docForm.price} onChange={(e) => setDocForm({ ...docForm, price: Number(e.target.value) })} required />
          </div>
          <Input label="Specialist Biography" id="doc-bio" value={docForm.bio} onChange={(e) => setDocForm({ ...docForm, bio: e.target.value })} required />
          <Button variant="primary" className="w-full mt-2" type="submit">Onboard Specialist</Button>
        </form>
      </Modal>

      {/* User CRUD Modal */}
      <Modal isOpen={isUserModalOpen} onClose={() => setIsUserModalOpen(false)} title={editingUser ? 'Edit Account Details' : 'Instantiate Patient Profile'}>
        <form onSubmit={handleUserSubmit} className="space-y-4">
          <Input label="Full Name" id="usr-name" value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} required />
          <Input label="Email Credentials" id="usr-email" type="email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} required />
          <Select
            label="System Access Role"
            id="usr-role"
            value={userForm.role}
            onChange={(e) => setUserForm({ ...userForm, role: e.target.value as any })}
            options={[
              { label: 'Patient (Default)', value: 'user' },
              { label: 'Doctor/Specialist', value: 'doctor' },
              { label: 'Administrator', value: 'admin' }
            ]}
          />
          <Input label="Phone Number" id="usr-phone" value={userForm.phone} onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })} />
          <Button variant="primary" className="w-full mt-2" type="submit">Save Account</Button>
        </form>
      </Modal>

      {/* Service CRUD Modal */}
      <Modal isOpen={isServiceModalOpen} onClose={() => setIsServiceModalOpen(false)} title={editingService ? 'Edit Diagnostic pricing' : 'Launch New Clinical Service'}>
        <form onSubmit={handleServiceSubmit} className="space-y-4">
          <Input label="Service Name" id="srv-name" value={serviceForm.name} onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })} required />
          <Input label="Service Category" id="srv-cat" value={serviceForm.category} onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })} required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Consultation duration (Mins)" id="srv-dur" type="number" value={serviceForm.duration} onChange={(e) => setServiceForm({ ...serviceForm, duration: Number(e.target.value) })} required />
            <Input label="Service Cost ($)" id="srv-price" type="number" value={serviceForm.price} onChange={(e) => setServiceForm({ ...serviceForm, price: Number(e.target.value) })} required />
          </div>
          <Input label="Service Description briefing" id="srv-desc" value={serviceForm.description} onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })} required />
          <Button variant="primary" className="w-full mt-2" type="submit">Publish Service</Button>
        </form>
      </Modal>

      {/* Deletion confirmation dialog */}
      <Dialog
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={confirmDeleteAction}
        title="Expunge Administrative Record"
        description={`Are you absolutely sure you want to delete this ${deletingType} record? This action cannot be reversed.`}
        confirmText="Confirm Deletion"
        type="danger"
      />
    </div>
  );
};
