import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, FileText, TrendingUp, 
  Plus, Bell, Search, LogOut, Filter, MoreVertical, Mail, Phone, X, Loader2, CheckCircle, RefreshCw, HeartPulse
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import NotificationBell from '../../components/ui/NotificationBell';

export default function ClientListView() {
  // 1. Alterado para 'currentUser' seguindo a nossa arquitetura limpa
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  
  // ==========================================
  // ESTADOS DA PÁGINA
  // ==========================================
  const [clients, setClients] = useState([]); 
  const [loadingList, setLoadingList] = useState(true); 
  const [inviteCode, setInviteCode] = useState('GERANDO...');
  
  // Estados para o Modal de Novo Cliente
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingForm, setLoadingForm] = useState(false);
  const [errorForm, setErrorForm] = useState('');
  const [success, setSuccess] = useState(false);
  
  // ==========================================
  // PROTEÇÃO DE CARREGAMENTO (O mesmo escudo do Dashboard)
  // ==========================================
  if (!currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-emerald-600 font-bold">
        A carregar a sua lista de clientes...
      </div>
    );
  }

  // 2. Extração segura dos dados do utilizador
  const userName = currentUser.name || 'Profissional';
  const userInitial = userName.charAt(0).toUpperCase();
  const userRole = currentUser.role === 'OWNER' ? 'Administrador' : 'Profissional';

  // ==========================================
  // BUSCAR CLIENTES NA API (GET)
  // ==========================================
  const fetchClients = async () => {
    setLoadingList(true);
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const response = await fetch('http://localhost:8080/api/clients', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setClients(data); 
      }
    } catch (error) {
      console.error("Erro ao buscar clientes:", error);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchClients();
    
    // Vai buscar o código de convite atualizado ao servidor
    const fetchInviteCode = async () => {
      try {
        const token = localStorage.getItem('@MeuSaaS:token');
        const response = await fetch('http://localhost:8080/api/dashboard/my-invite-code', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setInviteCode(data.code); // Atualiza a tela com o código real!
        }
      } catch (error) {
        console.error("Erro ao buscar código de convite:", error);
      }
    };
    
    fetchInviteCode();
  }, []);

  // ==========================================
  // SALVAR NOVO CLIENTE NA API (POST)
  // ==========================================
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: 'Avaliação Inicial'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoadingForm(true);
    setErrorForm('');
    setSuccess(false);
    
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const response = await fetch('http://localhost:8080/api/clients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSuccess(true);
        fetchClients(); // Recarrega a tabela automaticamente
        
        setTimeout(() => {
          setIsModalOpen(false);
          setSuccess(false);
          setFormData({ name: '', email: '', phone: '', plan: 'Avaliação Inicial' });
        }, 2000);
      } else {
        const errorMsg = await response.text();
        setErrorForm(errorMsg || 'Erro ao cadastrar o cliente.');
      }
    } catch (err) {
      setErrorForm('Erro de conexão com o servidor. Verifique se o backend está ligado.');
    } finally {
      setLoadingForm(false);
    }
  };

  // ==========================================
  // FILTRAGEM LOCAL
  // ==========================================
  const filteredClients = clients.filter(client => 
    client.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex font-sans relative">
      {/* Sidebar Lateral */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col shrink-0">
        <div className="p-6">
          <h1 className="text-xl font-bold text-emerald-600 flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white italic shadow-sm"><HeartPulse className="h-6 w-6 text-white" /></div>
            Vita&Salute Tech
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div 
            onClick={() => navigate('/professional')}
            className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors font-medium cursor-pointer"
          >
            <TrendingUp className="w-5 h-5" /> Dashboard
          </div>
          <div 
            onClick={() => navigate('/professional/clients')}
            className="flex items-center gap-3 px-4 py-3 bg-emerald-50 text-emerald-700 rounded-xl font-bold cursor-pointer"
          >
            <Users className="w-5 h-5" /> Meus Clientes
          </div>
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

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={logout} 
            className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 w-full rounded-xl transition-colors font-bold"
          >
            <LogOut className="w-5 h-5" /> Sair
          </button>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="flex-1 overflow-y-auto w-full">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4 shrink-0 ml-auto">
            <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl relative transition-colors">
              <NotificationBell />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center gap-3 border-l pl-4 ml-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 leading-none mb-1">{userName}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{userRole}</p>
              </div>
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700 font-bold border border-emerald-200 shadow-sm shrink-0">
                {userInitial}
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Gestão de Clientes</h2>
              <p className="text-slate-500 mt-1">Acompanhe e gerencie todos os seus alunos e pacientes.</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={fetchClients}
                className="bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 px-4 py-3 rounded-xl font-bold flex items-center justify-center transition-all shadow-sm active:scale-95 shrink-0"
                title="Recarregar lista"
              >
                <RefreshCw className={`w-5 h-5 ${loadingList ? 'animate-spin' : ''}`} />
              </button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95 shrink-0"
              >
                <Plus className="w-5 h-5" /> Novo Cliente
              </button>
            </div>
          </div>

          {/* BANNER COMPACTO E CENTRALIZADO COM CÓDIGO AO VIVO */}
          <div className="mb-8 max-w-3xl mx-auto bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8 text-white shadow-lg shadow-emerald-500/20 flex flex-col gap-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2 flex items-center justify-center gap-2">
                🚀 Convide os seus alunos e pacientes!
              </h3>
              <p className="text-emerald-50 text-sm leading-relaxed px-4">
                Compartilhe este código com os seus alunos e pacientes para que eles se registem sozinhos na plataforma e entrem diretamente para a sua lista de clientes.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 bg-black/10 p-3 rounded-2xl border border-white/20 backdrop-blur-sm">
              <span className="font-mono text-3xl font-black tracking-[0.25em] text-white pl-4">
                {inviteCode}
              </span>
              <button 
                onClick={() => navigator.clipboard.writeText(inviteCode)}
                className="w-full sm:w-auto bg-white text-emerald-700 px-8 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors shadow-sm active:scale-95"
              >
                Copiar Código
              </button>
            </div>
          </div>
          {/* FIM DO BANNER */}

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Pesquisar por nome ou e-mail..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              {loadingList ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                  <Loader2 className="w-8 h-8 animate-spin mb-4 text-emerald-500" />
                  <p>A carregar clientes...</p>
                </div>
              ) : filteredClients.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                  <Users className="w-12 h-12 mb-4 opacity-20" />
                  <p className="text-lg font-medium text-slate-600">Nenhum cliente encontrado.</p>
                  <p className="text-sm mt-1">Clique em "Novo Cliente" para adicionar o seu primeiro aluno.</p>
                </div>
              ) : (
                <table className="w-full text-left border-collapse min-w-[900px]">
                  <thead>
                    <tr className="bg-slate-50/50 text-slate-400 text-[11px] uppercase tracking-widest border-b border-slate-100">
                      <th className="px-6 py-5 font-bold">Cliente</th>
                      <th className="px-6 py-5 font-bold">Contato</th>
                      <th className="px-6 py-5 font-bold">Plano Atual</th>
                      <th className="px-6 py-5 font-bold">Status</th>
                      <th className="px-6 py-5 font-bold">Registro</th>
                      <th className="px-6 py-5 font-bold text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredClients.map((client) => (
                      <tr key={client.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-emerald-700 shrink-0">
                              {client.name ? client.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'CL'}
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-slate-800 truncate">{client.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1">
                            <span className="flex items-center gap-2 text-xs text-slate-500 truncate">
                              <Mail className="w-3.5 h-3.5" /> {client.email}
                            </span>
                            <span className="flex items-center gap-2 text-xs text-slate-500 truncate">
                              <Phone className="w-3.5 h-3.5" /> {client.phone || 'Não informado'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <p className="text-sm font-semibold text-slate-700">{client.plan || 'Não definido'}</p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-600">
                            {client.status || 'Ativo'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => navigate(`/professional/clients/${client.id}`)}
                            className="inline-flex items-center justify-center text-slate-400 hover:text-emerald-600 p-2 hover:bg-emerald-50 rounded-lg transition-all"
                            title="Ver Perfil"
                          >
                            <MoreVertical className='w-5 h-5' />
                          </button>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="inline-flex items-center justify-center text-slate-400 hover:text-emerald-600 p-2 hover:bg-emerald-50 rounded-lg transition-all">
                            <MoreVertical className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            
            {!loadingList && filteredClients.length > 0 && (
              <div className="p-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500 bg-white">
                <span>Total de {filteredClients.length} cliente(s)</span>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* OVERLAY E MODAL DE NOVO CLIENTE */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Adicionar Cliente</h3>
                <p className="text-sm text-slate-500 mt-1">Insira os dados do novo aluno/paciente.</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              {success ? (
                <div className="flex flex-col items-center justify-center py-10 text-center animate-fade-in">
                  <CheckCircle className="w-16 h-16 text-emerald-500 mb-4" />
                  <h4 className="text-xl font-bold text-slate-800">Cliente Salvo!</h4>
                  <p className="text-slate-500 mt-2">O cliente foi registado com sucesso no sistema.</p>
                </div>
              ) : (
                <form id="new-client-form" onSubmit={handleSubmit} className="space-y-5">
                  
                  {errorForm && (
                    <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100 text-center">
                      {errorForm}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Nome Completo</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"
                      placeholder="Ex: João Silva"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">E-mail</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"
                      placeholder="joao.silva@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Telemóvel / WhatsApp</label>
                    <input
                      type="text"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"
                      placeholder="+351 900 000 000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Plano Inicial</label>
                    <select
                      name="plan"
                      value={formData.plan}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm text-slate-700"
                    >
                      <option value="Avaliação Inicial">Avaliação Inicial</option>
                      <option value="Plano Básico">Plano Básico</option>
                      <option value="Plano Avançado">Plano Avançado</option>
                      <option value="Personal Training">Personal Training</option>
                    </select>
                  </div>
                </form>
              )}
            </div>

            {!success && (
              <div className="px-6 py-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 sticky bottom-0">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  form="new-client-form"
                  disabled={loadingForm}
                  className="px-6 py-2.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors flex items-center justify-center min-w-[140px] disabled:opacity-70"
                >
                  {loadingForm ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Salvando...</> : 'Salvar Cliente'}
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}