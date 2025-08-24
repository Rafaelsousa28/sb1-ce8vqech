import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  quantity: number;
  unitPrice: number;
  onConfirm: (data: CheckoutData) => void;
}

interface CheckoutData {
  name: string;
  phone: string;
  cpf: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  quantity,
  unitPrice,
  onConfirm
}) => {
  const [step, setStep] = useState(1);
  const { register, handleSubmit, formState: { errors }, watch } = useForm<CheckoutData>();
  
  const total = quantity * unitPrice;
  const fee = total * 0.035; // 3.5% transaction fee
  const finalTotal = total + fee;

  const onSubmit = (data: CheckoutData) => {
    onConfirm(data);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Checkout</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-blue-100 p-4 rounded-lg mb-6">
            <div className="flex items-center mb-2">
              <span className="text-green-600 mr-2">✓</span>
              <span className="font-medium">
                Valor a pagar {quantity} x R$ {unitPrice.toFixed(2).replace('.', ',')} = R$ {total.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <div className="text-sm text-gray-600">
              Taxa de Transação R$ {fee.toFixed(2).replace('.', ',')}
            </div>
          </div>

          {step === 1 && (
            <div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Informe o celular
                </label>
                <input
                  type="tel"
                  placeholder="Celular (WhatsApp)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  {...register('phone', { 
                    required: 'Celular é obrigatório',
                    pattern: {
                      value: /^\(\d{2}\)\s\d{4,5}-\d{4}$/,
                      message: 'Formato inválido. Use: (11) 99999-9999'
                    }
                  })}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              <button
                onClick={() => watch('phone') && setStep(2)}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-bold flex items-center justify-center space-x-2 hover:bg-green-700 transition-colors"
                disabled={!watch('phone')}
              >
                <span>CONTINUAR</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    placeholder="Informe seu nome completo"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    {...register('name', { required: 'Nome é obrigatório' })}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Celular (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    placeholder="Celular (WhatsApp)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    {...register('phone', { required: 'Celular é obrigatório' })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirme seu Celular
                  </label>
                  <input
                    type="tel"
                    placeholder="Confirme o Celular"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CPF
                  </label>
                  <input
                    type="text"
                    placeholder="000.000.000-00"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    {...register('cpf', { 
                      required: 'CPF é obrigatório',
                      pattern: {
                        value: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
                        message: 'CPF inválido'
                      }
                    })}
                  />
                  {errors.cpf && (
                    <p className="text-red-500 text-sm mt-1">{errors.cpf.message}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-bold flex items-center justify-center space-x-2 hover:bg-green-700 transition-colors mt-6"
              >
                <span>CONTINUAR</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};