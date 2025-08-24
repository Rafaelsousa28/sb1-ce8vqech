import React, { useState } from 'react';
import { X, Search, Phone, User as UserIcon } from 'lucide-react';
import { Purchase } from '../../types';

interface UserNumbersModalProps {
  isOpen: boolean;
  onClose: () => void;
  purchases: Purchase[];
}

export const UserNumbersModal: React.FC<UserNumbersModalProps> = ({
  isOpen,
  onClose,
  purchases
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredPurchases = purchases.filter(purchase =>
    purchase.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    purchase.user_phone.includes(searchTerm) ||
    purchase.user_cpf.includes(searchTerm)
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved':
        return 'Aprovado';
      case 'pending':
        return 'Pendente';
      case 'rejected':
        return 'Rejeitado';
      default:
        return status;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <UserIcon className="w-8 h-8 text-purple-600" />
              <h2 className="text-2xl font-bold text-gray-900">Números dos Participantes</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar por nome, telefone ou CPF..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Purchases List */}
          <div className="space-y-4">
            {filteredPurchases.map((purchase) => (
              <div key={purchase.id} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <UserIcon className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{purchase.user_name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Phone className="w-4 h-4" />
                          <span>{purchase.user_phone}</span>
                        </div>
                        <span>CPF: {purchase.user_cpf}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(purchase.payment_status)}`}>
                      {getStatusText(purchase.payment_status)}
                    </span>
                    <div className="text-sm text-gray-600 mt-1">
                      {purchase.quantity} números - R$ {purchase.total_amount.toFixed(2).replace('.', ',')}
                    </div>
                  </div>
                </div>

                {/* Numbers Display */}
                {purchase.payment_status === 'approved' && purchase.ticket_numbers && (
                  <div className="mt-3 p-3 bg-white rounded border">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Números Sorteados:</h4>
                    <div className="flex flex-wrap gap-2">
                      {purchase.ticket_numbers.map((number, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-sm font-medium rounded"
                        >
                          {number}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {purchase.payment_status === 'pending' && (
                  <div className="mt-3 p-3 bg-yellow-50 rounded border border-yellow-200">
                    <p className="text-sm text-yellow-800">
                      ⏳ Números serão revelados após confirmação do pagamento
                    </p>
                  </div>
                )}

                {purchase.payment_status === 'rejected' && (
                  <div className="mt-3 p-3 bg-red-50 rounded border border-red-200">
                    <p className="text-sm text-red-800">
                      ❌ Pagamento rejeitado - números não atribuídos
                    </p>
                  </div>
                )}

                <div className="mt-3 text-xs text-gray-500">
                  Compra realizada em: {new Date(purchase.created_at).toLocaleString('pt-BR')}
                </div>
              </div>
            ))}
          </div>

          {filteredPurchases.length === 0 && (
            <div className="text-center py-12">
              <UserIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {searchTerm ? 'Nenhum resultado encontrado' : 'Nenhuma compra ainda'}
              </h3>
              <p className="text-gray-600">
                {searchTerm 
                  ? 'Tente buscar com outros termos'
                  : 'As compras aparecerão aqui conforme forem realizadas.'
                }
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