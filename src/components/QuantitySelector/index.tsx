import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  price: number;
  onQuantityChange: (quantity: number) => void;
  onParticipate: () => void;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  price,
  onQuantityChange,
  onParticipate
}) => {
  const total = quantity * price;

  return (
    <div className="bg-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
              className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
            >
              <Minus className="w-5 h-5" />
            </button>
            
            <div className="text-3xl font-bold w-16 text-center">
              {quantity}
            </div>
            
            <button
              onClick={() => onQuantityChange(quantity + 1)}
              className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <button
            onClick={onParticipate}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center space-x-2 transition-colors min-w-[250px] justify-center"
          >
            <span>✓ Quero participar</span>
            <span className="ml-4">R$ {total.toFixed(2).replace('.', ',')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};