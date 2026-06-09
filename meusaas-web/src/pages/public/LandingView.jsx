import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Dumbbell, Apple, ArrowRight, X, Loader2, HeartPulse } from 'lucide-react';

export default function LandingView() {
  const navigate = useNavigate();
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    inviteCode: ''
  });

  // Função blindada contra espaços e letras minúsculas
  const handleChange = (e) => {
    let value = e.target.value;
    if (e.target.name === 'inviteCode') {
      value = value.replace(/\s/g, '').toUpperCase();
    }
    setForm({ ...form, [e.target.name]: value });
  };

  // Função RESTAURADA que envia os dados para o Java
  const handleStudentRegister = async (e) => {
    e.preventDefault(); // Impede a página de recarregar
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:8080/api/auth/student/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await response.text();

      if (response.ok) {
        setSuccess('Conta criada com sucesso! Já pode fazer login.');
        setForm({ name: '', email: '', password: '', inviteCode: '' });
        // Fecha o modal e manda o utilizador para a tela de login após 2 segundos
        setTimeout(() => {
          setIsStudentModalOpen(false);
          navigate('/login');
        }, 2000);
      } else {
        setError(data || 'Erro ao criar conta. Verifique o seu código de convite.');
      }
    } catch (err) {
      setError('Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      {/* Navegação Topo */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2 text-emerald-600 font-bold text-xl">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white italic shadow-sm"><HeartPulse className="h-6 w-6 text-white-600" /></div>
          Vita&SaluteTech
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsStudentModalOpen(true)}
            className="text-sm font-bold text-slate-600 hover:text-emerald-600 transition-colors hidden sm:block"
          >
            Sou Aluno
          </button>
          <button 
            onClick={() => navigate('/login')}
            className="px-5 py-2.5 bg-emerald-50 text-emerald-700 font-bold rounded-xl hover:bg-emerald-100 transition-colors text-sm"
          >
            Acesso Profissional
          </button>
        </div>
      </header>

      {/* Hero Section (Área Principal) */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-bold mb-8">
          <Activity className="w-4 h-4" /> A plataforma que conecta gestão inteligente à evolução dos seus alunos.
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight max-w-4xl mb-6">
          Seu negócio e seus alunos <span className="text-emerald-600">em um só lugar.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mb-10">
          Prescreva treinos, planeje dietas e gerencie sua agenda de forma inteligente.
          O <b>Vita&Salute Tech</b> conecta profissionais e alunos em uma experiência unificada, simplificando o acompanhamento, potencializando resultados e tornando a gestão do seu negócio mais eficiente. <br /> <br />
          Mais organização para o profissional, mais evolução para o aluno. Tudo pensado para tornar a jornada mais simples, motivadora e eficiente do início ao resultado.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button 
            onClick={() => navigate('/register')}
            className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/30 flex items-center gap-2 w-full sm:w-auto"
          >
            Começar Grátis <ArrowRight className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setIsStudentModalOpen(true)}
            className="px-8 py-4 bg-white text-slate-700 border border-slate-200 font-bold rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Dumbbell className="w-5 h-5" /> Tenho um Código de Convite
          </button>
        </div>

        {/* Features Rápidas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-24 max-w-5xl w-full text-left">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4"><Dumbbell className="w-6 h-6" /></div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Treinos Interativos</h3>
            <p className="text-slate-500 text-sm">Os seus alunos acompanham cada treino diretamente pelo aplicativo, com acesso rápido, intuitivo e organizado para manter a consistência, a motivação e a evolução diária.</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-4"><Apple className="w-6 h-6" /></div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Dietas na Palma da Mão</h3>
            <p className="text-slate-500 text-sm">Os alunos acompanham o plano alimentar em tempo real, com orientações claras, práticas e sempre atualizadas para facilitar a rotina e manter a consistência nos resultados.</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4"><Activity className="w-6 h-6" /></div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Evolução Constante</h3>
            <p className="text-slate-500 text-sm">Acompanhe métricas, progresso e resultados em uma central inteligente, criada para facilitar o acompanhamento e impulsionar a evolução contínua dos seus alunos.</p>
          </div>
        </div>
      </main>

      {/* MODAL DE REGISTO DO ALUNO */}
      {isStudentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white">
              <h3 className="text-xl font-bold text-slate-800">Acesso de Aluno</h3>
              <button onClick={() => setIsStudentModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 rounded-full transition-colors"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="p-6">
              <p className="text-slate-500 text-sm mb-6">
                Preencha os seus dados e insira o <strong>Código de Convite</strong> fornecido pelo seu profissional de saúde ou ginásio.
              </p>

              {error && <div className="p-3 mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl">{error}</div>}
              {success && <div className="p-3 mb-4 text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-xl">{success}</div>}

              <form onSubmit={handleStudentRegister} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Nome Completo</label>
                  <input type="text" name="name" required value={form.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"/>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">E-mail</label>
                  <input type="email" name="email" required value={form.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"/>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Senha</label>
                  <input type="password" name="password" required value={form.password} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"/>
                </div>
                <div className="pt-2">
                  <label className="block text-sm font-bold text-emerald-700 mb-1.5">Código de Convite (6 dígitos)</label>
                  <input type="text" name="inviteCode" required value={form.inviteCode} onChange={handleChange} placeholder="Ex: A7F9B2" maxLength={6} className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm font-mono uppercase font-bold tracking-widest"/>
                </div>

                <button type="submit" disabled={loading} className="w-full mt-4 px-6 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors flex items-center justify-center disabled:opacity-70">
                  {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Criando conta...</> : 'Criar a Minha Conta'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}