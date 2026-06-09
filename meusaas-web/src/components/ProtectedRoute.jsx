import React from 'react';
import { Navigate } from 'react-router-dom';

// NOTA PARA O SEU VS CODE: 
// Descomente a linha abaixo e apague o "mock" a seguir quando copiar para o seu projeto local.
import useAuth from '../hooks/useAuth';

/**
 * COMPONENTE DE ROTA PROTEGIDA
 * Este componente "abraça" as páginas que exigem login.
 * Se o utilizador não estiver autenticado, é recambiado para o login.
 */
export default function ProtectedRoute({ children, allowedRoles }) {
  const { currentUser } = useAuth();

  // 1. Se não houver utilizador logado, redireciona para a página inicial/login
  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  // 2. (Opcional) Controlo de Acesso por Perfil (RBAC)
  // Se a rota exigir um perfil específico e o utilizador não o tiver, bloqueia.
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    // Redireciona para um painel não autorizado ou painel genérico
    return <Navigate to="/dashboard" replace />;
  }

  // 3. Se tudo estiver certo, renderiza a página solicitada (children)
  return children;
}