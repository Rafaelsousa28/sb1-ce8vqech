import React from 'react';
import { ShoppingCart, Trophy } from 'lucide-react';

interface ActionButtonsProps {
  onViewNumbers: () => void;
  onViewRanking: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({ onViewNumbers, onViewRanking }) => {
  return (
    <div className="bg-gradient-to-r from-gray-800 to-gray-900 py-4">
      <div className="container mx-auto px-4 grid grid-cols-2 gap-4">
        <button 
          onClick={onViewNumbers}
          className="bg-gray-700 hover:bg-gray-600 text-white py-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>Ver meus números</span>
        </button>
        
        <button 
          onClick={onViewRanking}
          className="bg-green-600 hover:bg-green-500 text-white py-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
        >
          <Trophy className="w-5 h-5" />
          <span>Top compradores</span>
        </button>
      </div>
    </div>
  );
};