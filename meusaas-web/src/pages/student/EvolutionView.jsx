import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LabelList 
} from 'recharts';
import { Plus, History, TrendingDown, AlertCircle, Loader2, X, Trash2 } from 'lucide-react';

export default function EvolutionView() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    weight: '',
    bodyFatPercentage: '',
    waist: ''
  });

  const fetchEvolution = async () => {
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const authHeader = token.startsWith('Bearer ') ? token : `Bearer ${token}`;

      const response = await fetch(`http://localhost:8080/api/evolution`, {
        headers: { 'Authorization': authHeader }
      });
      if (response.ok) {
        const data = await response.json();
        setHistory(data.reverse()); 
      }
    } catch (error) {
      console.error("Erro ao carregar evolução:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchEvolution(); 
  }, []);

  const handleAddEntry = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const authHeader = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
      
      const payload = {
        weight: parseFloat(formData.weight),
        bodyFatPercentage: formData.bodyFatPercentage ? parseFloat(formData.bodyFatPercentage) : null,
        waist: formData.waist ? parseFloat(formData.waist) : null
      };

      const response = await fetch(`http://localhost:8080/api/evolution`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': authHeader 
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setIsModalOpen(false);
        setFormData({ weight: '', bodyFatPercentage: '', waist: '' });
        fetchEvolution(); 
      } else {
        const erroJava = await response.text();
        alert("Erro no servidor: " + erroJava);
      }
    } catch (error) {
      console.error("Erro de conexão ao salvar registo:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Tem a certeza que quer apagar este registo?")) return;

    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const authHeader = token.startsWith('Bearer ') ? token : `Bearer ${token}`;

      const response = await fetch(`http://localhost:8080/api/evolution/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': authHeader }
      });

      if (response.ok) {
        fetchEvolution();
      } else {
        alert("Erro ao apagar o registo.");
      }
    } catch (error) {
      console.error("Erro:", error);
    }
  };

  // Cálculos de peso
  const lastWeight = history.length > 0 ? history[history.length - 1].weight : 0;
  const previousWeight = history.length > 1 ? history[history.length - 2].weight : lastWeight;
  const weightDiff = (lastWeight - previousWeight).toFixed(1);

  // Componente de Tooltip Personalizado para ficar com as cores do SaaS
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 text-white p-3 rounded-xl shadow-xl border-none">
          <p className="text-xs text-slate-300 font-bold mb-1">
            {new Date(label).toLocaleDateString('pt-PT')}
          </p>
          <p className="text-emerald-400 font-black text-lg">
            {payload[0].value} kg
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="bg-white border-b p-6 sticky top-0 z-10 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">O Meu Progresso</h1>
          <p className="text-slate-500 text-sm">Acompanhe a sua evolução física</p>
        </div>
      </header>

      <main className="p-6 max-w-4xl mx-auto space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Peso Atual</p>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-black text-slate-800">{lastWeight || '--'}</span>
              <span className="text-slate-400 font-bold mb-1">kg</span>
            </div>
            {weightDiff !== "0.0" && lastWeight > 0 && (
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mt-2 inline-block ${weightDiff < 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                {weightDiff > 0 ? '+' : ''}{weightDiff}kg desde o último
              </span>
            )}
          </div>
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-center items-center">
             <button 
              onClick={() => setIsModalOpen(true)}
              className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200 active:scale-95 transition-transform"
             >
               <Plus className="w-6 h-6" />
             </button>
             <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase">Novo Registo</p>
          </div>
        </div>

        {/* GRÁFICO PRINCIPAL */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-8 flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-emerald-500" /> Curva de Peso
          </h3>
          <div className="h-72 w-full"> {/* Aumentámos ligeiramente a altura para caberem os números */}
            {loading ? (
              <div className="h-full flex items-center justify-center"><Loader2 className="animate-spin text-slate-300" /></div>
            ) : history.length < 2 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center px-10">
                <AlertCircle className="w-8 h-8 mb-2 opacity-20" />
                <p className="text-xs">Precisa de pelo menos 2 registos para gerar o gráfico.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={history} margin={{ top: 25, right: 20, bottom: 0, left: 20 }}>
                  <defs>
                    <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  
                  {/* Grelha de fundo mais suave */}
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                  
                  {/* EIXO X ATIVADO: Mostra as datas em formato curto (ex: 22 abr) */}
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={(tick) => new Date(tick).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short' })}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 'bold' }}
                    dy={10}
                  />
                  
                  <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                  
                  <Tooltip cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '5 5' }} content={<CustomTooltip />} />
                  
                  <Area 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#10b981" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorWeight)"
                    activeDot={{ r: 8, fill: '#10b981', stroke: '#fff', strokeWidth: 3 }}
                  >
                    {/* OS NÚMEROS MÁGICOS: Isto desenha o peso em cima de cada ponto! */}
                    <LabelList 
                      dataKey="weight" 
                      position="top" 
                      offset={12} 
                      fill="#475569" 
                      fontSize={13} 
                      fontWeight="bold"
                      formatter={(val) => `${val} kg`}
                    />
                  </Area>
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-slate-800 px-2 flex items-center gap-2 text-sm mt-4">
            <History className="w-4 h-4 text-slate-400" /> Histórico Recente
          </h3>
          {history.length === 0 ? (
            <p className="text-sm text-slate-400 px-2">Ainda não existem registos.</p>
          ) : (
            history.slice().reverse().map((entry, idx) => (
              <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between group">
                <div>
                  <p className="text-xs text-slate-400 font-bold">{new Date(entry.date).toLocaleDateString('pt-PT')}</p>
                  <p className="font-bold text-slate-700">{entry.weight} kg</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold text-slate-400">
                    {entry.bodyFatPercentage ? `${entry.bodyFatPercentage}% Gordura` : ''}
                  </span>
                  <button 
                    onClick={() => handleDelete(entry.id)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                    title="Apagar Registo"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-t-[40px] sm:rounded-[40px] p-8 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Novo Registo</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 bg-slate-100 rounded-full"><X className="w-5 h-5 text-slate-500" /></button>
            </div>
            <form onSubmit={handleAddEntry} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Peso Corporal (kg)</label>
                <input 
                  type="number" step="0.1" required
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                  className="w-full bg-slate-50 border-none rounded-2xl p-4 text-lg font-bold focus:ring-2 focus:ring-emerald-500 transition-all"
                  placeholder="0.0"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">% Gordura</label>
                  <input 
                    type="number" step="0.1"
                    value={formData.bodyFatPercentage}
                    onChange={(e) => setFormData({...formData, bodyFatPercentage: e.target.value})}
                    className="w-full bg-slate-50 border-none rounded-2xl p-4 font-bold focus:ring-2 focus:ring-emerald-500 transition-all"
                    placeholder="Opcional"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Cintura (cm)</label>
                  <input 
                    type="number" step="0.1"
                    value={formData.waist}
                    onChange={(e) => setFormData({...formData, waist: e.target.value})}
                    className="w-full bg-slate-50 border-none rounded-2xl p-4 font-bold focus:ring-2 focus:ring-emerald-500 transition-all"
                    placeholder="Opcional"
                  />
                </div>
              </div>
              <button type="submit" className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-emerald-200 mt-4 active:scale-95 transition-transform">
                Guardar Registo
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}