import React from 'react';
import { RafflePromotion } from '../../types';

interface PromotionCardsProps {
  promotions: RafflePromotion[];
  onSelect: (quantity: number, price: number) => void;
}

export const PromotionCards: React.FC<PromotionCardsProps> = ({ promotions, onSelect }) => {
  return (
    <div className="bg-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center mb-6">
          <span className="text-2xl mr-2">🎯</span>
          <h3 className="text-2xl font-bold text-gray-800">Promoção</h3>
        </div>
        
        <div className="bg-green-600 text-white px-4 py-2 rounded-lg inline-block mb-6 font-bold">
          {promotions.length > 0 && `${promotions[0].quantity} por R$ ${promotions[0].price.toFixed(2).replace('.', ',')}`}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {promotions.map((promo) => (
            <button
              key={promo.id}
              onClick={() => onSelect(promo.quantity, promo.price)}
              className={`p-6 rounded-lg border-2 transition-all hover:scale-105 ${
                promo.is_popular 
                  ? 'bg-green-100 border-green-500 relative' 
                  : 'bg-gray-200 border-gray-300 hover:border-green-500'
              }`}
            >
              {promo.is_popular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  Mais popular
                </div>
              )}
              <div className="text-2xl font-bold text-gray-800 mb-2">+{promo.quantity}</div>
              <div className="text-gray-600">SELECIONAR</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};