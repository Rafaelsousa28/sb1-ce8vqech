import React, { useState } from 'react';
import { X, Upload, Plus, Trash2 } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface CreateRaffleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: RaffleFormData) => void;
}

interface RaffleFormData {
  title: string;
  description: string;
  image_url: string;
  ticket_price: number;
  total_tickets: number;
  draw_date: string;
  promotions: Array<{
    quantity: number;
    price: number;
    is_popular: boolean;
  }>;
  premium_tickets: Array<{
    ticket_number: string;
    prize_description: string;
  }>;
}

export const CreateRaffleModal: React.FC<CreateRaffleModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [promotions, setPromotions] = useState([
    { quantity: 15, price: 15.00, is_popular: false },
    { quantity: 30, price: 25.00, is_popular: true },
    { quantity: 50, price: 40.00, is_popular: false }
  ]);
  
  const [premiumTickets, setPremiumTickets] = useState<Array<{
    ticket_number: string;
    prize_description: string;
  }>>([]);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<RaffleFormData>();

  const addPromotion = () => {
    setPromotions([...promotions, { quantity: 0, price: 0, is_popular: false }]);
  };

  const removePromotion = (index: number) => {
    setPromotions(promotions.filter((_, i) => i !== index));
  };

  const updatePromotion = (index: number, field: string, value: any) => {
    const updated = [...promotions];
    updated[index] = { ...updated[index], [field]: value };
    setPromotions(updated);
  };

  const addPremiumTicket = () => {
    setPremiumTickets([...premiumTickets, { ticket_number: '', prize_description: '' }]);
  };

  const removePremiumTicket = (index: number) => {
    setPremiumTickets(premiumTickets.filter((_, i) => i !== index));
  };

  const updatePremiumTicket = (index: number, field: string, value: string) => {
    const updated = [...premiumTickets];
    updated[index] = { ...updated[index], [field]: value };
    setPremiumTickets(updated);
  };

  const onFormSubmit = (data: any) => {
    const formData = {
      ...data,
      promotions,
      premium_tickets: premiumTickets
    };
    onSubmit(formData);
    reset();
    setPromotions([
      { quantity: 15, price: 15.00, is_popular: false },
      { quantity: 30, price: 25.00, is_popular: true },
      { quantity: 50, price: 40.00, is_popular: false }
    ]);
    setPremiumTickets([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Criar Nova Rifa</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
            {/* Informações Básicas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título da Rifa
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  {...register('title', { required: 'Título é obrigatório' })}
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL da Imagem
                </label>
                <input
                  type="url"
                  placeholder="https://exemplo.com/imagem.jpg"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  {...register('image_url', { required: 'URL da imagem é obrigatória' })}
                />
                {errors.image_url && (
                  <p className="text-red-500 text-sm mt-1">{errors.image_url.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preço por Número (R$)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  {...register('ticket_price', { 
                    required: 'Preço é obrigatório',
                    min: { value: 0.01, message: 'Preço deve ser maior que 0' }
                  })}
                />
                {errors.ticket_price && (
                  <p className="text-red-500 text-sm mt-1">{errors.ticket_price.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total de Números
                </label>
                <input
                  type="number"
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  {...register('total_tickets', { 
                    required: 'Total de números é obrigatório',
                    min: { value: 1, message: 'Deve ter pelo menos 1 número' }
                  })}
                />
                {errors.total_tickets && (
                  <p className="text-red-500 text-sm mt-1">{errors.total_tickets.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data do Sorteio
                </label>
                <input
                  type="datetime-local"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  {...register('draw_date', { required: 'Data do sorteio é obrigatória' })}
                />
                {errors.draw_date && (
                  <p className="text-red-500 text-sm mt-1">{errors.draw_date.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  {...register('description', { required: 'Descrição é obrigatória' })}
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
                )}
              </div>
            </div>

            {/* Promoções */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Promoções</h3>
                <button
                  type="button"
                  onClick={addPromotion}
                  className="bg-purple-600 text-white px-3 py-1 rounded-lg hover:bg-purple-700 flex items-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Adicionar</span>
                </button>
              </div>

              <div className="space-y-3">
                {promotions.map((promo, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <input
                      type="number"
                      placeholder="Quantidade"
                      value={promo.quantity}
                      onChange={(e) => updatePromotion(index, 'quantity', parseInt(e.target.value) || 0)}
                      className="w-24 px-2 py-1 border border-gray-300 rounded"
                    />
                    <span className="text-gray-600">por</span>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="Preço"
                      value={promo.price}
                      onChange={(e) => updatePromotion(index, 'price', parseFloat(e.target.value) || 0)}
                      className="w-24 px-2 py-1 border border-gray-300 rounded"
                    />
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={promo.is_popular}
                        onChange={(e) => updatePromotion(index, 'is_popular', e.target.checked)}
                        className="rounded"
                      />
                      <span className="text-sm text-gray-600">Mais Popular</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => removePromotion(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Cotas Premiadas */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Cotas Premiadas (Opcional)</h3>
                <button
                  type="button"
                  onClick={addPremiumTicket}
                  className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 flex items-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Adicionar</span>
                </button>
              </div>

              <div className="space-y-3">
                {premiumTickets.map((ticket, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <input
                      type="text"
                      placeholder="Número da cota (ex: 1000)"
                      value={ticket.ticket_number}
                      onChange={(e) => updatePremiumTicket(index, 'ticket_number', e.target.value)}
                      className="w-32 px-2 py-1 border border-gray-300 rounded"
                    />
                    <input
                      type="text"
                      placeholder="Descrição do prêmio"
                      value={ticket.prize_description}
                      onChange={(e) => updatePremiumTicket(index, 'prize_description', e.target.value)}
                      className="flex-1 px-2 py-1 border border-gray-300 rounded"
                    />
                    <button
                      type="button"
                      onClick={() => removePremiumTicket(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                Criar Rifa
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};