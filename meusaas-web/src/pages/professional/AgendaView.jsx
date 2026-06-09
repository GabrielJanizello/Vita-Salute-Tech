import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, FileText, TrendingUp, 
  Bell, Search, LogOut, Plus, X, Loader2, Clock, MapPin, User, HeartPulse
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import NotificationBell from '../../components/ui/NotificationBell';

export default function AgendaView() {
  // 1. Mudança para 'currentUser' conforme a nossa arquitetura
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  // 2. TODOS os Hooks (useState) declarados no topo para respeitar as regras do React
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [clients, setClients] = useState([]); 
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const [form, setForm] = useState({
    title: '',
    date: '',
    time: '',
    clientId: '',
    notes: ''
  });

  // 3. PROTEÇÃO DE CARREGAMENTO (Garante que o currentUser existe antes de renderizar)
  if (!currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-emerald-600 font-bold">
        A carregar a sua agenda...
      </div>
    );
  }

  // 4. Extração segura dos dados (agora sabemos que currentUser não é undefined)
  const userName = currentUser.name || 'Profissional';
  const userRole = currentUser.role === 'OWNER' ? 'Administrador' : 'Profissional';
  const userInitial = userName.charAt(0).toUpperCase();

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const headers = { 'Authorization': `Bearer ${token}` };

      // Busca os agendamentos
      const appRes = await fetch('http://localhost:8080/api/appointments', { headers });
      if (appRes.ok) setAppointments(await appRes.json());

      // Busca os clientes (para preencher o select no modal de novo agendamento)
      const cliRes = await fetch('http://localhost:8080/api/clients', { headers });
      if (cliRes.ok) setClients(await cliRes.json());

    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      
      // Junta a data e a hora no formato ISO exigido pelo Java (Ex: 2026-04-10T14:30:00)
      const appointmentDateTime = `${form.date}T${form.time}:00`;

      const response = await fetch('http://localhost:8080/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ 
          title: form.title, 
          appointmentDate: appointmentDateTime, 
          clientId: form.clientId, 
          notes: form.notes 
        })
      });

      if (response.ok) {
        setIsModalOpen(false);
        setForm({ title: '', date: '', time: '', clientId: '', notes: '' });
        fetchData(); // Atualiza a lista
      } else {
        alert('Erro ao criar agendamento.');
      }
    } catch (err) {
      alert('Erro de conexão.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex font-sans">
      {/* Sidebar */}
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
          <div className="flex items-center gap-3 px-4 py-3 bg-emerald-50 text-emerald-700 rounded-xl font-bold cursor-pointer"><Calendar className="w-5 h-5" /> Agenda</div>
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
      <main className="flex-1 overflow-y-auto w-full relative">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4 shrink-0 ml-auto">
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
              <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Agenda</h2>
              <p className="text-slate-500 mt-1">Gira os seus próximos atendimentos e consultas.</p>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <Plus className="w-5 h-5" /> Novo Agendamento
            </button>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400"><Loader2 className="w-8 h-8 animate-spin mb-4 text-emerald-500" /><p>A carregar agenda...</p></div>
          ) : appointments.length === 0 ? (
             <div className="bg-white rounded-3xl border border-slate-100 p-12 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4"><Calendar className="w-10 h-10 text-slate-300" /></div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">A sua agenda está livre!</h3>
                <p className="text-slate-500 max-w-md">Nenhum atendimento marcado para os próximos dias. Clique em "Novo Agendamento" para marcar um horário.</p>
             </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="divide-y divide-slate-100">
                {appointments.map(app => {
                  const dateObj = new Date(app.appointmentDate);
                  const dateStr = dateObj.toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' });
                  const timeStr = dateObj.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
                  
                  return (
                    <div key={app.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center gap-6">
                      {/* Bloco de Data (Esquerda) */}
                      <div className="sm:w-48 shrink-0">
                        <p className="text-sm font-bold text-emerald-600 uppercase tracking-wide">{dateStr}</p>
                        <div className="flex items-center gap-2 text-slate-700 font-black text-2xl mt-1">
                          <Clock className="w-5 h-5 text-slate-400" /> {timeStr}
                        </div>
                      </div>

                      {/* Divisória Vertical */}
                      <div className="hidden sm:block w-px h-16 bg-slate-200"></div>

                      {/* Detalhes (Direita) */}
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-slate-800">{app.title}</h4>
                        <div className="flex items-center gap-2 mt-1 text-slate-500 font-medium">
                          <User className="w-4 h-4" /> Cliente: <span className="text-slate-700">{app.client?.name || 'Desconhecido'}</span>
                        </div>
                        {app.notes && <p className="text-sm text-slate-500 mt-2 italic flex items-start gap-2"><FileText className="w-4 h-4 shrink-0 mt-0.5"/> {app.notes}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* MODAL DE NOVO AGENDAMENTO */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0">
              <div className="flex items-center gap-3"><div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center"><Calendar className="w-5 h-5" /></div><div><h3 className="text-xl font-bold text-slate-800">Novo Agendamento</h3></div></div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 rounded-full transition-colors"><X className="w-6 h-6" /></button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <form id="agenda-form" onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Cliente</label>
                  <select name="clientId" required value={form.clientId} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm font-medium">
                    <option value="">Selecione um cliente...</option>
                    {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Tipo de Atendimento / Título</label>
                  <input type="text" name="title" required value={form.title} onChange={handleChange} placeholder="Ex: Avaliação Inicial, Treino Personal..." className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Data</label>
                    <input type="date" name="date" required value={form.date} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"/>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Hora</label>
                    <input type="time" name="time" required value={form.time} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"/>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Observações <span className="text-slate-400 font-normal">(Opcional)</span></label>
                  <textarea name="notes" rows="3" value={form.notes} onChange={handleChange} placeholder="Alguma nota importante sobre este atendimento?" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm resize-none"></textarea>
                </div>
              </form>
            </div>
            
            <div className="px-6 py-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 sticky bottom-0">
              <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors">Cancelar</button>
              <button type="submit" form="agenda-form" disabled={submitting} className="px-6 py-2.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors flex items-center justify-center min-w-[140px] disabled:opacity-70">{submitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Salvando...</> : 'Confirmar Marcação'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}