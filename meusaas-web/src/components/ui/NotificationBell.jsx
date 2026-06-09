import React, { useState, useEffect, useRef } from 'react';
import { Bell, Check, CheckCircle2, Inbox } from 'lucide-react';

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Fecha o menu se clicar fora dele
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      const response = await fetch('http://localhost:8080/api/notifications', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setNotifications(data.items);
        setUnreadCount(data.unreadCount);
      }
    } catch (error) {
      console.error("Erro ao buscar notificações:", error);
    }
  };

  // Busca os dados assim que o sino aparece no ecrã
  useEffect(() => {
    fetchNotifications();
    
    // Opcional: Atualiza a cada 1 minuto para ver se chegaram novos avisos
    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, []);

  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      await fetch(`http://localhost:8080/api/notifications/${id}/read`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      // Atualiza a lista local para ser instantâneo na interface
      setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error("Erro ao marcar como lida:", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      const token = localStorage.getItem('@MeuSaaS:token');
      await fetch('http://localhost:8080/api/notifications/read-all', {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error("Erro ao marcar todas como lidas:", error);
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* O ÍCONE DO SINO */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl relative transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
        )}
      </button>

      {/* O MENU DROP-DOWN */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 animate-fade-in origin-top-right">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800">Notificações</h3>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" /> Ler todas
              </button>
            )}
          </div>

          <div className="max-h-[60vh] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 flex flex-col items-center justify-center text-slate-400 text-center">
                <Inbox className="w-10 h-10 mb-3 opacity-20" />
                <p className="text-sm">Sem notificações no momento.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-50">
                {notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className={`p-4 transition-colors flex gap-3 ${notification.isRead ? 'bg-white opacity-70' : 'bg-emerald-50/30'}`}
                  >
                    {!notification.isRead && <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></div>}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${notification.isRead ? 'text-slate-700 font-medium' : 'text-slate-800 font-bold'}`}>
                        {notification.title}
                      </p>
                      <p className="text-sm text-slate-500 mt-0.5 leading-snug">{notification.message}</p>
                      <span className="text-xs text-slate-400 mt-2 block">
                        {new Date(notification.createdAt).toLocaleDateString('pt-PT')} às {new Date(notification.createdAt).toLocaleTimeString('pt-PT', {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                    {!notification.isRead && (
                      <button 
                        onClick={() => markAsRead(notification.id)}
                        className="text-slate-300 hover:text-emerald-600 transition-colors shrink-0 h-fit p-1"
                        title="Marcar como lida"
                      >
                        <Check className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}