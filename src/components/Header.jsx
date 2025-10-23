import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Sparkles } from 'lucide-react';
import { userData } from '../utils/mockData';

const Header = () => {
  const [displayNetWorth, setDisplayNetWorth] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const end = userData.netWorth;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayNetWorth(end);
        clearInterval(timer);
      } else {
        setDisplayNetWorth(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              <Sparkles className="h-8 w-8 text-cyan-400 animate-pulse" />
              <motion.div
                className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold gradient-text">
                FinLens
              </h1>
              <p className="text-xs text-gray-400">Smart Financial Management</p>
            </div>
          </motion.div>

          <motion.div
            className="glass-dark px-6 py-3 rounded-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-xs text-gray-400">Net Worth</p>
                <motion.p
                  className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400"
                  key={displayNetWorth}
                >
                  ${displayNetWorth.toLocaleString()}
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
