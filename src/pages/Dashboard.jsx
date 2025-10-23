import React from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { TrendingDown, Calendar, DollarSign, Target, AlertCircle } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { userData, debtPayoffData } from '../utils/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const percentageCleared = ((userData.loanCleared / userData.totalLoanBalance) * 100).toFixed(1);
  const remainingBalance = userData.totalLoanBalance - userData.loanCleared;

  // Calculate days until due date
  const today = new Date();
  const dueDate = new Date(userData.nextDueDate);
  const daysUntilDue = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
  const paymentStatus = daysUntilDue > 7 ? 'on-time' : daysUntilDue > 0 ? 'pending' : 'overdue';

  // Financial Score color
  const getScoreColor = (score) => {
    if (score >= 80) return 'from-green-400 to-emerald-500';
    if (score >= 60) return 'from-yellow-400 to-orange-500';
    return 'from-red-400 to-pink-500';
  };

  const loanProgressData = {
    labels: ['Paid', 'Remaining'],
    datasets: [
      {
        data: [userData.loanCleared, remainingBalance],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(139, 92, 246, 0.3)',
        ],
        borderColor: [
          'rgba(16, 185, 129, 1)',
          'rgba(139, 92, 246, 0.5)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        borderColor: 'rgba(139, 92, 246, 0.5)',
        borderWidth: 1,
      },
    },
  };

  const lineChartOptions = {
    ...chartOptions,
    scales: {
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
        },
      },
    },
  };

  return (
    <div className="space-y-6 pb-24 md:pb-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">
          Welcome back, <span className="gradient-text">{userData.name.split(' ')[0]}</span>
        </h2>
        <p className="text-gray-400">Here's your financial overview</p>
      </motion.div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Loan Balance Card */}
        <GlassCard glow className="relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <TrendingDown className="h-8 w-8 text-purple-400" />
              <span className="text-xs px-3 py-1 rounded-full bg-purple-500/20 text-purple-300">
                {percentageCleared}% Cleared
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-1">Loan Balance</p>
            <h3 className="text-2xl font-bold text-white mb-2">
              ${remainingBalance.toLocaleString()}
            </h3>
            <div className="w-full bg-white/10 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${percentageCleared}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
          <motion.div
            className="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          />
        </GlassCard>

        {/* Monthly Payment Card */}
        <GlassCard className="relative overflow-hidden">
          <div className="relative z-10">
            <DollarSign className="h-8 w-8 text-cyan-400 mb-4" />
            <p className="text-gray-400 text-sm mb-1">Monthly Payment</p>
            <h3 className="text-2xl font-bold text-white mb-2">
              ${userData.monthlyPayment}
            </h3>
            <div className={`flex items-center space-x-2 ${
              paymentStatus === 'on-time' ? 'text-green-400' :
              paymentStatus === 'pending' ? 'text-orange-400' : 'text-red-400'
            }`}>
              <div className={`w-2 h-2 rounded-full ${
                paymentStatus === 'on-time' ? 'bg-green-400' :
                paymentStatus === 'pending' ? 'bg-orange-400' : 'bg-red-400'
              } animate-pulse`} />
              <span className="text-sm capitalize">{paymentStatus}</span>
            </div>
          </div>
          <motion.div
            className="absolute -right-10 -bottom-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: 0.5,
            }}
          />
        </GlassCard>

        {/* Next Due Date Card */}
        <GlassCard className="relative overflow-hidden">
          <div className="relative z-10">
            <Calendar className="h-8 w-8 text-pink-400 mb-4" />
            <p className="text-gray-400 text-sm mb-1">Next Due Date</p>
            <h3 className="text-2xl font-bold text-white mb-2">
              {new Date(userData.nextDueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </h3>
            <p className="text-sm text-gray-400">
              {daysUntilDue > 0 ? `${daysUntilDue} days left` : 'Payment due!'}
            </p>
          </div>
          <motion.div
            className="absolute -right-10 -bottom-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: 1,
            }}
          />
        </GlassCard>

        {/* Financial Wellness Score */}
        <GlassCard glow className="relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <Target className="h-8 w-8 text-yellow-400" />
              <span className={`text-xs px-3 py-1 rounded-full bg-gradient-to-r ${getScoreColor(userData.financialScore)} bg-opacity-20`}>
                Score
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-1">Financial Wellness</p>
            <h3 className={`text-3xl font-bold bg-gradient-to-r ${getScoreColor(userData.financialScore)} bg-clip-text text-transparent mb-2`}>
              {userData.financialScore}/100
            </h3>
            <div className="w-full bg-white/10 rounded-full h-2">
              <motion.div
                className={`bg-gradient-to-r ${getScoreColor(userData.financialScore)} h-2 rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${userData.financialScore}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
          <motion.div
            className="absolute -right-10 -bottom-10 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: 1.5,
            }}
          />
        </GlassCard>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Loan Progress Circular Chart */}
        <GlassCard className="lg:col-span-1">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <div className="w-1 h-6 bg-gradient-to-b from-green-400 to-purple-500 rounded-full mr-3" />
            Loan Progress
          </h3>
          <div className="relative h-64">
            <Doughnut data={loanProgressData} options={chartOptions} />
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <p className="text-3xl font-bold gradient-text">{percentageCleared}%</p>
              <p className="text-xs text-gray-400">Cleared</p>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="text-sm text-gray-400">Paid</span>
              </div>
              <span className="text-sm font-semibold">${userData.loanCleared.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-purple-400" />
                <span className="text-sm text-gray-400">Remaining</span>
              </div>
              <span className="text-sm font-semibold">${remainingBalance.toLocaleString()}</span>
            </div>
          </div>
        </GlassCard>

        {/* Time Series Chart */}
        <GlassCard className="lg:col-span-2">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full mr-3" />
            Debt Payoff Timeline
          </h3>
          <div className="h-64">
            <Line data={debtPayoffData} options={lineChartOptions} />
          </div>
          <div className="mt-4 flex items-center space-x-2 text-sm text-gray-400">
            <AlertCircle className="h-4 w-4" />
            <span>On track to pay off by 2027</span>
          </div>
        </GlassCard>
      </div>

      {/* Quick Actions */}
      <GlassCard>
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <div className="w-1 h-6 bg-gradient-to-b from-pink-400 to-purple-500 rounded-full mr-3" />
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Make Payment', icon: '💰', color: 'from-green-400 to-emerald-500' },
            { label: 'View History', icon: '📊', color: 'from-blue-400 to-cyan-500' },
            { label: 'Set Goal', icon: '🎯', color: 'from-purple-400 to-pink-500' },
            { label: 'Get Help', icon: '💬', color: 'from-orange-400 to-red-500' },
          ].map((action, index) => (
            <motion.button
              key={action.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`glass-dark p-4 rounded-xl text-center hover:bg-gradient-to-r hover:${action.color} hover:bg-opacity-20 transition-all duration-300`}
            >
              <div className="text-3xl mb-2">{action.icon}</div>
              <p className="text-sm font-medium">{action.label}</p>
            </motion.button>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Dashboard;
