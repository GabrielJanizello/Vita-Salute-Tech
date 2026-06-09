import React from 'react';
import { HeartPulse, Lock, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { getRoleRedirectPath } from '../../utils/roleRedirect';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const goHomeOrDash = () => {
    navigate(currentUser ? getRoleRedirectPath(currentUser.role) : '/');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center cursor-pointer group" onClick={goHomeOrDash}>
            <div className="bg-emerald-100 p-2 rounded-xl group-hover:bg-emerald-200 transition-colors">
              <HeartPulse className="h-6 w-6 text-emerald-600" />
            </div>
            <span className="ml-3 font-bold text-xl tracking-tight text-slate-800">
              Vita&Salute<span className="text-emerald-600">Tech</span>
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            {!currentUser ? (
              <button 
                onClick={() => navigate('/login')} 
                className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium py-2 px-5 rounded-full transition-colors flex items-center"
              >
                <Lock className="w-4 h-4 mr-2" />
                Entrar
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-slate-600 hidden md:block">
                  Olá, <span className="text-emerald-600">{currentUser.name}</span>
                </span>
                <button onClick={logout} className="text-slate-400 hover:text-red-500 transition-colors p-2" title="Sair">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
