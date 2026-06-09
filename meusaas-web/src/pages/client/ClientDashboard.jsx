import React, { useState, useEffect } from 'react';
import { Calendar, MessageCircle, Activity, Users, DollarSign, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function ClientDashboard() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem('@MeuSaaS:token');

      try {
        const response = await fetch('http://localhost:8080/api/dashboard/stats', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          setStats(data);
        } else {
          setError('Acesso negado. A sua sessão pode ter expirado.');
        }
      } catch (err) {
        setError('Erro ao conectar ao servidor Spring Boot.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="animate-fade-in space-y-6">
      
      {/* CABEÇALHO */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Olá, {currentUser?.name || 'Aluno'}! 👋
          </h1>
          <p className="text-slate-500 mt-1">Bem-vindo ao seu painel de controlo.</p>
          <div className="flex items-center mt-3 space-x-3 text-sm">
            <span className="flex items-center text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded-md">
              <MessageCircle className="w-4 h-4 mr-1" /> Lembretes via WhatsApp Ativos
            </span>
          </div>
        </div>
        <button 
          onClick={() => navigate('/client/book')} 
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-full font-medium shadow-md shadow-emerald-200 transition-all hover:-translate-y-0.5 flex items-center w-full md:w-auto justify-center"
        >
          <Calendar className="w-5 h-5 mr-2"/> Agendar Consulta / Treino
        </button>
      </div>

      {/* ÁREA DE TESTE DE INTEGRAÇÃO */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-slate-700 mb-4 flex items-center">
          <Activity className="w-5 h-5 mr-2 text-blue-500"/> 
          Dados Reais da API (Teste de Integração)
        </h2>
        
        {loading && <p className="text-slate-500 animate-pulse">A carregar dados seguros do servidor...</p>}
        
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center border border-red-100">
            <AlertCircle className="w-5 h-5 mr-2"/> {error}
          </div>
        )}

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center">
              <div className="bg-blue-100 p-3 rounded-xl mr-4"><Users className="w-6 h-6 text-blue-600" /></div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">Total Clientes</p>
                <p className="text-2xl font-black text-slate-800">{stats.totalClients}</p>
              </div>
            </div>
            
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center">
              <div className="bg-emerald-100 p-3 rounded-xl mr-4"><Calendar className="w-6 h-6 text-emerald-600" /></div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">Agendamentos</p>
                <p className="text-2xl font-black text-slate-800">{stats.activeAppointments}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center">
              <div className="bg-purple-100 p-3 rounded-xl mr-4"><DollarSign className="w-6 h-6 text-purple-600" /></div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">Faturação (Mokada)</p>
                <p className="text-2xl font-black text-slate-800">R$ {stats.monthlyRevenue}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CARD ORIGINAL (Estático) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between mt-6">
        <div className="flex items-center">
            <div className="bg-emerald-100 text-emerald-700 w-16 h-16 rounded-2xl flex flex-col items-center justify-center mr-5 font-bold">
              <span className="text-sm uppercase">Mar</span><span className="text-xl">15</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-1">PRÓXIMO COMPROMISSO</p>
              <h3 className="text-xl font-bold text-slate-800">Sessão de Fisioterapia</h3>
            </div>
        </div>
      </div>

    </div>
  );
}