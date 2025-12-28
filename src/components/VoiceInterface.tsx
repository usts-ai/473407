import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const VoiceInterface: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [responses] = useState([
    { question: 'Avez-vous du paracétamol ?', answer: 'Oui, nous avons 45 boîtes en stock.' },
    { question: 'Quand arrive la prochaine commande ?', answer: 'La commande ORD-002 arrive demain matin.' },
    { question: 'Quel est le stock de vitamine D ?', answer: 'Nous avons 120 unités de Vitamine D3 en stock.' },
  ]);

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTranscript('Écoute en cours...');
      setTimeout(() => {
        setTranscript('Avez-vous du paracétamol ?');
      }, 1500);
    } else {
      setTranscript('');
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
        <h2 className="text-2xl font-bold text-gray-800">Interface vocale IA</h2>
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="text-3xl"
        >
          🎤
        </motion.div>
      </div>

      <div className="space-y-4">
        <motion.div
          className="flex justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        >
          <motion.button
            onClick={handleVoiceToggle}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`w-24 h-24 rounded-full flex items-center justify-center text-4xl shadow-lg transition-all ${
              isListening
                ? 'bg-gradient-to-br from-red-400 to-red-600 animate-pulse'
                : 'bg-gradient-to-br from-[#98FF98] to-[#66DD66]'
            }`}
          >
            {isListening ? '🛑' : '🎙️'}
          </motion.button>
        </motion.div>

        <AnimatePresence mode="wait">
          {transcript && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-gradient-to-r from-[#ADD8E6] to-[#E6E6FA] rounded-lg p-4"
            >
              <p className="text-gray-700 font-medium">{transcript}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-3 mt-6">
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
            Exemples de questions
          </h3>
          {responses.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-gray-50 rounded-lg p-3 border border-gray-200 hover:border-[#98FF98] transition-colors"
            >
              <p className="text-sm text-gray-700 mb-1">
                <span className="font-semibold">Q:</span> {item.question}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">R:</span> {item.answer}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-center space-x-2 text-sm text-gray-500"
        >
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-2 h-2 bg-green-500 rounded-full"
          />
          <span>IA vocale prête</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default VoiceInterface;
