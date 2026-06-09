import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Users, Calendar, FileText, TrendingUp, 
  Bell, Search, LogOut, ArrowLeft, User, Dumbbell, Apple, Activity, Mail, Phone, Loader2, Plus, X, Trash2, Edit2
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';

export default function ClientProfileView() {
  const { id } = useParams(); 
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const userName = user?.name || 'Profissional';
  const userRole = user?.role === 'OWNER' ? 'Administrador' : 'Profissional';
  const userInitial = userName.charAt(0).toUpperCase();

  const [loading, setLoading] = useState(true);
  const [clientData, setClientData] = useState(null);
  
  // TREINOS
  const [workouts, setWorkouts] = useState([]);
  const [isWorkoutModalOpen, setIsWorkoutModalOpen] = useState(false);
  const [submittingWorkout, setSubmittingWorkout] = useState(false);
  const [editingWorkoutId, setEditingWorkoutId] = useState(null); // NOVO: Guarda o ID se estivermos a editar
  const [workoutForm, setWorkoutForm] = useState({ title: '', description: '', exercises: '' });

  // DIETAS
  const [diets, setDiets] = useState([]);
  const [isDietModalOpen, setIsDietModalOpen] = useState(false);
  const [submittingDiet, setSubmittingDiet] = useState(false);
  const [editingDietId, setEditingDietId] = useState(null); // NOVO: Guarda o ID se estivermos a editar
  const [dietForm, setDietForm] = useState({ title: '', description: '', meals: '' });

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const headers = { 'Authorization': `Bearer ${token}` };
      const clientRes = await fetch(`http://localhost:8080/api/clients/${id}`, { headers });
      if (clientRes.ok) setClientData(await clientRes.json());
      const workoutsRes = await fetch(`http://localhost:8080/api/workouts/client/${id}`, { headers });
      if (workoutsRes.ok) setWorkouts(await workoutsRes.json());
      const dietsRes = await fetch(`http://localhost:8080/api/diets/client/${id}`, { headers });
      if (dietsRes.ok) setDiets(await dietsRes.json());
    } catch (error) { console.error("Erro:", error); } 
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, [id]);

  // =============== LÓGICA DE TREINOS ===============
  const openNewWorkoutModal = () => {
    setEditingWorkoutId(null);
    setWorkoutForm({ title: '', description: '', exercises: '' });
    setIsWorkoutModalOpen(true);
  };

  const openEditWorkoutModal = (workout) => {
    setEditingWorkoutId(workout.id);
    setWorkoutForm({ title: workout.title, description: workout.description || '', exercises: workout.exercises });
    setIsWorkoutModalOpen(true);
  };

  const handleWorkoutChange = (e) => setWorkoutForm({ ...workoutForm, [e.target.name]: e.target.value });
  
  const handleWorkoutSubmit = async (e) => {
    e.preventDefault();
    setSubmittingWorkout(true);
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const method = editingWorkoutId ? 'PUT' : 'POST';
      const url = editingWorkoutId 
        ? `http://localhost:8080/api/workouts/${editingWorkoutId}` 
        : 'http://localhost:8080/api/workouts';

      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ ...workoutForm, clientId: id })
      });
      if (response.ok) {
        setIsWorkoutModalOpen(false);
        fetchData(); 
      }
    } finally { setSubmittingWorkout(false); }
  };

  const handleDeleteWorkout = async (workoutId) => {
    if (!window.confirm("Tem a certeza que deseja excluir este treino?")) return;
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const response = await fetch(`http://localhost:8080/api/workouts/${workoutId}`, {
        method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) fetchData();
    } catch (error) { alert('Erro de conexão.'); }
  };

  // =============== LÓGICA DE DIETAS ===============
  const openNewDietModal = () => {
    setEditingDietId(null);
    setDietForm({ title: '', description: '', meals: '' });
    setIsDietModalOpen(true);
  };

  const openEditDietModal = (diet) => {
    setEditingDietId(diet.id);
    setDietForm({ title: diet.title, description: diet.description || '', meals: diet.meals });
    setIsDietModalOpen(true);
  };

  const handleDietChange = (e) => setDietForm({ ...dietForm, [e.target.name]: e.target.value });
  
  const handleDietSubmit = async (e) => {
    e.preventDefault();
    setSubmittingDiet(true);
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const method = editingDietId ? 'PUT' : 'POST';
      const url = editingDietId 
        ? `http://localhost:8080/api/diets/${editingDietId}` 
        : 'http://localhost:8080/api/diets';

      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ ...dietForm, clientId: id })
      });
      if (response.ok) {
        setIsDietModalOpen(false);
        fetchData(); 
      }
    } finally { setSubmittingDiet(false); }
  };

  const handleDeleteDiet = async (dietId) => {
    if (!window.confirm("Tem a certeza que deseja excluir esta dieta?")) return;
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const response = await fetch(`http://localhost:8080/api/diets/${dietId}`, {
        method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) fetchData();
    } catch (error) { alert('Erro de conexão.'); }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex font-sans">
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col shrink-0">
        <div className="p-6">
          <h1 className="text-xl font-bold text-emerald-600 flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white italic shadow-sm">V</div>
            VitaSync
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <div onClick={() => navigate('/professional')} className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors font-medium cursor-pointer"><TrendingUp className="w-5 h-5" /> Dashboard</div>
          <div onClick={() => navigate('/professional/clients')} className="flex items-center gap-3 px-4 py-3 bg-emerald-50 text-emerald-700 rounded-xl font-bold cursor-pointer"><Users className="w-5 h-5" /> Meus Clientes</div>
          <div 
            onClick={() => navigate('/professional/agenda')} 
            className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors font-medium cursor-pointer"
          >
            <Calendar className="w-5 h-5" /> Agenda
          </div>
          <div 
            onClick={() => navigate('/professional/planos')} 
            className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors font-medium cursor-pointer"
          >
            <FileText className="w-5 h-5" /> Planos & Dietas
          </div>
        </nav>
        <div className="p-4 border-t border-slate-100"><button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 w-full rounded-xl transition-colors font-bold"><LogOut className="w-5 h-5" /> Sair</button></div>
      </aside>

      <main className="flex-1 overflow-y-auto w-full relative">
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

        <div className="p-8 max-w-7xl mx-auto">
          <button onClick={() => navigate('/professional/clients')} className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 transition-colors font-medium text-sm mb-6 w-fit"><ArrowLeft className="w-4 h-4" /> Voltar para a lista</button>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400"><Loader2 className="w-8 h-8 animate-spin mb-4 text-emerald-500" /><p>A carregar perfil...</p></div>
          ) : clientData ? (
            <>
              {/* CABEÇALHO */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center gap-6 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl font-black shrink-0">{clientData.name.charAt(0).toUpperCase()}</div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-3 mb-1">
                    <h2 className="text-2xl font-bold text-slate-800">{clientData.name}</h2>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-wider">{clientData.status}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-sm text-slate-500 mt-2">
                    <span className="flex items-center justify-center sm:justify-start gap-2"><Mail className="w-4 h-4" /> {clientData.email}</span>
                    <span className="flex items-center justify-center sm:justify-start gap-2"><Phone className="w-4 h-4" /> {clientData.phone || 'Sem contacto'}</span>
                    <span className="flex items-center justify-center sm:justify-start gap-2 font-semibold text-emerald-700"><FileText className="w-4 h-4" /> {clientData.plan}</span>
                  </div>
                </div>
                <div className="flex flex-wrap justify-center gap-3 shrink-0">
                  <button onClick={openNewWorkoutModal} className="px-5 py-2.5 bg-blue-50 text-blue-700 font-bold rounded-xl hover:bg-blue-100 transition-colors text-sm flex items-center gap-2"><Plus className="w-4 h-4" /> Treino</button>
                  <button onClick={openNewDietModal} className="px-5 py-2.5 bg-amber-50 text-amber-700 font-bold rounded-xl hover:bg-amber-100 transition-colors text-sm flex items-center gap-2"><Plus className="w-4 h-4" /> Dieta</button>
                </div>
              </div>

              {/* LISTAS COM BOTÕES DE EDITAR E EXCLUIR */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
                {/* Treinos */}
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2"><Dumbbell className="w-5 h-5 text-blue-600" /> Histórico de Treinos</h3>
                  {workouts.length === 0 ? <p className="text-slate-500 text-sm italic">Nenhum treino prescrito.</p> : (
                    <div className="flex flex-col gap-4">
                      {workouts.map(workout => (
                        <div key={workout.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 transition-all relative group">
                          
                          <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                            <button onClick={() => openEditWorkoutModal(workout)} className="p-2 text-slate-300 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors" title="Editar Treino">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeleteWorkout(workout.id)} className="p-2 text-slate-300 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors" title="Excluir Treino">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          
                          <div className="pr-16 mb-2">
                            <h4 className="font-bold text-slate-800">{workout.title}</h4>
                            <span className="text-[10px] text-slate-400 font-bold uppercase">{new Date(workout.createdAt).toLocaleDateString()}</span>
                          </div>
                          {workout.description && <p className="text-sm text-slate-500 mb-3">{workout.description}</p>}
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 max-h-40 overflow-y-auto">
                            <pre className="text-sm text-slate-700 font-sans whitespace-pre-wrap">{workout.exercises}</pre>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Dietas */}
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2"><Apple className="w-5 h-5 text-amber-600" /> Histórico de Dietas</h3>
                  {diets.length === 0 ? <p className="text-slate-500 text-sm italic">Nenhuma dieta prescrita.</p> : (
                    <div className="flex flex-col gap-4">
                      {diets.map(diet => (
                        <div key={diet.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-300 transition-all relative group">
                          
                          <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                            <button onClick={() => openEditDietModal(diet)} className="p-2 text-slate-300 hover:bg-amber-50 hover:text-amber-600 rounded-lg transition-colors" title="Editar Dieta">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeleteDiet(diet.id)} className="p-2 text-slate-300 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors" title="Excluir Dieta">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="pr-16 mb-2">
                            <h4 className="font-bold text-slate-800">{diet.title}</h4>
                            <span className="text-[10px] text-slate-400 font-bold uppercase">{new Date(diet.createdAt).toLocaleDateString()}</span>
                          </div>
                          {diet.description && <p className="text-sm text-slate-500 mb-3">{diet.description}</p>}
                          <div className="bg-amber-50/30 p-3 rounded-xl border border-amber-100 max-h-40 overflow-y-auto">
                            <pre className="text-sm text-slate-700 font-sans whitespace-pre-wrap">{diet.meals}</pre>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400"><User className="w-12 h-12 mb-4 opacity-20" /><p className="text-lg font-medium text-slate-600">Cliente não encontrado.</p></div>
          )}
        </div>
      </main>

      {/* MODAL DE TREINO (Serve para Criar e Editar) */}
      {isWorkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center"><Dumbbell className="w-5 h-5" /></div>
                <div><h3 className="text-xl font-bold text-slate-800">{editingWorkoutId ? 'Editar Treino' : 'Nova Prescrição'}</h3></div>
              </div>
              <button onClick={() => setIsWorkoutModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 rounded-full transition-colors"><X className="w-6 h-6" /></button>
            </div>
            <div className="p-6 overflow-y-auto">
              <form id="workout-form" onSubmit={handleWorkoutSubmit} className="space-y-5">
                <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Título do Treino</label><input type="text" name="title" required value={workoutForm.title} onChange={handleWorkoutChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm"/></div>
                <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Objetivo / Observações</label><input type="text" name="description" value={workoutForm.description} onChange={handleWorkoutChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm"/></div>
                <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Lista de Exercícios</label><textarea name="exercises" required rows="6" value={workoutForm.exercises} onChange={handleWorkoutChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm resize-none font-sans"></textarea></div>
              </form>
            </div>
            <div className="px-6 py-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 sticky bottom-0">
              <button type="button" onClick={() => setIsWorkoutModalOpen(false)} className="px-5 py-2.5 text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors">Cancelar</button>
              <button type="submit" form="workout-form" disabled={submittingWorkout} className="px-6 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors flex items-center justify-center min-w-[140px] disabled:opacity-70">{submittingWorkout ? 'Salvando...' : 'Salvar'}</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE DIETA (Serve para Criar e Editar) */}
      {isDietModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center"><Apple className="w-5 h-5" /></div>
                <div><h3 className="text-xl font-bold text-slate-800">{editingDietId ? 'Editar Dieta' : 'Novo Plano Alimentar'}</h3></div>
              </div>
              <button onClick={() => setIsDietModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 rounded-full transition-colors"><X className="w-6 h-6" /></button>
            </div>
            <div className="p-6 overflow-y-auto">
              <form id="diet-form" onSubmit={handleDietSubmit} className="space-y-5">
                <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Título da Dieta</label><input type="text" name="title" required value={dietForm.title} onChange={handleDietChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all text-sm"/></div>
                <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Objetivo / Observações</label><input type="text" name="description" value={dietForm.description} onChange={handleDietChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all text-sm"/></div>
                <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Refeições</label><textarea name="meals" required rows="8" value={dietForm.meals} onChange={handleDietChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all text-sm resize-none font-sans"></textarea></div>
              </form>
            </div>
            <div className="px-6 py-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 sticky bottom-0">
              <button type="button" onClick={() => setIsDietModalOpen(false)} className="px-5 py-2.5 text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors">Cancelar</button>
              <button type="submit" form="diet-form" disabled={submittingDiet} className="px-6 py-2.5 text-sm font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl transition-colors flex items-center justify-center min-w-[140px] disabled:opacity-70">{submittingDiet ? 'Salvando...' : 'Salvar'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}