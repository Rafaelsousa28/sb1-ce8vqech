import React from 'react';
import { Raffle } from '../../types';

interface RaffleInfoProps {
  raffle: Raffle;
}

export const RaffleInfo: React.FC<RaffleInfoProps> = ({ raffle }) => {
  return (
    <div className="bg-gray-100 py-8">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Sorteio EM BREVE Apenas R$ {raffle.ticket_price.toFixed(2).replace('.', ',')}
        </h2>
        <p className="text-gray-600">
          Quanto mais comprar, maiores são as suas chances de ganhar!
        </p>
      </div>
    </div>
  );
};