/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowLeft, Send } from 'lucide-react';
import { Button, Card, Input } from '../components/UIComponents';
import toast from 'react-hot-toast';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      toast.success('Reset link sent successfully!');
    }, 1000);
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
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Forgot Password?</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">We&apos;ll email you instructions to reset your password</p>
        </div>

        <Card className="p-8 bg-white border border-gray-100">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Registered Email Address"
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button variant="primary" className="w-full py-2.5 flex items-center gap-2" type="submit" isLoading={isLoading}>
                <Send className="w-4 h-4" />
                <span>Send Reset Link</span>
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
                <Send className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Recovery Email Dispatched</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                We have sent an authentication password reset link to <span className="font-bold text-gray-800">{email}</span>. Please verify your spam box if it doesn&apos;t load in 2 minutes.
              </p>
              <Link to="/reset-password">
                <Button variant="secondary" size="sm" className="mt-3">
                  Proceed to Reset Form (Demo)
                </Button>
              </Link>
            </div>
          )}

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
