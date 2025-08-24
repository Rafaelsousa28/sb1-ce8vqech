import React, { useState, useEffect } from 'react';
import { Header } from '../components/Layout/Header';
import { RaffleHero } from '../components/RaffleHero';
import { ActionButtons } from '../components/ActionButtons';
import { RaffleInfo } from '../components/RaffleInfo';
import { PromotionCards } from '../components/PromotionCards';
import { QuantitySelector } from '../components/QuantitySelector';
import { CheckoutModal } from '../components/CheckoutModal';
import { RaffleDescription } from '../components/RaffleDescription';
import { Raffle, RafflePromotion } from '../types';

// Mock data - In real app, this would come from Supabase
const mockRaffle: Raffle = {
  id: '1',
  title: 'Ganhe Seu 14° Salário de R$6.000 Reais',
  description: 'Concorra a um prêmio incrível de R$ 6.000,00 que pode mudar sua vida! Números limitados, garante já o seu!',
  image_url: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=400',
  ticket_price: 1.50,
  total_tickets: 10000,
  sold_tickets: 7834,
  draw_date: '2024-12-31',
  status: 'active',
  created_at: '2024-01-01',
  updated_at: '2024-01-01'
};

const mockPromotions: RafflePromotion[] = [
  { id: '1', raffle_id: '1', quantity: 15, price: 15.00, is_popular: false },
  { id: '2', raffle_id: '1', quantity: 30, price: 25.00, is_popular: true },
  { id: '3', raffle_id: '1', quantity: 50, price: 40.00, is_popular: false },
  { id: '4', raffle_id: '1', quantity: 100, price: 75.00, is_popular: false },
  { id: '5', raffle_id: '1', quantity: 200, price: 140.00, is_popular: false },
  { id: '6', raffle_id: '1', quantity: 300, price: 200.00, is_popular: false },
];

export const PublicRaffle: React.FC = () => {
  const [raffle] = useState<Raffle>(mockRaffle);
  const [promotions] = useState<RafflePromotion[]>(mockPromotions);
  const [quantity, setQuantity] = useState(3);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handlePromotionSelect = (selectedQuantity: number, price: number) => {
    setQuantity(selectedQuantity);
  };

  const handleViewNumbers = () => {
    alert('Funcionalidade "Ver meus números" será implementada');
  };

  const handleViewRanking = () => {
    alert('Funcionalidade "Top compradores" será implementada');
  };

  const handleParticipate = () => {
    setIsCheckoutOpen(true);
  };

  const handleCheckoutConfirm = (data: any) => {
    console.log('Checkout data:', data);
    alert('Compra processada! Aguarde confirmação do pagamento para ver seus números.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onViewNumbers={handleViewNumbers} onViewRanking={handleViewRanking} />
      <RaffleHero raffle={raffle} />
      <ActionButtons onViewNumbers={handleViewNumbers} onViewRanking={handleViewRanking} />
      <RaffleInfo raffle={raffle} />
      <PromotionCards promotions={promotions} onSelect={handlePromotionSelect} />
      <QuantitySelector
        quantity={quantity}
        price={raffle.ticket_price}
        onQuantityChange={setQuantity}
        onParticipate={handleParticipate}
      />
      <RaffleDescription description={raffle.description} />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        quantity={quantity}
        unitPrice={raffle.ticket_price}
        onConfirm={handleCheckoutConfirm}
      />
    </div>
  );
};