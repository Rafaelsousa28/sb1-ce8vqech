import React from 'react';
import { X, Trophy, Medal, Award } from 'lucide-react';
import { User } from '../../types';

interface RankingModalProps {
  isOpen: boolean;
  onClose: () => void;
  topBuyers: User[];
}

export const RankingModal: React.FC<RankingModalProps> = ({
  isOpen,
  onClose,
  topBuyers
}) => {
  if (!isOpen) return null;

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-orange-500" />;
      default:
        return <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-sm font-bold">{position}</div>;
    }
  };

  const getRankBg = (position: number) => {
    switch (position) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500';
      case 3:
        return 'bg-gradient-to-r from-orange-400 to-orange-600';
      default:
        return 'bg-gray-100';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Trophy className="w-8 h-8 text-yellow-500" />
              <h2 className="text-2xl font-bold text-gray-900">Top Compradores</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            {topBuyers.map((user, index) => {
              const position = index + 1;
              return (
                <div
                  key={user.id}
                  className={`p-4 rounded-lg border-2 ${
                    position <= 3 
                      ? 'border-transparent' 
                      : 'border-gray-200'
                  }`}
                  style={{
                    background: position <= 3 
                      ? `linear-gradient(135deg, ${
                          position === 1 ? '#fef3c7, #fbbf24' :
                          position === 2 ? '#f3f4f6, #9ca3af' :
                          '#fed7aa, #fb923c'
                        })` 
                      : 'white'
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-md">
                        {getRankIcon(position)}
                      </div>
                      <div>
                        <h3 className={`font-bold text-lg ${
                          position <= 3 ? 'text-white' : 'text-gray-900'
                        }`}>
                          {user.name}
                        </h3>
                        <p className={`text-sm ${
                          position <= 3 ? 'text-white/80' : 'text-gray-600'
                        }`}>
                          {user.phone}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${
                        position <= 3 ? 'text-white' : 'text-gray-900'
                      }`}>
                        {user.total_tickets}
                      </div>
                      <div className={`text-sm ${
                        position <= 3 ? 'text-white/80' : 'text-gray-600'
                      }`}>
                        números
                      </div>
                      <div className={`text-lg font-semibold ${
                        position <= 3 ? 'text-white' : 'text-green-600'
                      }`}>
                        R$ {user.total_spent.toFixed(2).replace('.', ',')}
                      </div>
                    </div>
                  </div>
                  
                  {position <= 3 && (
                    <div className="mt-3 flex items-center justify-center">
                      <div className="bg-white/20 px-3 py-1 rounded-full">
                        <span className="text-white font-medium text-sm">
                          {position === 1 ? '🥇 Campeão' : 
                           position === 2 ? '🥈 Vice-Campeão' : 
                           '🥉 Terceiro Lugar'}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {topBuyers.length === 0 && (
            <div className="text-center py-12">
              <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhum comprador ainda
              </h3>
              <p className="text-gray-600">
                Os compradores aparecerão aqui conforme as vendas acontecerem.
              </p>
            </div>
          )}

          <div className="mt-6 pt-4 border-t">
            <button
              onClick={onClose}
              className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 font-semibold"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};