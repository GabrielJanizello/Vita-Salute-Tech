package com.meusaas.platform.repository;

import com.meusaas.platform.enums.UserRole;
import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Interface de acesso ao banco de dados (Data Access Object).
 */
@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    
    // Busca usuário pelo email (usado no login)
    Optional<User> findByEmail(String email);
    
    // Verifica existência (usado no cadastro)
    boolean existsByEmail(String email);

    // NOVA LINHA: Busca todos os usuários de uma clínica com um cargo específico
    List<User> findByTenantAndRole(Tenant tenant, UserRole role);

    // NOVA LINHA: Conta o número total de clientes da clínica
    long countByTenantAndRole(Tenant tenant, UserRole role);

    // NOVA LINHA: Busca um cliente específico pelo ID, garantindo que é da mesma clínica
    Optional<User> findByIdAndTenant(UUID id, Tenant tenant);
}