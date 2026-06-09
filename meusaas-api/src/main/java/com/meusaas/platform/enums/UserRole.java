package com.meusaas.platform.enums;

/**
 * Define os níveis de acesso dentro da plataforma.
 */
public enum UserRole {
    OWNER("owner"),               // Dono da Clínica/CT (Acesso total ao seu Tenant)
    PROFESSIONAL("professional"), // Profissional (Vê a sua agenda e os seus clientes)
    CLIENT("client");             // Aluno/Paciente (Vê apenas as suas próprias marcações e ficheiros)

    private final String role;

    UserRole(String role) {
        this.role = role;
    }

    public String getRole() {
        return role;
    }
}