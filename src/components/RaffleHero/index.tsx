import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Raffle } from '../../types';

interface RaffleHeroProps {
  raffle: Raffle;
}

export const RaffleHero: React.FC<RaffleHeroProps> = ({ raffle }) => {
  const progress = (raffle.sold_tickets / raffle.total_tickets) * 100;

  return (
    <div className="relative overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 text-white">
        <div className="container mx-auto px-4 py-8 relative">
          <button className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/20 p-2 rounded-full hover:bg-black/40 transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/20 p-2 rounded-full hover:bg-black/40 transition-colors">
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto">
            <div className="flex-1 text-center lg:text-left mb-6 lg:mb-0">
              <div className="text-4xl lg:text-6xl font-bold mb-2">
                GANHE COM
              </div>
              <div className="text-4xl lg:text-6xl font-bold mb-2">
                APENAS
              </div>
              <div className="text-5xl lg:text-7xl font-bold text-green-400 mb-2">
                R${raffle.ticket_price.toFixed(2).replace('.', ',')}
              </div>
              <div className="text-sm opacity-80 mb-4">
                **no pacote promocional
              </div>
              
              <div className="bg-green-400 text-black px-4 py-2 rounded-lg inline-block font-bold">
                {raffle.title}
              </div>
              
              <div className="mt-4 text-lg">
                Sua mudança de vida por apenas R$ {raffle.ticket_price.toFixed(2).replace('.', ',')}
              </div>
            </div>

            <div className="flex-1 max-w-md">
              <img 
                src={raffle.image_url} 
                alt={raffle.title}
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
          
          <div className="mt-8 bg-black/20 rounded-lg p-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Progresso</span>
              <span>{raffle.sold_tickets} de {raffle.total_tickets} vendidas</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div 
                className="bg-green-400 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};