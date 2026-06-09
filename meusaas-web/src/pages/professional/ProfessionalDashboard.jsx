import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, FileText, TrendingUp, 
  Plus, Bell, Search, LogOut, Clock, User, HeartPulse
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import NotificationBell from '../../components/ui/NotificationBell';

export default function ProfessionalDashboard() {
  // 1. Puxamos o 'currentUser' do seu useAuth
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [statsData, setStatsData] = useState({
    totalClients: '...', appointmentsToday: '...', activePlans: '...', monthlyGrowth: '...'
  });
  
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);

  // 2. A proteção agora verifica o 'currentUser'
  if (!currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-emerald-600 font-bold">
        A carregar os seus dados...
      </div>
    );
  }

  // 3. As variáveis extraem os dados do 'currentUser'
  const userName = currentUser.name || 'Profissional';
  const userFirstName = userName.split(' ')[0];
  const userInitial = userName.charAt(0).toUpperCase();
  const userRole = currentUser.role === 'OWNER' ? 'Administrador' : 'Profissional';

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('@MeuSaaS:token');
        const headers = { 'Authorization': `Bearer ${token}` };

        // 1. Busca as estatísticas numéricas (Cards)
        const statsRes = await fetch('http://localhost:8080/api/dashboard/stats', { headers });
        if (statsRes.ok) setStatsData(await statsRes.json());

        // 2. Busca a lista de agendamentos para preencher a tabela inferior
        const appRes = await fetch('http://localhost:8080/api/appointments', { headers });
        if (appRes.ok) {
          const allAppointments = await appRes.json();
          
          // Filtra apenas as consultas que são de hoje para a frente e pega as 5 primeiras
          const now = new Date();
          const futureAppointments = allAppointments
            .filter(app => new Date(app.appointmentDate) >= now)
            .slice(0, 5);
            
          setUpcomingAppointments(futureAppointments);
        }
      } catch (error) { console.error("Erro ao carregar dados:", error); }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    { label: 'Total Clientes', value: statsData.totalClients, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Agendamentos Hoje', value: statsData.appointmentsToday, icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Planos Ativos', value: statsData.activePlans, icon: FileText, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Crescimento', value: statsData.monthlyGrowth, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex font-sans">
      {/* Sidebar Lateral */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col shrink-0">
        <div className="p-6">
          <h1 className="text-xl font-bold text-emerald-600 flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white italic shadow-sm"><HeartPulse className="h-6 w-6 text-white" /></div>
            Vita&Salute Tech
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <div onClick={() => navigate('/professional')} className="flex items-center gap-3 px-4 py-3 bg-emerald-50 text-emerald-700 rounded-xl font-bold cursor-pointer transition-all"><TrendingUp className="w-5 h-5" /> Dashboard</div>
          <div onClick={() => navigate('/professional/clients')} className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors font-medium cursor-pointer"><Users className="w-5 h-5" /> Meus Clientes</div>
          <div onClick={() => navigate('/professional/agenda')} className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors font-medium cursor-pointer"><Calendar className="w-5 h-5" /> Agenda</div>
          <div 
            onClick={() => navigate('/professional/planos')} 
            className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors font-medium cursor-pointer"
          >
            <FileText className="w-5 h-5" /> Planos & Dietas
          </div>
        </nav>
        <div className="p-4 border-t border-slate-100"><button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 w-full rounded-xl transition-colors font-bold"><LogOut className="w-5 h-5" /> Sair</button></div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="flex-1 overflow-y-auto w-full">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Buscar cliente ou agendamento..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white transition-all"/>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl relative transition-colors"><NotificationBell /><span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span></button>
            <div className="flex items-center gap-3 border-l pl-4 ml-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 leading-none mb-1">{userName}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{userRole}</p>
              </div>
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700 font-bold border border-emerald-200 shadow-sm shrink-0">{userInitial}</div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Bem-vindo, {userFirstName}!</h2>
              <p className="text-slate-500 mt-1">Aqui está o seu resumo para hoje.</p>
            </div>
            <button 
              onClick={() => navigate('/professional/agenda')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95 shrink-0"
            >
              <Plus className="w-5 h-5" /> Novo Agendamento
            </button>
          </div>

          {/* Grid de Estatísticas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-10">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:border-emerald-100 transition-colors">
                <div className={`${stat.bg} ${stat.color} p-3.5 rounded-xl shrink-0`}><stat.icon className="w-6 h-6" /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider truncate">{stat.label}</p>
                  <p className="text-2xl font-black text-slate-800 mt-0.5">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Lista de Próximos Atendimentos (DESTRAVADA!) */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-white">
              <h3 className="font-bold text-slate-800 text-lg">Próximos atendimentos</h3>
              <button 
                onClick={() => navigate('/professional/agenda')}
                className="text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                Ver Agenda Completa &rarr;
              </button>
            </div>
            
            {upcomingAppointments.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center">
                 <Calendar className="w-12 h-12 text-slate-200 mb-3" />
                 <p className="text-slate-500 font-medium">Nenhuma consulta marcada para os próximos dias.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {upcomingAppointments.map(app => {
                  const dateObj = new Date(app.appointmentDate);
                  const dateStr = dateObj.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short' });
                  const timeStr = dateObj.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });

                  return (
                    <div key={app.id} className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-slate-100 text-slate-600 w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0">
                          <span className="text-xs font-bold uppercase">{dateObj.toLocaleDateString('pt-PT', { weekday: 'short' })}</span>
                          <span className="text-lg font-black leading-none mt-0.5">{dateObj.getDate()}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">{app.title}</h4>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1 text-sm text-slate-500 font-medium">
                            <span className="flex items-center gap-1"><User className="w-4 h-4" /> {app.client?.name}</span>
                            <span className="hidden sm:inline text-slate-300">•</span>
                            <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg w-fit"><Clock className="w-4 h-4" /> {timeStr}</span>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => navigate(`/professional/clients/${app.client?.id}`)}
                        className="px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-bold rounded-xl hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all shrink-0"
                      >
                        Abrir Perfil
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}