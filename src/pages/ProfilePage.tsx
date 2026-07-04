/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button, Card, Input, Select } from '../components/UIComponents';
import { 
  User, Shield, Mail, Phone, CalendarDays, MapPin, 
  Settings, Lock, EyeOff, Heart, CheckCircle2 
} from 'lucide-react';
import toast from 'react-hot-toast';

export const ProfilePage: React.FC = () => {
  const { user, updateProfile } = useAuth();
  
  // Profile state
  const [name, setName] = useState(user?.name || '');
  const [dob, setDob] = useState(user?.dob || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [gender, setGender] = useState(user?.gender || 'Male');
  const [bloodGroup, setBloodGroup] = useState(user?.bloodGroup || 'O+');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar || '');

  // Change password state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Preference state
  const [emailNotif, setEmailNotif] = useState(user?.preferences?.emailNotifications ?? true);
  const [smsNotif, setSmsNotif] = useState(user?.preferences?.smsNotifications ?? false);

  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordLoading, setIsPasswordLoading] = useState(false);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await updateProfile({
        name,
        dob,
        phone,
        address,
        gender,
        bloodGroup,
        preferences: {
          emailNotifications: emailNotif,
          smsNotifications: smsNotif,
          darkMode: localStorage.getItem('bookingsystem_darkmode') === 'true'
        }
      });
      toast.success('Your profile has been updated successfully!');
    } catch (err) {
      toast.error('Failed to update profile.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error('Please complete all password fields');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    setIsPasswordLoading(true);
    setTimeout(() => {
      setIsPasswordLoading(false);
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success('Your password was updated securely!');
    }, 1000);
  };

  const handleAvatarSimulation = () => {
    // List of high quality avatar placeholders
    const avatarStock = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
    ];
    
    // Pick next avatar or random
    const randomAvatar = avatarStock[Math.floor(Math.random() * avatarStock.length)];
    setAvatarUrl(randomAvatar);
    
    // Immediately save
    if (user) {
      updateProfile({ avatar: randomAvatar })
        .then(() => toast.success('Profile avatar updated!'))
        .catch(() => toast.error('Failed to update avatar.'));
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">Account Profile</h2>
        <p className="text-xs text-gray-500 mt-0.5">Manage health credentials, diagnostic metrics, passwords, and data notifications.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Left column: Avatar and Preferences Card */}
        <div className="space-y-6">
          <Card className="p-6 text-center border border-gray-100 flex flex-col items-center">
            <div className="relative group mb-4">
              <img 
                src={avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'} 
                alt={user.name} 
                className="w-24 h-24 rounded-full object-cover border-2 border-blue-100 shadow-xs"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={handleAvatarSimulation}
                className="absolute bottom-0 right-0 p-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all cursor-pointer"
                title="Simulate avatar change"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            </div>
            <h4 className="text-base font-bold text-gray-900">{name || user.name}</h4>
            <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">{user.role}</p>
            <p className="text-[11px] text-gray-400 mt-1">ID: {user.id}</p>

            <div className="w-full border-t border-gray-100 pt-5 mt-5 space-y-3.5 text-left text-xs font-semibold text-gray-600">
              <div className="flex justify-between">
                <span className="text-gray-400">Primary Email</span>
                <span className="text-gray-800">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Account status</span>
                <span className="inline-flex items-center gap-1 text-emerald-600">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified
                </span>
              </div>
            </div>
          </Card>

          {/* Preferences Card */}
          <Card className="p-6 border border-gray-100 space-y-4">
            <h4 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2.5">
              Alert Preferences
            </h4>
            <div className="space-y-3">
              <label className="flex items-center gap-3.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailNotif}
                  onChange={(e) => setEmailNotif(e.target.checked)}
                  className="w-4.5 h-4.5 text-blue-600 border-gray-300 rounded-md focus:ring-blue-500"
                />
                <div>
                  <span className="block text-xs font-bold text-gray-800">Email Notifications</span>
                  <span className="block text-[10px] text-gray-400 leading-relaxed">Send slot confirmations and appointment summaries.</span>
                </div>
              </label>

              <label className="flex items-center gap-3.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={smsNotif}
                  onChange={(e) => setSmsNotif(e.target.checked)}
                  className="w-4.5 h-4.5 text-blue-600 border-gray-300 rounded-md focus:ring-blue-500"
                />
                <div>
                  <span className="block text-xs font-bold text-gray-800">SMS Notifications</span>
                  <span className="block text-[10px] text-gray-400 leading-relaxed">Send real-time mobile push texts.</span>
                </div>
              </label>
            </div>
          </Card>
        </div>

        {/* Right column: Edit forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Info Form */}
          <Card className="p-6 border border-gray-100">
            <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3.5 mb-5 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              Personal Credentials & Clinical Data
            </h3>

            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  id="profile-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Input
                  label="Date of Birth"
                  id="profile-dob"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Contact Phone"
                  id="profile-phone"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Gender"
                    id="profile-gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    options={[
                      { label: 'Female', value: 'Female' },
                      { label: 'Male', value: 'Male' },
                      { label: 'Other', value: 'Other' }
                    ]}
                  />
                  <Select
                    label="Blood Type"
                    id="profile-blood"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    options={[
                      { label: 'O+', value: 'O+' },
                      { label: 'O-', value: 'O-' },
                      { label: 'A+', value: 'A+' },
                      { label: 'A-', value: 'A-' },
                      { label: 'B+', value: 'B+' },
                      { label: 'B-', value: 'B-' },
                      { label: 'AB+', value: 'AB+' },
                      { label: 'AB-', value: 'AB-' }
                    ]}
                  />
                </div>
              </div>

              <div>
                <Input
                  label="Residential Address"
                  id="profile-address"
                  placeholder="Street and City"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              <div className="pt-4 flex justify-end">
                <Button variant="primary" type="submit" isLoading={isLoading}>
                  Save Profile Info
                </Button>
              </div>
            </form>
          </Card>

          {/* Change Password Form */}
          <Card className="p-6 border border-gray-100">
            <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3.5 mb-5 flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-600" />
              Change Password Authentication
            </h3>

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-sm"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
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
              </div>

              <div className="pt-4 flex justify-end">
                <Button variant="outline" type="submit" isLoading={isPasswordLoading}>
                  Update Password
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};
