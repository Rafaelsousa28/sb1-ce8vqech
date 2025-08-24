import React from 'react';
import { Trophy, ShoppingCart, User } from 'lucide-react';

interface HeaderProps {
  onViewNumbers: () => void;
  onViewRanking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onViewNumbers, onViewRanking }) => {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-purple-800 text-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <h1 className="text-xl font-bold">RifaMax</h1>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={onViewNumbers}
            className="flex items-center space-x-2 bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Ver meus números</span>
          </button>
          <button
            onClick={onViewRanking}
            className="flex items-center space-x-2 bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Trophy className="w-4 h-4" />
            <span className="hidden sm:inline">Top compradores</span>
          </button>
        </div>
      </div>
    </header>
  );
};