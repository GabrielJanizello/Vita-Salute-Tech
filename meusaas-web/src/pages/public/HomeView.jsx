import React from 'react';
import { Activity, Apple, Bell, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FeatureCard from '../../components/ui/FeatureCard';

export default function HomeView() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-24 animate-fade-in">
      <div className="text-center max-w-3xl">
        <span className="bg-emerald-100 text-emerald-700 font-semibold px-4 py-1.5 rounded-full text-sm mb-6 inline-block">Plataforma Integrada de Saúde</span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 mt-4">
          Conectando <span className="text-emerald-500">profissionais</span> e alunos rumo à performance.
        </h1>
        <p className="text-lg md:text-xl text-slate-600 mb-10">
          Agendamentos inteligentes, gestão de treinos, dietas e exames fisioterapêuticos. Tudo centralizado e com lembretes via WhatsApp.
        </p>
        <button 
          onClick={() => navigate('/login')}
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center mx-auto"
        >
          Acessar a Plataforma
          <ChevronRight className="ml-2 h-5 w-5" />
        </button>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        <FeatureCard icon={Activity} title="Treino & Fisio" desc="Acompanhe treinos e protocolos de reabilitação prescritos pelos profissionais." />
        <FeatureCard icon={Apple} title="Nutrição Descomplicada" desc="Dietas integradas, alertas de refeição e acompanhamento de evolução física." />
        <FeatureCard icon={Bell} title="Lembretes Automáticos" desc="Avisos de consultas e treinos disparados via E-mail e WhatsApp." />
      </div>
    </div>
  );
}
