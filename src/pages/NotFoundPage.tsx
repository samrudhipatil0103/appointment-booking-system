/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/UIComponents';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50/50">
      <div className="text-center max-w-sm space-y-6">
        <div className="p-4 bg-red-50 text-red-600 rounded-full inline-block">
          <ShieldAlert className="w-10 h-10" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">404</h1>
          <h2 className="text-base font-bold text-gray-800">Page Not Found</h2>
          <p className="text-xs text-gray-500 leading-relaxed">
            The path you are looking for does not exist or has been relocated to another administrative clinic subdirectory.
          </p>
        </div>
        <div className="pt-2">
          <Button variant="primary" className="w-full flex items-center justify-center gap-1.5 py-2.5" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Dashboard</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
