import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Filter,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { budgetAllocation, transactions, userData } from '../utils/mockData';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BudgetManager = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddTransaction, setShowAddTransaction] = useState(false);

  // Calculate budget percentages
  const needsPercentage = (budgetAllocation.needs.spent / budgetAllocation.needs.allocated) * 100;
  const wantsPercentage = (budgetAllocation.wants.spent / budgetAllocation.wants.allocated) * 100;
  const savingsPercentage = (budgetAllocation.savings.spent / budgetAllocation.savings.allocated) * 100;

  // Filter transactions
  const filteredTransactions = selectedCategory === 'all'
    ? transactions
    : transactions.filter(t => t.category.toLowerCase() === selectedCategory);

  // Heatmap data
  const heatmapData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Needs',
        data: [280, 250, 220, 230],
        backgroundColor: 'rgba(6, 182, 212, 0.7)',
      },
      {
        label: 'Wants',
        data: [150, 180, 170, 120],
        backgroundColor: 'rgba(139, 92, 246, 0.7)',
      },
      {
        label: 'Savings',
        data: [100, 120, 130, 100],
        backgroundColor: 'rgba(16, 185, 129, 0.7)',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: 'rgba(255, 255, 255, 0.7)',
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        borderColor: 'rgba(139, 92, 246, 0.5)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        stacked: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
        },
      },
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
        },
      },
    },
  };

  const BudgetCard = ({ title, allocated, spent, percentage, color, icon }) => {
    const remaining = allocated - spent;
    const isNearLimit = percentage > 80;

    return (
      <GlassCard glow={isNearLimit} className="relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}>
                <span className="text-2xl">{icon}</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-xs text-gray-400">{percentage}% allocation</p>
              </div>
            </div>
            {isNearLimit && (
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <AlertTriangle className="h-5 w-5 text-orange-400" />
              </motion.div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-gray-400 mb-1">Spent</p>
                <p className="text-2xl font-bold">${spent.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 mb-1">Remaining</p>
                <p className={`text-2xl font-bold ${isNearLimit ? 'text-orange-400' : 'text-green-400'}`}>
                  ${remaining.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
              <motion.div
                className={`h-3 rounded-full ${isNearLimit ? 'bg-gradient-to-r from-orange-400 to-red-500' : `bg-gradient-to-r ${color}`}`}
                initial={{ width: 0 }}
                animate={{ width: `${(spent / allocated) * 100}%` }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>

            <div className="flex justify-between text-xs text-gray-400">
              <span>Budget: ${allocated}</span>
              <span>{((spent / allocated) * 100).toFixed(0)}% used</span>
            </div>
          </div>
        </div>

        {isNearLimit && (
          <motion.div
            className="absolute -right-10 -bottom-10 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        )}
      </GlassCard>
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
          <span className="gradient-text">Budget Manager</span>
        </h2>
        <p className="text-gray-400">Track and manage your 50/30/20 budget allocation</p>
      </motion.div>

      {/* Income Overview */}
      <GlassCard className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
              <Wallet className="h-8 w-8 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Monthly Income</p>
              <h3 className="text-3xl font-bold gradient-text">${userData.incomeMonthly.toLocaleString()}</h3>
            </div>
          </div>
          <div className="flex space-x-6">
            <div>
              <p className="text-xs text-gray-400 mb-1">Needs (50%)</p>
              <p className="text-lg font-bold text-cyan-400">${budgetAllocation.needs.allocated}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Wants (30%)</p>
              <p className="text-lg font-bold text-purple-400">${budgetAllocation.wants.allocated}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Savings (20%)</p>
              <p className="text-lg font-bold text-green-400">${budgetAllocation.savings.allocated}</p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Budget Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BudgetCard
          title="Needs"
          allocated={budgetAllocation.needs.allocated}
          spent={budgetAllocation.needs.spent}
          percentage={budgetAllocation.needs.percentage}
          color="from-cyan-400 to-cyan-600"
          icon="🏠"
        />
        <BudgetCard
          title="Wants"
          allocated={budgetAllocation.wants.allocated}
          spent={budgetAllocation.wants.spent}
          percentage={budgetAllocation.wants.percentage}
          color="from-purple-400 to-purple-600"
          icon="🎮"
        />
        <BudgetCard
          title="Savings"
          allocated={budgetAllocation.savings.allocated}
          spent={budgetAllocation.savings.spent}
          percentage={budgetAllocation.savings.percentage}
          color="from-green-400 to-green-600"
          icon="💰"
        />
      </div>

      {/* Weekly Spending Heatmap */}
      <GlassCard>
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full mr-3" />
          Weekly Spending Heatmap
        </h3>
        <div className="h-64">
          <Bar data={heatmapData} options={chartOptions} />
        </div>
      </GlassCard>

      {/* Transactions Section */}
      <GlassCard>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold flex items-center">
            <div className="w-1 h-6 bg-gradient-to-b from-pink-400 to-purple-500 rounded-full mr-3" />
            Recent Transactions
          </h3>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 glass-dark px-4 py-2 rounded-xl">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent text-sm outline-none cursor-pointer"
              >
                <option value="all">All</option>
                <option value="needs">Needs</option>
                <option value="wants">Wants</option>
                <option value="savings">Savings</option>
                <option value="income">Income</option>
              </select>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddTransaction(!showAddTransaction)}
              className="glass-dark px-4 py-2 rounded-xl flex items-center space-x-2 hover:bg-purple-500/20 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span className="text-sm">Add</span>
            </motion.button>
          </div>
        </div>

        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
          <AnimatePresence mode="popLayout">
            {filteredTransactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className="glass-dark p-4 rounded-xl hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{transaction.icon}</div>
                    <div>
                      <h4 className="font-semibold">{transaction.description}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          transaction.category === 'Income' ? 'bg-green-500/20 text-green-400' :
                          transaction.category === 'Needs' ? 'bg-cyan-500/20 text-cyan-400' :
                          transaction.category === 'Wants' ? 'bg-purple-500/20 text-purple-400' :
                          'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {transaction.category}
                        </span>
                        <span className="text-xs text-gray-400">{transaction.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-lg font-bold ${
                      transaction.amount > 0 ? 'text-green-400' : 'text-white'
                    }`}>
                      {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toLocaleString()}
                    </span>
                    {transaction.amount > 0 ? (
                      <ArrowUpRight className="h-5 w-5 text-green-400" />
                    ) : (
                      <ArrowDownRight className="h-5 w-5 text-red-400" />
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </GlassCard>

      {/* Budget Alerts */}
      <GlassCard className="border border-orange-500/30 bg-orange-500/5">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="h-6 w-6 text-orange-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-orange-400 mb-2">Budget Alerts</h3>
            <div className="space-y-2 text-sm text-gray-300">
              {needsPercentage > 80 && (
                <p>• You've used {needsPercentage.toFixed(0)}% of your Needs budget</p>
              )}
              {wantsPercentage > 80 && (
                <p>• You've used {wantsPercentage.toFixed(0)}% of your Wants budget</p>
              )}
              {savingsPercentage < 50 && (
                <p>• Great job! You're on track with your savings goal</p>
              )}
              {needsPercentage < 80 && wantsPercentage < 80 && (
                <p>• All budgets are healthy. Keep up the good work!</p>
              )}
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default BudgetManager;
