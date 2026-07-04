/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Menu, X, LogOut, Bell, LayoutDashboard, Calendar, User as UserIcon, 
  Settings, Users, ShieldAlert, Heart, BarChart3, Clock, Moon, Sun, 
  PlusCircle, FolderHeart, ShieldCheck, CheckSquare, Sparkles
} from 'lucide-react';
import { Avatar, Badge, Button } from '../components/UIComponents';
import { api } from '../services/api';
import { Notification } from '../types';

export const DashboardLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Load notification count
    const fetchNotifs = async () => {
      try {
        const notifs = await api.notifications.getNotifications(user.id);
        setNotifications(notifs.filter(n => !n.read));
      } catch (err) {
        console.error(err);
      }
    };
    fetchNotifs();
    
    // Check local storage dark mode
    const isDark = localStorage.getItem('bookingsystem_darkmode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, [user, navigate, location.pathname]);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    localStorage.setItem('bookingsystem_darkmode', String(nextDark));
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) return null;

  // --- ROLE-BASED SIDEBAR NAVIGATION CONFIGS ---
  interface NavLinkItem {
    label: string;
    path: string;
    icon: React.ReactNode;
    badge?: number;
  }

  const userLinks: NavLinkItem[] = [
    { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'Book Appointment', path: '/book-appointment', icon: <PlusCircle className="w-5 h-5" /> },
    { label: 'My Appointments', path: '/my-appointments', icon: <Calendar className="w-5 h-5" /> },
    { label: 'Profile', path: '/profile', icon: <UserIcon className="w-5 h-5" /> },
    { label: 'Notifications', path: '/notifications', icon: <Bell className="w-5 h-5" />, badge: notifications.length },
    { label: 'Settings', path: '/settings', icon: <Settings className="w-5 h-5" /> },
  ];

  const doctorLinks: NavLinkItem[] = [
    { label: 'Doctor Dashboard', path: '/doctor/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'My Patients', path: '/doctor/patients', icon: <Users className="w-5 h-5" /> },
    { label: 'Manage Availability', path: '/doctor/availability', icon: <Clock className="w-5 h-5" /> },
    { label: 'Profile', path: '/profile', icon: <UserIcon className="w-5 h-5" /> },
    { label: 'Notifications', path: '/notifications', icon: <Bell className="w-5 h-5" />, badge: notifications.length },
    { label: 'Settings', path: '/settings', icon: <Settings className="w-5 h-5" /> },
  ];

  const adminLinks: NavLinkItem[] = [
    { label: 'Admin Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'Manage Users', path: '/admin/users', icon: <Users className="w-5 h-5" /> },
    { label: 'Manage Doctors', path: '/admin/doctors', icon: <Heart className="w-5 h-5" /> },
    { label: 'Manage Appointments', path: '/admin/appointments', icon: <Calendar className="w-5 h-5" /> },
    { label: 'Manage Services', path: '/admin/services', icon: <FolderHeart className="w-5 h-5" /> },
    { label: 'Reports & Analytics', path: '/admin/reports', icon: <BarChart3 className="w-5 h-5" /> },
    { label: 'Profile', path: '/profile', icon: <UserIcon className="w-5 h-5" /> },
    { label: 'Settings', path: '/settings', icon: <Settings className="w-5 h-5" /> },
  ];

  const getLinks = () => {
    if (user.role === 'admin') return adminLinks;
    if (user.role === 'doctor') return doctorLinks;
    return userLinks;
  };

  const currentLinks = getLinks();

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-gray-100">
      {/* Brand / Logo */}
      <div className="flex items-center gap-2.5 px-6 py-5.5 border-b border-gray-100">
        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-200">
          <Heart className="w-5 h-5 fill-white/10" />
        </div>
        <div>
          <span className="text-base font-extrabold text-gray-900 tracking-tight">CareSync</span>
          <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest -mt-1">Scheduler</span>
        </div>
      </div>

      {/* Profile Card Summary */}
      <div className="p-4 mx-3 my-4 bg-gray-50 rounded-2xl flex items-center gap-3 border border-gray-100">
        <Avatar src={user.avatar} alt={user.name} size="md" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-gray-900 truncate">{user.name}</p>
          <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{user.role}</p>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {currentLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-xs shadow-blue-100'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-3">
                {link.icon}
                <span>{link.label}</span>
              </div>
              {link.badge !== undefined && link.badge > 0 && (
                <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${isActive ? 'bg-white text-blue-600' : 'bg-blue-50 text-blue-600'}`}>
                  {link.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Controls */}
      <div className="p-4 border-t border-gray-100 space-y-2">
        <button
          onClick={toggleDarkMode}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-600 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            {darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            <span>{darkMode ? 'Light Theme' : 'Dark Theme'}</span>
          </div>
          <span className="text-xs text-gray-400 font-medium">{darkMode ? 'ON' : 'OFF'}</span>
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-red-600 rounded-xl hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-gray-50/50">
      {/* Desktop Sidebar (Permanent) */}
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer (Overlay) */}
      <div className={`fixed inset-0 z-40 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        {/* Backdrop */}
        <div className="fixed inset-0 bg-gray-900/30 backdrop-blur-xs" onClick={() => setSidebarOpen(false)} />
        {/* Sidebar Container */}
        <div className="fixed top-0 bottom-0 left-0 w-64 z-50 transition-transform duration-300">
          {renderSidebarContent()}
        </div>
      </div>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Navbar Header */}
        <header className="h-16 shrink-0 bg-white border-b border-gray-100 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-all cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block text-xs font-bold text-gray-400 uppercase tracking-widest">
              Role: <span className="text-blue-600">{user.role}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification bell */}
            <Link to="/notifications" className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg relative transition-all">
              <Bell className="w-5 h-5" />
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
              )}
            </Link>

            <div className="h-6 w-[1px] bg-gray-100" />

            {/* Profile Avatar Header */}
            <Link to="/profile" className="flex items-center gap-2.5 group">
              <Avatar src={user.avatar} alt={user.name} size="sm" />
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{user.name}</p>
                <p className="text-[10px] font-bold text-gray-400 truncate max-w-[120px]">{user.email}</p>
              </div>
            </Link>
          </div>
        </header>

        {/* Dynamic Nested Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
