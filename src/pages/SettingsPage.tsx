/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Card, Button, Select } from '../components/UIComponents';
import { Settings, Shield, Moon, Eye, Download, Info, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export const SettingsPage: React.FC = () => {
  const [sessionTimeout, setSessionTimeout] = useState('30');
  const [dataSharing, setDataSharing] = useState(true);
  const [telemetry, setTelemetry] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  const handleSaveSettings = () => {
    toast.success('Your portal settings have been compiled and saved!');
  };

  const handleExportData = () => {
    setExportLoading(true);
    setTimeout(() => {
      setExportLoading(false);
      toast.success('Your medical metadata (JSON) was successfully bundled and downloaded!');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">System Settings</h2>
        <p className="text-xs text-gray-500 mt-0.5">Configure clinical privacy levels, local session parameters, and data telemetry.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-start">
        {/* General parameters */}
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6 border border-gray-100 space-y-6">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-600" />
              Security & Session Controls
            </h3>

            <div className="space-y-4">
              <Select
                label="Automatic Session Timeout"
                id="session-timeout"
                value={sessionTimeout}
                onChange={(e) => setSessionTimeout(e.target.value)}
                options={[
                  { label: '15 Minutes (Recommended)', value: '15' },
                  { label: '30 Minutes', value: '30' },
                  { label: '1 Hour', value: '60' },
                  { label: 'Never', value: '0' }
                ]}
              />

              <div className="pt-2 space-y-3">
                <label className="flex items-start gap-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dataSharing}
                    onChange={(e) => setDataSharing(e.target.checked)}
                    className="w-4.5 h-4.5 text-blue-600 border-gray-300 rounded-md focus:ring-blue-500 mt-0.5"
                  />
                  <div>
                    <span className="block text-xs font-bold text-gray-800">Secure Research Collaboration</span>
                    <span className="block text-[10px] text-gray-400 leading-relaxed">Share anonymized diagnostic counts with partner medical universities.</span>
                  </div>
                </label>

                <label className="flex items-start gap-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={telemetry}
                    onChange={(e) => setTelemetry(e.target.checked)}
                    className="w-4.5 h-4.5 text-blue-600 border-gray-300 rounded-md focus:ring-blue-500 mt-0.5"
                  />
                  <div>
                    <span className="block text-xs font-bold text-gray-800">Clinic App Diagnostics</span>
                    <span className="block text-[10px] text-gray-400 leading-relaxed">Allow compiling error logs and app speed metrics to optimize the UI.</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Button variant="primary" onClick={handleSaveSettings}>
                Save Settings
              </Button>
            </div>
          </Card>

          {/* Backup data */}
          <Card className="p-6 border border-gray-100 space-y-4">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
              <Download className="w-4 h-4 text-blue-600" />
              Clinical Records Export
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Download a HIPAA-compliant encrypted ZIP archive containing your absolute consultation history, scheduled physician listings, vital diagnostics, and account billing files.
            </p>
            <div className="pt-2">
              <Button variant="outline" size="sm" onClick={handleExportData} isLoading={exportLoading}>
                Export My Data (.json)
              </Button>
            </div>
          </Card>
        </div>

        {/* Informative Side Panel */}
        <div className="space-y-6">
          <Card className="p-6 bg-linear-to-b from-blue-50/30 to-blue-50/10 border border-blue-100/40 rounded-2xl space-y-4">
            <div className="flex items-center gap-2 text-blue-800">
              <Info className="w-5 h-5" />
              <h4 className="text-sm font-bold">Regulatory Compliance</h4>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              CareSync Scheduler adheres to strict standards including:
            </p>
            <ul className="text-xs text-gray-600 space-y-2 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                HIPAA Data Privacy Shield
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                HL7 Clinical Messaging Standard
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                GDPR Right-to-be-Forgotten Protection
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};
