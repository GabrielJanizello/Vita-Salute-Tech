import React, { useState } from 'react';
import { ArrowLeft, Building, User, Mail, Key, Loader2, CheckCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function RegisterView() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    clinicName: '',
    ownerName: '',
    email: '',
    password: ''
  });
  
  const [status, setStatus] = useState({ type: '', message: '' }); // 'error' ou 'success'
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Conta criada com sucesso! Redirecionando para o login...' });
        setTimeout(() => navigate('/login'), 3000); // Vai para o login após 3 segundos
      } else {
        const errorText = await response.text();
        setStatus({ type: 'error', message: errorText || 'Erro ao criar conta.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Erro de conexão com o servidor.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-8 animate-fade-in mt-10">
      <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-slate-800 mb-6 flex items-center text-sm font-medium transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1" /> Voltar
      </button>
      
      <div className="text-center mb-8">
        <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Building className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Crie o seu SaaS</h2>
        <p className="text-slate-500 text-sm mt-2">Cadastre a sua clínica ou consultório.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {status.message && (
          <div className={`p-3 rounded-xl text-sm text-center border flex flex-col items-center ${
            status.type === 'success' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-600 border-red-100'
          }`}>
            {status.type === 'success' && <CheckCircle className="w-6 h-6 mb-1 text-emerald-600" />}
            {status.message}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Negócio / Clínica</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Building className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text" name="clinicName" required value={formData.clinicName} onChange={handleChange}
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm outline-none"
              placeholder="Ex: CT Vida Saudável"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Seu Nome (Gestor)</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text" name="ownerName" required value={formData.ownerName} onChange={handleChange}
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm outline-none"
              placeholder="Ex: Gabriel"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">E-mail Profissional</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="email" name="email" required value={formData.email} onChange={handleChange}
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm outline-none"
              placeholder="contato@clinica.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Palavra-passe</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Key className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="password" name="password" required value={formData.password} onChange={handleChange}
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm outline-none"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button 
          type="submit" disabled={loading || status.type === 'success'}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors disabled:opacity-70 mt-6"
        >
          {loading ? <><Loader2 className="animate-spin w-5 h-5 mr-2" /> Criando conta...</> : 'Criar Conta do Negócio'}
        </button>

        <p className="text-center text-sm text-slate-500 mt-6">
          Já tem uma conta? <Link to="/login" className="font-bold text-emerald-600 hover:text-emerald-500">Faça login</Link>
        </p>
      </form>
    </div>
  );
}