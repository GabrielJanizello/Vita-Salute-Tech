import React, { useState, useEffect } from 'react';
import { Dumbbell, Apple, LogOut, User, Loader2, ChevronRight, Activity } from 'lucide-react';
import { Link } from 'react-router-dom'; // <-- Adicionado para a navegação funcionar
import useAuth from '../../hooks/useAuth';

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('workout'); // 'workout', 'diet', ou 'profile'
  
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const studentFirstName = user?.name?.split(' ')[0] || 'Aluno';

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const token = localStorage.getItem('@MeuSaaS:token');
        const response = await fetch('http://localhost:8080/api/student/dashboard', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (response.ok) {
          setData(await response.json());
        }
      } catch (error) {
        console.error('Erro ao buscar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
  }, []);

  // Pega o treino e dieta mais recentes (se existirem)
  const currentWorkout = data?.workouts?.[0] || null;
  const currentDiet = data?.diets?.[0] || null;

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24">
      {/* Header Mobile */}
      <header className="bg-emerald-600 px-6 pt-12 pb-6 rounded-b-3xl shadow-sm text-white sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-emerald-100 text-sm font-medium mb-0.5">Olá,</p>
            <h1 className="text-2xl font-black">{studentFirstName}!</h1>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30 backdrop-blur-sm">
            <span className="text-lg font-bold">{studentFirstName.charAt(0)}</span>
          </div>
        </div>
      </header>

      {/* Área de Conteúdo */}
      <main className="p-6 max-w-md mx-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-emerald-500" />
            <p>A carregar o seu plano...</p>
          </div>
        ) : (
          <>
            {/* TAB: TREINO */}
            {activeTab === 'workout' && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Dumbbell className="w-6 h-6 text-emerald-600" /> Meu Treino
                </h2>
                
                {currentWorkout ? (
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                    <h3 className="font-bold text-lg text-slate-800 mb-1">{currentWorkout.title}</h3>
                    {currentWorkout.description && (
                      <p className="text-slate-500 text-sm mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100 italic">
                        "{currentWorkout.description}"
                      </p>
                    )}
                    
                    <div className="mt-4 bg-slate-800 text-white p-5 rounded-2xl shadow-inner">
                      <pre className="font-sans text-sm whitespace-pre-wrap leading-relaxed">
                        {currentWorkout.exercises}
                      </pre>
                    </div>
                    
                    <button className="w-full mt-6 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 font-bold py-4 rounded-2xl transition-colors flex justify-center items-center gap-2">
                      Finalizar Treino de Hoje
                    </button>
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl p-8 text-center border border-slate-100">
                    <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Dumbbell className="w-8 h-8" />
                    </div>
                    <p className="text-slate-500 font-medium">O seu profissional ainda não prescreveu um treino para si.</p>
                  </div>
                )}
              </div>
            )}

            {/* TAB: DIETA */}
            {activeTab === 'diet' && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Apple className="w-6 h-6 text-emerald-600" /> Minha Dieta
                </h2>
                
                {currentDiet ? (
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                    <h3 className="font-bold text-lg text-slate-800 mb-1">{currentDiet.title}</h3>
                    {currentDiet.description && (
                      <p className="text-slate-500 text-sm mb-4 bg-amber-50 p-3 rounded-xl border border-amber-100 text-amber-800">
                        {currentDiet.description}
                      </p>
                    )}
                    
                    <div className="mt-4 bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
                      <pre className="font-sans text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
                        {currentDiet.meals}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl p-8 text-center border border-slate-100">
                    <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Apple className="w-8 h-8" />
                    </div>
                    <p className="text-slate-500 font-medium">Nenhum plano alimentar ativo no momento.</p>
                  </div>
                )}
              </div>
            )}

            {/* TAB: PERFIL */}
            {activeTab === 'profile' && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-bold text-slate-800 mb-4">Meu Perfil</h2>
                
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-4 flex items-center gap-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xl font-black">
                    {studentFirstName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{user?.name}</h3>
                    <p className="text-slate-500 text-sm">{user?.email}</p>
                  </div>
                </div>

                {/* --- NOVO BOTÃO DE ACESSO À EVOLUÇÃO --- */}
                <Link 
                  to="/student/evolution"
                  className="bg-white border border-slate-100 p-4 rounded-3xl mb-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all active:scale-95 block"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                      <Activity className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-base">O Meu Progresso</h3>
                      <p className="text-slate-500 text-xs">Acompanhar peso e medidas</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </Link>
                {/* -------------------------------------- */}

                <button 
                  onClick={logout}
                  className="w-full bg-white border border-red-100 text-red-500 p-4 rounded-3xl font-bold flex items-center justify-between shadow-sm active:scale-95 transition-transform"
                >
                  <span className="flex items-center gap-3"><LogOut className="w-5 h-5" /> Terminar Sessão</span>
                  <ChevronRight className="w-5 h-5 opacity-50" />
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Menu Inferior Fixo (Mobile Bottom Nav) */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-slate-200 pb-safe pt-2 px-6 pb-4 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          
          <button 
            onClick={() => setActiveTab('workout')}
            className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'workout' ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <div className={`p-2 rounded-xl mb-1 ${activeTab === 'workout' ? 'bg-emerald-50' : ''}`}>
              <Dumbbell className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Treino</span>
          </button>

          <button 
            onClick={() => setActiveTab('diet')}
            className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'diet' ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <div className={`p-2 rounded-xl mb-1 ${activeTab === 'diet' ? 'bg-emerald-50' : ''}`}>
              <Apple className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Dieta</span>
          </button>

          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'profile' ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <div className={`p-2 rounded-xl mb-1 ${activeTab === 'profile' ? 'bg-emerald-50' : ''}`}>
              <User className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Perfil</span>
          </button>

        </div>
      </nav>
    </div>
  );
}