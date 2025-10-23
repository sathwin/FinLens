import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit2,
  Save,
  Bell,
  Shield,
  CreditCard,
  Moon,
  Sun,
  CheckCircle,
  Target,
  Calendar,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useTheme } from '../hooks/useTheme';
import { userData, loanTimeline, financialGoals } from '../utils/mockData';
import confetti from 'canvas-confetti';

const Profile = () => {
  const { theme, toggleTheme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [notifications, setNotifications] = useState({
    payment: true,
    budget: true,
    opportunities: true,
    newsletter: false,
  });

  const [userInfo, setUserInfo] = useState({
    name: userData.name,
    email: userData.email,
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
  });

  const handleSave = () => {
    setIsEditing(false);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#34d399'],
    });
  };

  const handleThemeToggle = () => {
    toggleTheme();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: theme === 'dark' ? ['#fbbf24', '#f59e0b'] : ['#6366f1', '#8b5cf6'],
    });
  };

  return (
    <div className="space-y-6 pb-24 md:pb-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">
          <span className="gradient-text">Profile & Settings</span>
        </h2>
        <p className="text-gray-400">Manage your account and preferences</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <GlassCard>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center">
                <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full mr-3" />
                Personal Information
              </h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                className={`px-4 py-2 rounded-xl flex items-center space-x-2 ${
                  isEditing
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                    : 'glass-dark hover:bg-white/10'
                } transition-all`}
              >
                {isEditing ? (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save</span>
                  </>
                ) : (
                  <>
                    <Edit2 className="h-4 w-4" />
                    <span>Edit</span>
                  </>
                )}
              </motion.button>
            </div>

            {/* Profile Avatar */}
            <div className="flex items-center space-x-6 mb-6 pb-6 border-b border-white/10">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-4xl font-bold">
                  {userInfo.name.split(' ').map(n => n[0]).join('')}
                </div>
                <motion.div
                  className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-slate-900"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">{userInfo.name}</h3>
                <p className="text-gray-400 text-sm mb-2">{userData.studentId}</p>
                <div className="flex items-center space-x-2">
                  <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
                    Verified
                  </div>
                  <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-semibold">
                    Premium
                  </div>
                </div>
              </div>
            </div>

            {/* Editable Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs text-gray-400 flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  value={userInfo.name}
                  onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                  disabled={!isEditing}
                  className="w-full glass-dark px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs text-gray-400 flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </label>
                <input
                  type="email"
                  value={userInfo.email}
                  onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                  disabled={!isEditing}
                  className="w-full glass-dark px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs text-gray-400 flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>Phone</span>
                </label>
                <input
                  type="tel"
                  value={userInfo.phone}
                  onChange={(e) => setUserInfo({ ...userInfo, phone: e.target.value })}
                  disabled={!isEditing}
                  className="w-full glass-dark px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs text-gray-400 flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>Location</span>
                </label>
                <input
                  type="text"
                  value={userInfo.location}
                  onChange={(e) => setUserInfo({ ...userInfo, location: e.target.value })}
                  disabled={!isEditing}
                  className="w-full glass-dark px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>
          </GlassCard>

          {/* Financial Goals */}
          <GlassCard>
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <div className="w-1 h-6 bg-gradient-to-b from-green-400 to-emerald-500 rounded-full mr-3" />
              Financial Goals
            </h3>
            <div className="space-y-4">
              {financialGoals.map((goal) => {
                const progress = (goal.current / goal.target) * 100;
                return (
                  <div key={goal.id} className="glass-dark p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Target className="h-5 w-5 text-cyan-400" />
                        <div>
                          <h4 className="font-semibold">{goal.title}</h4>
                          <p className="text-xs text-gray-400">
                            Due: {new Date(goal.deadline).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold">
                          ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-400">{progress.toFixed(0)}%</p>
                      </div>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* Loan Timeline */}
          <GlassCard>
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <div className="w-1 h-6 bg-gradient-to-b from-purple-400 to-pink-500 rounded-full mr-3" />
              Loan Payment Timeline
            </h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 via-cyan-400 to-green-400" />

              <div className="space-y-6">
                {loanTimeline.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative pl-12 pb-4"
                  >
                    <div
                      className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        milestone.status === 'completed'
                          ? 'bg-green-500'
                          : milestone.status === 'current'
                          ? 'bg-cyan-500 animate-pulse'
                          : 'bg-gray-600'
                      }`}
                    >
                      {milestone.status === 'completed' && (
                        <CheckCircle className="h-5 w-5 text-white" />
                      )}
                      {milestone.status === 'current' && (
                        <Calendar className="h-5 w-5 text-white" />
                      )}
                    </div>
                    <div className="glass-dark p-4 rounded-xl">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-400 mb-1">{milestone.year}</p>
                          <h4 className="font-semibold mb-1">{milestone.event}</h4>
                          <p
                            className={`text-sm ${
                              milestone.status === 'completed'
                                ? 'text-green-400'
                                : milestone.status === 'current'
                                ? 'text-cyan-400'
                                : 'text-gray-400'
                            }`}
                          >
                            ${milestone.amount.toLocaleString()}
                          </p>
                        </div>
                        <div
                          className={`px-3 py-1 rounded-full text-xs ${
                            milestone.status === 'completed'
                              ? 'bg-green-500/20 text-green-400'
                              : milestone.status === 'current'
                              ? 'bg-cyan-500/20 text-cyan-400'
                              : 'bg-gray-500/20 text-gray-400'
                          }`}
                        >
                          {milestone.status === 'completed'
                            ? 'Completed'
                            : milestone.status === 'current'
                            ? 'In Progress'
                            : 'Upcoming'}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column - Settings */}
        <div className="space-y-6">
          {/* Theme Toggle */}
          <GlassCard>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <div className="w-1 h-5 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-full mr-2" />
              Appearance
            </h3>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleThemeToggle}
              className="w-full glass-dark p-4 rounded-xl flex items-center justify-between hover:bg-white/10 transition-all"
            >
              <div className="flex items-center space-x-3">
                {theme === 'dark' ? (
                  <Moon className="h-5 w-5 text-purple-400" />
                ) : (
                  <Sun className="h-5 w-5 text-yellow-400" />
                )}
                <span>Theme</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-400 capitalize">{theme}</span>
                <div
                  className={`w-12 h-6 rounded-full relative transition-colors ${
                    theme === 'dark' ? 'bg-purple-500' : 'bg-yellow-500'
                  }`}
                >
                  <motion.div
                    className="absolute top-1 w-4 h-4 bg-white rounded-full"
                    animate={{ left: theme === 'dark' ? 4 : 28 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </div>
              </div>
            </motion.button>
          </GlassCard>

          {/* Notifications */}
          <GlassCard>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <div className="w-1 h-5 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full mr-2" />
              Notifications
            </h3>
            <div className="space-y-3">
              {Object.entries(notifications).map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-center justify-between glass-dark p-3 rounded-xl"
                >
                  <div className="flex items-center space-x-3">
                    <Bell className="h-4 w-4 text-gray-400" />
                    <span className="text-sm capitalize">{key}</span>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setNotifications({ ...notifications, [key]: !value })
                    }
                    className={`w-12 h-6 rounded-full relative transition-colors ${
                      value ? 'bg-green-500' : 'bg-gray-600'
                    }`}
                  >
                    <motion.div
                      className="absolute top-1 w-4 h-4 bg-white rounded-full"
                      animate={{ left: value ? 28 : 4 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  </motion.button>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Connected Accounts */}
          <GlassCard>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <div className="w-1 h-5 bg-gradient-to-b from-purple-400 to-pink-500 rounded-full mr-2" />
              Connected Accounts
            </h3>
            <div className="space-y-3">
              {[
                { name: 'Bank of America', icon: '🏦', status: 'Connected' },
                { name: 'Chase Credit Card', icon: '💳', status: 'Connected' },
                { name: 'PayPal', icon: '💰', status: 'Disconnected' },
              ].map((account) => (
                <div
                  key={account.name}
                  className="glass-dark p-3 rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{account.icon}</span>
                    <div>
                      <p className="text-sm font-semibold">{account.name}</p>
                      <p
                        className={`text-xs ${
                          account.status === 'Connected'
                            ? 'text-green-400'
                            : 'text-gray-400'
                        }`}
                      >
                        {account.status}
                      </p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-xs text-cyan-400 hover:text-cyan-300"
                  >
                    {account.status === 'Connected' ? 'Manage' : 'Connect'}
                  </motion.button>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Security */}
          <GlassCard>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <div className="w-1 h-5 bg-gradient-to-b from-red-400 to-pink-500 rounded-full mr-2" />
              Security
            </h3>
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full glass-dark p-3 rounded-xl flex items-center justify-between hover:bg-white/10 transition-all"
              >
                <div className="flex items-center space-x-3">
                  <Shield className="h-4 w-4 text-green-400" />
                  <span className="text-sm">Two-Factor Auth</span>
                </div>
                <span className="text-xs text-green-400">Enabled</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full glass-dark p-3 rounded-xl flex items-center space-x-3 hover:bg-white/10 transition-all text-left"
              >
                <CreditCard className="h-4 w-4 text-cyan-400" />
                <span className="text-sm">Change Password</span>
              </motion.button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Profile;
