import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, Calendar, FileText, TrendingUp, 
  Bell, Search, LogOut, Dumbbell, Apple, Clock, ChevronRight, User, HeartPulse
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import NotificationBell from '../../components/ui/NotificationBell';

export default function PlanosDietasView() {
  // 1. Arquitetura padronizada: usando 'currentUser'
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  // 2. Todos os Hooks (useState) no topo
  const [data, setData] = useState({ workouts: [], diets: [] });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('workouts'); // 'workouts' ou 'diets'
  const [searchTerm, setSearchTerm] = useState('');

  // 3. PROTEÇÃO DE CARREGAMENTO (Escudo contra o undefined)
  if (!currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-emerald-600 font-bold">
        A carregar planos e dietas...
      </div>
    );
  }

  // 4. Extração segura dos dados
  const userName = currentUser.name || 'Profissional';
  const userRole = currentUser.role === 'OWNER' ? 'Administrador' : 'Profissional';
  const userInitial = userName.charAt(0).toUpperCase();

  useEffect(() => {
    const fetchAllPlans = async () => {
      try {
        const token = localStorage.getItem('@MeuSaaS:token');
        const response = await fetch('http://localhost:8080/api/plans', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) setData(await response.json());
      } catch (error) {
        console.error("Erro ao buscar planos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAllPlans();
  }, []);

  // Lógica inteligente de pesquisa: Procura no título do plano OU no nome do cliente
  const filteredWorkouts = data.workouts.filter(w => 
    w.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (w.client?.name && w.client.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredDiets = data.diets.filter(d => 
    d.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (d.client?.name && d.client.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex font-sans">
      {/* Sidebar (Agora com o botão Planos & Dietas ativo) */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col shrink-0">
        <div className="p-6">
          <h1 className="text-xl font-bold text-emerald-600 flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white italic shadow-sm"><HeartPulse className="h-6 w-6" /></div>
            Vita&Salute Tech
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <div onClick={() => navigate('/professional')} className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors font-medium cursor-pointer"><TrendingUp className="w-5 h-5" /> Dashboard</div>
          <div onClick={() => navigate('/professional/clients')} className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors font-medium cursor-pointer"><Users className="w-5 h-5" /> Meus Clientes</div>
          <div onClick={() => navigate('/professional/agenda')} className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors font-medium cursor-pointer"><Calendar className="w-5 h-5" /> Agenda</div>
          <div className="flex items-center gap-3 px-4 py-3 bg-emerald-50 text-emerald-700 rounded-xl font-bold cursor-pointer transition-all"><FileText className="w-5 h-5" /> Planos & Dietas</div>
        </nav>
        <div className="p-4 border-t border-slate-100"><button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 w-full rounded-xl transition-colors font-bold"><LogOut className="w-5 h-5" /> Sair</button></div>
      </aside>

      <main className="flex-1 overflow-y-auto w-full">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4 shrink-0 ml-auto">
            <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl relative transition-colors"><Bell className="w-5 h-5" /></button>
            <div className="flex items-center gap-3 border-l pl-4 ml-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 leading-none mb-1">{userName}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{userRole}</p>
              </div>
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700 font-bold border border-emerald-200 shadow-sm shrink-0">{userInitial}</div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight mb-2">Planos e Dietas</h2>
            <p className="text-slate-500">Visão global de todas as prescrições ativas da sua clínica.</p>
          </div>

          {/* Filtros e Abas */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm w-fit">
              <button 
                onClick={() => setActiveTab('workouts')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all ${activeTab === 'workouts' ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <Dumbbell className="w-4 h-4" /> Treinos ({filteredWorkouts.length})
              </button>
              <button 
                onClick={() => setActiveTab('diets')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all ${activeTab === 'diets' ? 'bg-amber-50 text-amber-700' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <Apple className="w-4 h-4" /> Dietas ({filteredDiets.length})
              </button>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Buscar por plano ou cliente..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Lista de Resultados */}
          {loading ? (
            <div className="text-center py-20 text-slate-400">A carregar planos...</div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="divide-y divide-slate-100">
                {(activeTab === 'workouts' ? filteredWorkouts : filteredDiets).length === 0 ? (
                  <div className="p-12 text-center text-slate-500">Nenhum resultado encontrado.</div>
                ) : (
                  (activeTab === 'workouts' ? filteredWorkouts : filteredDiets).map(item => {
                    const date = new Date(item.createdAt).toLocaleDateString('pt-PT');
                    const isWorkout = activeTab === 'workouts';

                    return (
                      <div key={item.id} className="p-5 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${isWorkout ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>
                            {isWorkout ? <Dumbbell className="w-6 h-6" /> : <Apple className="w-6 h-6" />}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-800 text-lg">{item.title}</h4>
                            <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-slate-500">
                              <span className="flex items-center gap-1 font-medium text-slate-700">
                                <User className="w-4 h-4" /> {item.client?.name || 'Cliente Removido'}
                              </span>
                              <span className="text-slate-300">•</span>
                              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Criado a {date}</span>
                            </div>
                          </div>
                        </div>
                        
                        <button 
                          onClick={() => navigate(`/professional/clients/${item.client?.id}`)}
                          className="flex items-center gap-1 px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-bold rounded-xl opacity-100 sm:opacity-0 group-hover:opacity-100 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all shrink-0"
                        >
                          Abrir Perfil <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}