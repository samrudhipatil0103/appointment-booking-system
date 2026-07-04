/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Heart, ArrowLeft, KeyRound } from 'lucide-react';
import { Button, Card, Input } from '../components/UIComponents';
import toast from 'react-hot-toast';

export const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      toast.error('Please complete both fields');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Your password has been successfully updated!');
      navigate('/login');
    }, 1200);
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
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Reset Password</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Please configure your new secure access credentials</p>
        </div>

        <Card className="p-8 bg-white border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-sm"
                required
              />
            </div>

            <Button variant="primary" className="w-full py-2.5 flex items-center justify-center gap-2" type="submit" isLoading={isLoading}>
              <KeyRound className="w-4 h-4" />
              <span>Update Password</span>
            </Button>
          </form>

          <div className="mt-6 pt-4 border-t border-gray-100">
            <Link to="/login" className="flex items-center justify-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Login</span>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};
