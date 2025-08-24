import React, { useState } from 'react';
import { Plus, Edit, Trash2, Users, DollarSign, Trophy, BarChart3, Settings, Eye, Award, TrendingUp } from 'lucide-react';
import { CreateRaffleModal } from '../components/Admin/CreateRaffleModal';
import { RankingModal } from '../components/Admin/RankingModal';
import { UserNumbersModal } from '../components/Admin/UserNumbersModal';
import { Raffle, User, Purchase } from '../types';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isRankingModalOpen, setIsRankingModalOpen] = useState(false);
  const [isNumbersModalOpen, setIsNumbersModalOpen] = useState(false);
  const [raffles, setRaffles] = useState<Raffle[]>([
    {
      id: '1',
      title: 'Ganhe Seu 14° Salário de R$6.000 Reais',
      description: 'Concorra a um prêmio incrível de R$ 6.000,00 que pode mudar sua vida!',
      image_url: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=400',
      ticket_price: 1.50,
      total_tickets: 10000,
      sold_tickets: 3200,
      draw_date: '2024-12-31',
      status: 'active',
      created_at: '2024-01-01',
      updated_at: '2024-01-01'
    },
    {
      id: '2',
      title: 'iPhone 15 Pro Max 256GB',
      description: 'Concorra ao mais novo iPhone 15 Pro Max com 256GB de armazenamento!',
      image_url: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400',
      ticket_price: 2.00,
      total_tickets: 5000,
      sold_tickets: 4800,
      draw_date: '2024-11-30',
      status: 'active',
      created_at: '2024-01-01',
      updated_at: '2024-01-01'
    },
    {
      id: '3',
      title: 'Carro 0km Volkswagen Gol',
      description: 'Ganhe um carro 0km saindo da concessionária direto para sua garagem!',
      image_url: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=400',
      ticket_price: 5.00,
      total_tickets: 20000,
      sold_tickets: 20000,
      draw_date: '2024-10-15',
      status: 'completed',
      winner_ticket: '15847',
      created_at: '2024-01-01',
      updated_at: '2024-01-01'
    }
  ]);

  // Mock data for top buyers
  const topBuyers: User[] = [
    {
      id: '1',
      name: 'João Silva Santos',
      phone: '(11) 99999-9999',
      cpf: '123.456.789-00',
      total_spent: 2450.00,
      total_tickets: 1633,
      created_at: '2024-01-01'
    },
    {
      id: '2',
      name: 'Maria Oliveira Costa',
      phone: '(11) 88888-8888',
      cpf: '987.654.321-00',
      total_spent: 1890.50,
      total_tickets: 1260,
      created_at: '2024-01-01'
    },
    {
      id: '3',
      name: 'Pedro Almeida Lima',
      phone: '(11) 77777-7777',
      cpf: '456.789.123-00',
      total_spent: 1234.75,
      total_tickets: 823,
      created_at: '2024-01-01'
    }
  ];

  // Mock data for purchases
  const purchases: Purchase[] = [
    {
      id: '1',
      raffle_id: '1',
      user_name: 'João Silva Santos',
      user_phone: '(11) 99999-9999',
      user_cpf: '123.456.789-00',
      quantity: 50,
      total_amount: 75.00,
      payment_status: 'approved',
      ticket_numbers: ['0001', '0002', '0003', '0004', '0005'],
      created_at: '2024-01-01',
      updated_at: '2024-01-01'
    },
    {
      id: '2',
      raffle_id: '1',
      user_name: 'Maria Oliveira Costa',
      user_phone: '(11) 88888-8888',
      user_cpf: '987.654.321-00',
      quantity: 30,
      total_amount: 45.00,
      payment_status: 'pending',
      created_at: '2024-01-01',
      updated_at: '2024-01-01'
    },
    {
      id: '3',
      raffle_id: '1',
      user_name: 'Pedro Almeida Lima',
      user_phone: '(11) 77777-7777',
      user_cpf: '456.789.123-00',
      quantity: 15,
      total_amount: 22.50,
      payment_status: 'rejected',
      created_at: '2024-01-01',
      updated_at: '2024-01-01'
    }
  ];

  const stats = [
    { 
      label: 'Total de Rifas', 
      value: raffles.length.toString(), 
      icon: Trophy, 
      color: 'bg-blue-500' 
    },
    { 
      label: 'Rifas Ativas', 
      value: raffles.filter(r => r.status === 'active').length.toString(), 
      icon: BarChart3, 
      color: 'bg-green-500' 
    },
    { 
      label: 'Total Vendido', 
      value: `R$ ${raffles.reduce((acc, r) => acc + (r.sold_tickets * r.ticket_price), 0).toFixed(2).replace('.', ',')}`, 
      icon: DollarSign, 
      color: 'bg-purple-500' 
    },
    { 
      label: 'Participantes', 
      value: purchases.length.toString(), 
      icon: Users, 
      color: 'bg-orange-500' 
    },
  ];

  const handleCreateRaffle = (data: any) => {
    const newRaffle: Raffle = {
      id: Date.now().toString(),
      title: data.title,
      description: data.description,
      image_url: data.image_url,
      ticket_price: parseFloat(data.ticket_price),
      total_tickets: parseInt(data.total_tickets),
      sold_tickets: 0,
      draw_date: data.draw_date,
      status: 'active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    setRaffles([...raffles, newRaffle]);
    console.log('Nova rifa criada:', newRaffle);
    console.log('Promoções:', data.promotions);
    console.log('Cotas premiadas:', data.premium_tickets);
  };

  const handleDeleteRaffle = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta rifa?')) {
      setRaffles(raffles.filter(r => r.id !== id));
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Ativa';
      case 'completed':
        return 'Finalizada';
      case 'cancelled':
        return 'Cancelada';
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">RifaMax Admin</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Administrador</p>
                <p className="text-sm font-semibold">Admin User</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-200 rounded-lg p-1 mb-8">
          {[
            { id: 'overview', label: 'Visão Geral', icon: BarChart3 },
            { id: 'raffles', label: 'Rifas', icon: Trophy },
            { id: 'users', label: 'Usuários', icon: Users },
            { id: 'reports', label: 'Relatórios', icon: DollarSign },
            { id: 'settings', label: 'Configurações', icon: Settings }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center">
                    <div className={`${stat.color} rounded-lg p-3 mr-4`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-gray-600">{stat.label}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Raffles */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Rifas Recentes</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Rifa
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Progresso
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Receita
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {raffles.map((raffle) => (
                      <tr key={raffle.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900">{raffle.title}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                              <div
                                className="bg-green-500 h-2 rounded-full"
                                style={{ width: `${(raffle.sold_tickets / raffle.total_tickets) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">
                              {raffle.sold_tickets}/{raffle.total_tickets}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          R$ {(raffle.sold_tickets * raffle.ticket_price).toFixed(2).replace('.', ',')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(raffle.status)}`}>
                            {getStatusText(raffle.status)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button className="text-indigo-600 hover:text-indigo-900">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Raffles Tab */}
        {activeTab === 'raffles' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Gerenciar Rifas</h2>
              <button 
                onClick={() => setIsCreateModalOpen(true)}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Nova Rifa</span>
              </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rifa
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Preço/Número
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Vendidos
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Receita
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {raffles.map((raffle) => (
                    <tr key={raffle.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={raffle.image_url} 
                            alt={raffle.title}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <div className="font-medium text-gray-900">{raffle.title}</div>
                            <div className="text-sm text-gray-500">
                              Sorteio: {new Date(raffle.draw_date).toLocaleDateString('pt-BR')}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        R$ {raffle.ticket_price.toFixed(2).replace('.', ',')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {raffle.sold_tickets}/{raffle.total_tickets}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        R$ {(raffle.sold_tickets * raffle.ticket_price).toFixed(2).replace('.', ',')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(raffle.status)}`}>
                          {getStatusText(raffle.status)}
                        </span>
                        {raffle.winner_ticket && (
                          <div className="text-xs text-gray-500 mt-1">
                            Ganhador: #{raffle.winner_ticket}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button 
                          className="text-blue-600 hover:text-blue-900"
                          title="Visualizar"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          className="text-indigo-600 hover:text-indigo-900"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteRaffle(raffle.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Excluir"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Gerenciar Usuários</h2>
              <div className="flex space-x-3">
                <button 
                  onClick={() => setIsNumbersModalOpen(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                >
                  <Eye className="w-4 h-4" />
                  <span>Ver Números</span>
                </button>
                <button 
                  onClick={() => setIsRankingModalOpen(true)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
                >
                  <Award className="w-4 h-4" />
                  <span>Top Compradores</span>
                </button>
              </div>
            </div>

            {/* Top Buyers Preview */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Top 3 Compradores</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {topBuyers.slice(0, 3).map((user, index) => (
                    <div key={user.id} className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        {index + 1}
                      </div>
                      <h4 className="font-semibold text-gray-900">{user.name}</h4>
                      <p className="text-sm text-gray-600">{user.phone}</p>
                      <div className="mt-2">
                        <div className="text-lg font-bold text-purple-600">{user.total_tickets}</div>
                        <div className="text-xs text-gray-500">números</div>
                        <div className="text-sm font-semibold text-green-600">
                          R$ {user.total_spent.toFixed(2).replace('.', ',')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Purchases */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Compras Recentes</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Participante
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quantidade
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Valor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Data
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {purchases.map((purchase) => (
                      <tr key={purchase.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="font-medium text-gray-900">{purchase.user_name}</div>
                            <div className="text-sm text-gray-500">{purchase.user_phone}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {purchase.quantity} números
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          R$ {purchase.total_amount.toFixed(2).replace('.', ',')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            purchase.payment_status === 'approved'
                              ? 'bg-green-100 text-green-800'
                              : purchase.payment_status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {purchase.payment_status === 'approved' ? 'Aprovado' :
                             purchase.payment_status === 'pending' ? 'Pendente' : 'Rejeitado'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(purchase.created_at).toLocaleDateString('pt-BR')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Relatórios Detalhados</h2>
            
            {/* Revenue Chart */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Receita por Rifa</h3>
              <div className="space-y-4">
                {raffles.map((raffle) => {
                  const revenue = raffle.sold_tickets * raffle.ticket_price;
                  const maxRevenue = Math.max(...raffles.map(r => r.sold_tickets * r.ticket_price));
                  const percentage = maxRevenue > 0 ? (revenue / maxRevenue) * 100 : 0;
                  
                  return (
                    <div key={raffle.id} className="flex items-center space-x-4">
                      <div className="w-32 text-sm font-medium text-gray-900 truncate">
                        {raffle.title}
                      </div>
                      <div className="flex-1 bg-gray-200 rounded-full h-4">
                        <div
                          className="bg-purple-600 h-4 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <div className="w-24 text-sm font-semibold text-gray-900 text-right">
                        R$ {revenue.toFixed(2).replace('.', ',')}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sales Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="bg-green-500 rounded-lg p-3 mr-4">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {raffles.reduce((acc, r) => acc + r.sold_tickets, 0)}
                    </p>
                    <p className="text-gray-600">Total Vendido</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="bg-blue-500 rounded-lg p-3 mr-4">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      R$ {raffles.reduce((acc, r) => acc + (r.sold_tickets * r.ticket_price), 0).toFixed(2).replace('.', ',')}
                    </p>
                    <p className="text-gray-600">Receita Total</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="bg-purple-500 rounded-lg p-3 mr-4">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {raffles.filter(r => r.status === 'completed').length}
                    </p>
                    <p className="text-gray-600">Rifas Finalizadas</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="bg-orange-500 rounded-lg p-3 mr-4">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {topBuyers.length}
                    </p>
                    <p className="text-gray-600">Compradores Ativos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs content would be implemented similarly */}
        {activeTab === 'settings' && (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Configurações do Sistema
            </h2>
            <p className="text-gray-600">Esta seção será implementada em breve.</p>
          </div>
        )}
      </div>
      
      {/* Modals */}
      <CreateRaffleModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateRaffle}
      />
      
      <RankingModal
        isOpen={isRankingModalOpen}
        onClose={() => setIsRankingModalOpen(false)}
        topBuyers={topBuyers}
      />
      
      <UserNumbersModal
        isOpen={isNumbersModalOpen}
        onClose={() => setIsNumbersModalOpen(false)}
        purchases={purchases}
      />
    </div>
  );
};