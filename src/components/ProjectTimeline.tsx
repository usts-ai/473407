import React from 'react';
import { motion } from 'framer-motion';

interface ProjectStep {
  id: string;
  title: string;
  status: 'completed' | 'in-progress' | 'pending';
  assignee: string;
}

interface ProjectTimelineProps {
  steps: ProjectStep[];
}

const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ steps }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'in-progress':
        return '🔄';
      default:
        return '⏳';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'in-progress':
        return 'bg-blue-500';
      default:
        return 'bg-gray-300';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-200';
      case 'in-progress':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Suivi de projet</h2>
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="text-3xl"
        >
          📅
        </motion.div>
      </div>

      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

        <div className="space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-start space-x-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
                className={`relative z-10 w-12 h-12 rounded-full ${getStatusColor(step.status)} flex items-center justify-center text-white text-xl shadow-lg`}
              >
                {getStatusIcon(step.status)}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className={`flex-1 p-4 rounded-lg border-2 ${getStatusBgColor(step.status)} transition-all hover:shadow-md`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-800">{step.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    step.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : step.status === 'in-progress'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {step.status === 'completed' ? 'Terminé' : step.status === 'in-progress' ? 'En cours' : 'En attente'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 flex items-center space-x-2">
                  <span>👤</span>
                  <span>{step.assignee}</span>
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 pt-4 border-t border-gray-200"
      >
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">
            Progression globale : {steps.filter(s => s.status === 'completed').length} / {steps.length}
          </span>
          <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(steps.filter(s => s.status === 'completed').length / steps.length) * 100}%` }}
              transition={{ delay: 1, duration: 1 }}
              className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectTimeline;
