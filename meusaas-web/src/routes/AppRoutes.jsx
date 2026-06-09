import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Importação do componente de segurança
import ProtectedRoute from '../components/ProtectedRoute';

// Importação das Páginas Públicas
//import HomeView from '../pages/public/HomeView';
import LoginView from '../pages/public/LoginView';
import RegisterView from '../pages/public/RegisterView';

// Importação das Páginas do Cliente
import ClientDashboard from '../pages/client/ClientDashboard';
import BookingFlow from '../pages/client/BookingFlow';

// Importação das Páginas do Profissional
import ProfessionalDashboard from '../pages/professional/ProfessionalDashboard';
import ClientListView from '../pages/professional/ClientListView';

import ClientProfileView from '../pages/professional/ClientProfileView';

import AgendaView from '../pages/professional/AgendaView';

import StudentDashboard from '../pages/student/StudentDashboard';

import PlanosDietasView from '../pages/professional/PlanosDietasView';

import LandingView from '../pages/public/LandingView';

import EvolutionView from '../pages/student/EvolutionView';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Rotas Públicas */}
      <Route path="/" element={<LandingView />} />
      <Route path="/login" element={<LoginView />} />
      <Route path="/register" element={<RegisterView />} />
      
      {/* Rotas de Clientes (Protegidas) */}
      <Route path="/client" element={
        <ProtectedRoute allowedRoles={['CLIENT']}>
          <ClientDashboard />
        </ProtectedRoute>
      } />
      
      <Route path="/client/book" element={
        <ProtectedRoute allowedRoles={['CLIENT']}>
          <BookingFlow />
        </ProtectedRoute>
      } />

      <Route path="/student/evolution" element={
        <ProtectedRoute allowedRoles={['CLIENT']}>
          <EvolutionView />
        </ProtectedRoute>
      } />
      
      {/* Rotas de Profissionais/Owners (Protegidas) */}
      <Route path="/professional" element={
        <ProtectedRoute allowedRoles={['PROFESSIONAL', 'OWNER']}>
          <ProfessionalDashboard />
        </ProtectedRoute>
      } />

      <Route path="/professional/clients" element={
        <ProtectedRoute allowedRoles={['PROFESSIONAL', 'OWNER']}>
          <ClientListView />
        </ProtectedRoute>
      } />

      <Route path="/professional/clients/:id" element={
        <ProtectedRoute allowedRoles={['PROFESSIONAL', 'OWNER']}>
          <ClientProfileView />
        </ProtectedRoute>
      } />

      {/* Rota da Agenda */}
      <Route path="/professional/agenda" element={
        <ProtectedRoute allowedRoles={['PROFESSIONAL', 'OWNER']}>
          <AgendaView />
        </ProtectedRoute>
      } />

      <Route path="/professional/planos" element={
        <ProtectedRoute allowedRoles={['PROFESSIONAL', 'OWNER']}>
          <PlanosDietasView />
        </ProtectedRoute>
      } />

      {/* Rota do Aluno */}
      <Route path="/student" element={
        <ProtectedRoute allowedRoles={['CLIENT']}>
          <StudentDashboard />
        </ProtectedRoute>
      } />
      
      {/* Fallback (Página não encontrada volta para o início) */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}