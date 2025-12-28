import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import StockChart from '../components/StockChart';
import ProjectTimeline from '../components/ProjectTimeline';
import VoiceInterface from '../components/VoiceInterface';
import OrderList from '../components/OrderList';

interface DashboardData {
  stats: {
    totalProducts: number;
    lowStock: number;
    pendingOrders: number;
    aiPredictions: number;
  };
  stockLevels: Array<{
    name: string;
    current: number;
    threshold: number;
    trend: 'up' | 'down' | 'stable';
  }>;
  recentOrders: Array<{
    id: string;
    product: string;
    quantity: number;
    date: string;
    status: 'pending' | 'processing' | 'completed';
  }>;
  projectSteps: Array<{
    id: string;
    title: string;
    status: 'completed' | 'in-progress' | 'pending';
    assignee: string;
  }>;
}

const Dashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    stats: {
      totalProducts: 0,
      lowStock: 0,
      pendingOrders: 0,
      aiPredictions: 0,
    },
    stockLevels: [],
    recentOrders: [],
    projectSteps: [],
  });

  useEffect(() => {
    const mockData: DashboardData = {
      stats: {
        totalProducts: 1247,
        lowStock: 23,
        pendingOrders: 8,
        aiPredictions: 156,
      },
      stockLevels: [
        { name: 'Paracétamol 500mg', current: 45, threshold: 50, trend: 'down' },
        { name: 'Ibuprofène 400mg', current: 78, threshold: 50, trend: 'stable' },
        { name: 'Aspirine 100mg', current: 32, threshold: 50, trend: 'down' },
        { name: 'Vitamine D3', current: 120, threshold: 50, trend: 'up' },
        { name: 'Doliprane 1000mg', current: 67, threshold: 50, trend: 'stable' },
        { name: 'Spray nasal', current: 28, threshold: 50, trend: 'down' },
      ],
      recentOrders: [
        { id: 'ORD-001', product: 'Paracétamol 500mg', quantity: 200, date: '2024-01-15', status: 'completed' },
        { id: 'ORD-002', product: 'Ibuprofène 400mg', quantity: 150, date: '2024-01-14', status: 'processing' },
        { id: 'ORD-003', product: 'Aspirine 100mg', quantity: 300, date: '2024-01-14', status: 'pending' },
        { id: 'ORD-004', product: 'Vitamine D3', quantity: 100, date: '2024-01-13', status: 'completed' },
        { id: 'ORD-005', product: 'Spray nasal', quantity: 250, date: '2024-01-13', status: 'processing' },
      ],
      projectSteps: [
        { id: '1', title: 'Analyse des besoins', status: 'completed', assignee: 'Marie Dubois' },
        { id: '2', title: 'Architecture système', status: 'completed', assignee: 'Jean Martin' },
        { id: '3', title: 'Intégration IA', status: 'in-progress', assignee: 'Sophie Bernard' },
        { id: '4', title: 'Tests utilisateurs', status: 'pending', assignee: 'Pierre Leroy' },
        { id: '5', title: 'Déploiement production', status: 'pending', assignee: 'Lucie Moreau' },
      ],
    };

    setTimeout(() => {
      setDashboardData(mockData);
    }, 500);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] via-[#E6E6FA] to-[#ADD8E6]">
      <Header />
      <main className="container mx-auto px-4 py-8 md:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
              Tableau de bord IA Pharmacie
            </h1>
            <p className="text-lg text-gray-600">
              Gestion intelligente des stocks et commandes automatisées
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <StatCard
              title="Produits totaux"
              value={dashboardData.stats.totalProducts}
              icon="📦"
              color="from-[#98FF98] to-[#66DD66]"
              delay={0.1}
            />
            <StatCard
              title="Stocks faibles"
              value={dashboardData.stats.lowStock}
              icon="⚠️"
              color="from-[#FFB6C1] to-[#FF8C9A]"
              delay={0.2}
            />
            <StatCard
              title="Commandes en attente"
              value={dashboardData.stats.pendingOrders}
              icon="📋"
              color="from-[#ADD8E6] to-[#87CEEB]"
              delay={0.3}
            />
            <StatCard
              title="Prédictions IA"
              value={dashboardData.stats.aiPredictions}
              icon="🤖"
              color="from-[#E6E6FA] to-[#D8BFD8]"
              delay={0.4}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <StockChart data={dashboardData.stockLevels} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <VoiceInterface />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <ProjectTimeline steps={dashboardData.projectSteps} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <OrderList orders={dashboardData.recentOrders} />
            </motion.div>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
