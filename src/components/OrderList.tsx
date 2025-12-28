import React from 'react';
import { motion } from 'framer-motion';

interface Order {
  id: string;
  product: string;
  quantity: number;
  date: string;
  status: 'pending' | 'processing' | 'completed';
}

interface OrderListProps {
  orders: Order[];
}

const OrderList: React.FC<OrderListProps> = ({ orders }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'processing':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      default:
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Terminée';
      case 'processing':
        return 'En traitement';
      default:
        return 'En attente';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'processing':
        return '🔄';
      default:
        return '⏳';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Commandes récentes</h2>
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="text-3xl"
        >
          📦
        </motion.div>
      </div>

      <div className="space-y-3">
        {orders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-4 border border-gray-200 hover:border-[#98FF98] transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-lg font-bold text-gray-800">{order.id}</span>
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                    className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)} flex items-center space-x-1`}
                  >
                    <span>{getStatusIcon(order.status)}</span>
                    <span>{getStatusLabel(order.status)}</span>
                  </motion.span>
                </div>
                <p className="text-sm font-medium text-gray-700">{order.product}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Quantité : {order.quantity} unités
                </p>
              </div>
              <div className="text-right ml-4">
                <p className="text-xs text-gray-500">{formatDate(order.date)}</p>
              </div>
            </div>

            {order.status === 'processing' && (
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: index * 0.1 + 0.4, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
                className="mt-2 h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"
              />
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 pt-4 border-t border-gray-200"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 bg-gradient-to-r from-[#98FF98] to-[#66DD66] text-white font-semibold rounded-lg hover:shadow-lg transition-shadow"
        >
          Voir toutes les commandes
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default OrderList;
