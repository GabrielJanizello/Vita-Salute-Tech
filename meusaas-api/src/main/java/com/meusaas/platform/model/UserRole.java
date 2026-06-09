package com.meusaas.platform.model;

/**
 * Define os níveis de acesso (Roles) para o sistema.
 * Essencial para o controle de permissões (RBAC).
 */
public enum UserRole {
    CLIENT,       // Usuário final (Aluno/Paciente)
    PROFESSIONAL, // Prestador de serviço (Personal/Nutri)
    ADMIN         // Administrador da plataforma
}