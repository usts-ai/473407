import React from 'react';
import { motion } from 'framer-motion';

interface StockLevel {
  name: string;
  current: number;
  threshold: number;
  trend: 'up' | 'down' | 'stable';
}

interface StockChartProps {
  data: StockLevel[];
}

const StockChart: React.FC<StockChartProps> = ({ data }) => {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return '📈';
      case 'down':
        return '📉';
      default:
        return '➡️';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-500';
      case 'down':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  const getBarColor = (current: number, threshold: number) => {
    if (current < threshold) {
      return 'from-red-400 to-red-600';
    } else if (current < threshold * 1.5) {
      return 'from-yellow-400 to-yellow-600';
    }
    return 'from-green-400 to-green-600';
  };

  const maxValue = Math.max(...data.map(item => Math.max(item.current, item.threshold))) * 1.2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Niveaux de stock</h2>
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="text-3xl"
        >
          📊
        </motion.div>
      </div>

      <div className="space-y-4">
        {data.map((item, index) => {
          const percentage = (item.current / maxValue) * 100;
          const thresholdPercentage = (item.threshold / maxValue) * 100;

          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 flex-1 min-w-0">
                  <span className="text-lg">{getTrendIcon(item.trend)}</span>
                  <span className="text-sm font-medium text-gray-700 truncate">
                    {item.name}
                  </span>
                </div>
                <div className="flex items-center space-x-3 ml-2">
                  <span className={`text-sm font-bold ${getTrendColor(item.trend)}`}>
                    {item.current}
                  </span>
                  <span className="text-xs text-gray-400">/ {item.threshold}</span>
                </div>
              </div>

              <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.8, ease: 'easeOut' }}
                  className={`h-full bg-gradient-to-r ${getBarColor(item.current, item.threshold)} rounded-full`}
                />
                {thresholdPercentage < 100 && (
                  <div
                    className="absolute top-0 h-full w-0.5 bg-gray-600 opacity-50"
                    style={{ left: `${thresholdPercentage}%` }}
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500"
      >
        <span>Dernière mise à jour : il y a 5 minutes</span>
        <span className="flex items-center space-x-1">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span>IA active</span>
        </span>
      </motion.div>
    </motion.div>
  );
};

export default StockChart;
