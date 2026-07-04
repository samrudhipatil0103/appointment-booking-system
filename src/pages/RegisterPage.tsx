/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Heart, User, Mail, Lock, Sparkles } from 'lucide-react';
import { Button, Card, Input, Select } from '../components/UIComponents';
import toast from 'react-hot-toast';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'user' | 'doctor' | 'admin'>('user');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      await register(name, email, role);
      toast.success('Registration successful! Welcome aboard.');
      if (role === 'admin') {
        navigate('/admin/dashboard');
      } else if (role === 'doctor') {
        navigate('/doctor/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err: any) {
      toast.error(err.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-linear-to-tr from-blue-50 via-white to-blue-50/30 relative overflow-hidden">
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
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Create your account</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Get started with professional appointment scheduling</p>
        </div>

        <Card className="p-8 bg-white border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                label="Full Name"
                id="name"
                type="text"
                placeholder="Samuel Patil"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
              <Select
                label="Account Purpose / Role"
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                options={[
                  { label: 'Patient (Book Consultations)', value: 'user' },
                  { label: 'Doctor (Provide Consultations)', value: 'doctor' },
                  { label: 'Administrator (Manage Clinic)', value: 'admin' }
                ]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-sm"
                required
              />
            </div>

            <Button variant="primary" className="w-full py-2.5" type="submit" isLoading={isLoading}>
              Register Account
            </Button>
          </form>

          <p className="text-xs text-center text-gray-500 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-blue-600 hover:text-blue-700">
              Sign In
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
};
