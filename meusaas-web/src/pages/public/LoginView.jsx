import React, { useState } from 'react';
import { ArrowLeft, Lock, Mail, Key, Loader2 } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function LoginView() {
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        
        // 1. Salva o utilizador e o token no contexto (localStorage/State)
        await login(data.user, data.token);
        
        // 2. Redireciona de acordo com o cargo (Role)
        if (data.user.role === 'OWNER' || data.user.role === 'PROFESSIONAL') {
          navigate('/professional');
        } else if (data.user.role === 'CLIENT') {
          navigate('/student');
        } else {
          navigate('/');
        }
        
      } else {
        setError('E-mail ou palavra-passe inválidos.');
      }
    } catch (err) {
      setError('Erro ao conectar ao servidor. Verifique se a API está online.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-8 animate-fade-in mt-10">
      <button 
        onClick={() => navigate(-1)} 
        className="text-slate-400 hover:text-slate-800 mb-6 flex items-center text-sm font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Voltar
      </button>
      
      <div className="text-center mb-8">
        <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Acesso à Plataforma</h2>
        <p className="text-slate-500 text-sm mt-2">Introduza os seus dados para entrar no VitaSync.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm text-center border border-red-100">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm outline-none"
              placeholder="exemplo@email.com"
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
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm outline-none"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors disabled:opacity-70 mt-6"
        >
          {loading ? (
            <><Loader2 className="animate-spin w-5 h-5 mr-2" /> A entrar...</>
          ) : (
            'Entrar na Plataforma'
          )}
        </button>

        <p className="text-center text-sm text-slate-500 mt-6">
          Ainda não tem conta? <Link to="/register" className="font-bold text-emerald-600 hover:text-emerald-500">Cadastre o seu negócio</Link>
        </p>
      </form>
    </div>
  );
}