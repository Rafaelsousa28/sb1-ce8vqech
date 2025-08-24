export interface Raffle {
  id: string;
  title: string;
  description: string;
  image_url: string;
  ticket_price: number;
  total_tickets: number;
  sold_tickets: number;
  draw_date: string;
  status: 'active' | 'completed' | 'cancelled';
  winner_ticket?: string;
  created_at: string;
  updated_at: string;
}

export interface Purchase {
  id: string;
  raffle_id: string;
  user_name: string;
  user_phone: string;
  user_cpf: string;
  quantity: number;
  total_amount: number;
  payment_status: 'pending' | 'approved' | 'rejected';
  ticket_numbers?: string[];
  created_at: string;
  updated_at: string;
}

export interface RafflePromotion {
  id: string;
  raffle_id: string;
  quantity: number;
  price: number;
  is_popular: boolean;
}

export interface PremiumTicket {
  id: string;
  raffle_id: string;
  ticket_number: string;
  prize_description: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  cpf: string;
  total_spent: number;
  total_tickets: number;
  created_at: string;
}