/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Heart, Mail, Lock, UserCheck, Shield, KeyRound } from 'lucide-react';
import { Button, Card, Input } from '../components/UIComponents';
import toast from 'react-hot-toast';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter an email address');
      return;
    }

    setIsLoading(true);
    try {
      // Determine role based on email helper
      let role: 'user' | 'doctor' | 'admin' = 'user';
      if (email.toLowerCase().includes('admin')) {
        role = 'admin';
      } else if (email.toLowerCase().includes('jenkins') || email.toLowerCase().includes('doctor')) {
        role = 'doctor';
      }

      const user = await login(email, role);
      toast.success(`Welcome back, ${user.name}!`);
      
      // Route based on role
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (user.role === 'doctor') {
        navigate('/doctor/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err: any) {
      toast.error(err.message || 'Login failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = async (demoEmail: string, role: 'user' | 'doctor' | 'admin') => {
    setIsLoading(true);
    try {
      const user = await login(demoEmail, role);
      toast.success(`Logged in as ${user.name} (${role})`);
      if (role === 'admin') {
        navigate('/admin/dashboard');
      } else if (role === 'doctor') {
        navigate('/doctor/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err: any) {
      toast.error('Failed to log in with demo account');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-linear-to-tr from-blue-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Decorative ambient blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-emerald-100/30 blur-3xl" />

      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
              <Heart className="w-5 h-5 fill-white/10" />
            </div>
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">CareSync</span>
          </Link>
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Sign in to your account</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Manage clinical slots and appointment histories</p>
        </div>

        <Card className="p-8 bg-white border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                label="Email Address"
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-sm font-medium text-gray-700">Password</label>
                <Link to="/forgot-password" className="text-xs font-bold text-blue-600 hover:text-blue-700">
                  Forgot?
                </Link>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-sm"
              />
            </div>

            <Button variant="primary" className="w-full py-2.5" type="submit" isLoading={isLoading}>
              Sign In
            </Button>
          </form>

          <p className="text-xs text-center text-gray-500 mt-5">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-bold text-blue-600 hover:text-blue-700">
              Create Account
            </Link>
          </p>
        </Card>

        {/* --- DEMO ACCOUNTS QUICK LOGIN PANEL --- */}
        <div className="bg-blue-50/50 border border-blue-100/80 rounded-2xl p-5 space-y-3.5">
          <span className="block text-center text-[10px] font-extrabold text-blue-700 uppercase tracking-widest">
            ⚡ Quick-Test Portal Roles
          </span>
          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => handleQuickLogin('samrudhipatil0103@gmail.com', 'user')}
              disabled={isLoading}
              className="flex items-center gap-3 px-4 py-2.5 bg-white border border-blue-100 rounded-xl hover:border-blue-300 text-left text-xs font-bold text-gray-700 transition-all shadow-xs cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-blue-500 shrink-0" />
              <div>
                <p className="text-gray-900">Patient Account (Samuel Patil)</p>
                <p className="text-[10px] text-gray-400 font-medium">Book appointments, complete logs, view profiles</p>
              </div>
            </button>

            <button
              onClick={() => handleQuickLogin('sarah.jenkins@hospital.com', 'doctor')}
              disabled={isLoading}
              className="flex items-center gap-3 px-4 py-2.5 bg-white border border-blue-100 rounded-xl hover:border-blue-300 text-left text-xs font-bold text-gray-700 transition-all shadow-xs cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-emerald-500 shrink-0" />
              <div>
                <p className="text-gray-900">Doctor Account (Dr. Jenkins)</p>
                <p className="text-[10px] text-gray-400 font-medium">Review patient lists, slots, upcoming schedules</p>
              </div>
            </button>

            <button
              onClick={() => handleQuickLogin('admin@hospital.com', 'admin')}
              disabled={isLoading}
              className="flex items-center gap-3 px-4 py-2.5 bg-white border border-blue-100 rounded-xl hover:border-blue-300 text-left text-xs font-bold text-gray-700 transition-all shadow-xs cursor-pointer"
            >
              <Shield className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <p className="text-gray-900">Admin Supervisor Account</p>
                <p className="text-[10px] text-gray-400 font-medium">Moderate clinics, doctors, users, analytics</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
