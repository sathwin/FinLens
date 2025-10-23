import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Wallet,
  Lightbulb,
  User,
  MessageCircle
} from 'lucide-react';

const Navigation = ({ onChatToggle }) => {
  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/budget', icon: Wallet, label: 'Budget' },
    { path: '/opportunities', icon: Lightbulb, label: 'Opportunities' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.nav
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="hidden md:flex fixed left-0 top-20 h-[calc(100vh-5rem)] w-64 flex-col p-4 glass-dark border-r border-white/10"
      >
        <div className="flex flex-col space-y-2">
          {navItems.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'glass bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/50'
                    : 'hover:glass hover:border hover:border-white/20'
                }`
              }
            >
              {({ isActive }) => (
                <motion.div
                  className="flex items-center space-x-3 w-full"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <item.icon
                    className={`h-5 w-5 ${
                      isActive ? 'text-cyan-400' : 'text-gray-400'
                    }`}
                  />
                  <span
                    className={`font-medium ${
                      isActive ? 'text-white' : 'text-gray-400'
                    }`}
                  >
                    {item.label}
                  </span>
                </motion.div>
              )}
            </NavLink>
          ))}

          <motion.button
            onClick={onChatToggle}
            className="flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 hover:glass hover:border hover:border-white/20 mt-4"
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle className="h-5 w-5 text-purple-400" />
            <span className="font-medium text-gray-400">AI Coach</span>
          </motion.button>
        </div>

        <div className="mt-auto pt-4 border-t border-white/10">
          <div className="glass-dark p-4 rounded-xl">
            <p className="text-xs text-gray-400 mb-2">Quick Stats</p>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-xs text-gray-500">This Month</span>
                <span className="text-xs font-semibold text-green-400">+$450</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-gray-500">Budget Left</span>
                <span className="text-xs font-semibold text-cyan-400">$880</span>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Bottom Navigation */}
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="md:hidden fixed bottom-0 left-0 right-0 glass-dark border-t border-white/10 backdrop-blur-xl z-50"
      >
        <div className="flex justify-around items-center px-4 py-3">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center space-y-1 px-3 py-2 rounded-xl transition-all duration-300 ${
                  isActive ? 'text-cyan-400' : 'text-gray-400'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className="h-6 w-6" />
                  <span className="text-xs font-medium">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-cyan-400 rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <button
            onClick={onChatToggle}
            className="flex flex-col items-center space-y-1 px-3 py-2 text-purple-400"
          >
            <MessageCircle className="h-6 w-6" />
            <span className="text-xs font-medium">AI</span>
          </button>
        </div>
      </motion.nav>
    </>
  );
};

export default Navigation;
