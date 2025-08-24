import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface RaffleDescriptionProps {
  description: string;
}

export const RaffleDescription: React.FC<RaffleDescriptionProps> = ({ description }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-gray-100 py-4">
      <div className="container mx-auto px-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-left"
        >
          <div className="flex items-center space-x-2">
            <span className="text-xl">📋</span>
            <span className="font-bold text-gray-800">Descrição</span>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-600" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-600" />
          )}
        </button>
        
        {isExpanded && (
          <div className="mt-4 text-gray-700">
            <p>{description}</p>
          </div>
        )}
      </div>
    </div>
  );
};