import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  Sparkles,
  DollarSign,
  Calendar,
  CheckCircle,
  ExternalLink,
  TrendingUp,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { opportunities } from '../utils/mockData';
import confetti from 'canvas-confetti';

const OpportunitiesHub = () => {
  const [selectedType, setSelectedType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAIMatches, setShowAIMatches] = useState(false);
  const [appliedIds, setAppliedIds] = useState([]);

  // Filter opportunities
  const filteredOpportunities = opportunities
    .filter(opp => selectedType === 'all' || opp.type === selectedType)
    .filter(opp =>
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.organization.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => b.matchScore - a.matchScore);

  // Get top 3 AI matches
  const topMatches = opportunities
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);

  const handleAIMatch = () => {
    setShowAIMatches(!showAIMatches);
    if (!showAIMatches) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#06b6d4', '#8b5cf6', '#ec4899'],
      });
    }
  };

  const handleApply = (id) => {
    setAppliedIds([...appliedIds, id]);
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#10b981', '#34d399'],
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#10b981', '#34d399'],
    });
  };

  const OpportunityCard = ({ opportunity }) => {
    const isApplied = appliedIds.includes(opportunity.id);

    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        whileHover={{ y: -5 }}
        className="glass rounded-2xl p-6 relative overflow-hidden group cursor-pointer"
      >
        {/* Match Score Badge */}
        <div className="absolute top-4 right-4 z-10">
          <motion.div
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              opportunity.matchScore >= 90
                ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                : opportunity.matchScore >= 80
                ? 'bg-gradient-to-r from-cyan-400 to-blue-500'
                : 'bg-gradient-to-r from-purple-400 to-pink-500'
            }`}
            whileHover={{ scale: 1.1 }}
          >
            {opportunity.matchScore}% Match
          </motion.div>
        </div>

        <div className="relative z-10">
          {/* Icon and Type */}
          <div className="flex items-start space-x-4 mb-4">
            <div className="text-4xl">{opportunity.icon}</div>
            <div className="flex-1">
              <div className={`inline-block px-3 py-1 rounded-full text-xs mb-2 ${
                opportunity.type === 'Scholarship'
                  ? 'bg-purple-500/20 text-purple-400'
                  : opportunity.type === 'Grant'
                  ? 'bg-cyan-500/20 text-cyan-400'
                  : opportunity.type === 'Job'
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-pink-500/20 text-pink-400'
              }`}>
                {opportunity.type}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">
                {opportunity.title}
              </h3>
              <p className="text-sm text-gray-400 mb-3">{opportunity.organization}</p>
              <p className="text-sm text-gray-300 mb-4">{opportunity.description}</p>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            {opportunity.amount > 0 && (
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4 text-green-400" />
                <div>
                  <p className="text-xs text-gray-400">Value</p>
                  <p className="text-sm font-bold text-green-400">
                    ${opportunity.amount.toLocaleString()}
                  </p>
                </div>
              </div>
            )}
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-cyan-400" />
              <div>
                <p className="text-xs text-gray-400">Deadline</p>
                <p className="text-sm font-bold">{opportunity.deadline}</p>
              </div>
            </div>
          </div>

          {/* Eligibility */}
          <div className="glass-dark p-3 rounded-xl mb-4">
            <p className="text-xs text-gray-400 mb-1">Eligibility</p>
            <p className="text-sm">{opportunity.eligibility}</p>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleApply(opportunity.id)}
              disabled={isApplied}
              className={`flex-1 px-4 py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all ${
                isApplied
                  ? 'bg-green-500/20 text-green-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-cyan-500 to-purple-500 hover:shadow-lg hover:shadow-purple-500/50'
              }`}
            >
              {isApplied ? (
                <>
                  <CheckCircle className="h-5 w-5" />
                  <span>Applied</span>
                </>
              ) : (
                <>
                  <span>Apply Now</span>
                  <ExternalLink className="h-4 w-4" />
                </>
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-3 rounded-xl glass-dark hover:bg-white/10 transition-all"
            >
              <ExternalLink className="h-5 w-5" />
            </motion.button>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </motion.div>
    );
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
          <span className="gradient-text">Opportunities Hub</span>
        </h2>
        <p className="text-gray-400">Discover scholarships, grants, jobs, and mentorship programs</p>
      </motion.div>

      {/* AI Match Section */}
      <GlassCard className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/30">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center animate-pulse">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">AI-Powered Matching</h3>
              <p className="text-sm text-gray-400">Get personalized opportunity recommendations</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAIMatch}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            <span className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5" />
              <span>{showAIMatches ? 'Hide' : 'Show'} Top Matches</span>
            </span>
          </motion.button>
        </div>
      </GlassCard>

      {/* AI Matches Display */}
      <AnimatePresence>
        {showAIMatches && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
              <h3 className="text-xl font-bold">Your Top 3 Matches</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {topMatches.map((opp, index) => (
                <motion.div
                  key={opp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <OpportunityCard opportunity={opp} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search opportunities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full glass pl-12 pr-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
          />
        </div>

        {/* Filter */}
        <div className="flex items-center space-x-2 glass px-4 py-3 rounded-xl">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-transparent outline-none cursor-pointer"
          >
            <option value="all">All Types</option>
            <option value="Scholarship">Scholarships</option>
            <option value="Grant">Grants</option>
            <option value="Job">Jobs</option>
            <option value="Mentorship">Mentorship</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Opportunities', value: opportunities.length, icon: '🎯', color: 'from-cyan-400 to-blue-500' },
          { label: 'Applied', value: appliedIds.length, icon: '✅', color: 'from-green-400 to-emerald-500' },
          { label: 'High Match (>85%)', value: opportunities.filter(o => o.matchScore > 85).length, icon: '⭐', color: 'from-yellow-400 to-orange-500' },
          { label: 'This Month', value: 8, icon: '📅', color: 'from-purple-400 to-pink-500' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass p-4 rounded-xl"
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <p className="text-2xl font-bold mb-1">{stat.value}</p>
            <p className="text-xs text-gray-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Opportunities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredOpportunities.map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </AnimatePresence>
      </div>

      {filteredOpportunities.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-gray-400 text-lg">No opportunities found matching your criteria</p>
        </motion.div>
      )}
    </div>
  );
};

export default OpportunitiesHub;
