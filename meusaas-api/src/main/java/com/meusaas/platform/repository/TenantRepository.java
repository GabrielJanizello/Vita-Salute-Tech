package com.meusaas.platform.repository;

import com.meusaas.platform.model.Tenant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional; // <-- Não esquecer este import!

/**
 * Interface responsável por salvar e buscar as Clínicas/Negócios no banco de dados.
 */
@Repository
public interface TenantRepository extends JpaRepository<Tenant, Long> {
    
    // Busca uma clínica pelo código de convite do aluno
    Optional<Tenant> findByInviteCode(String inviteCode);
    
}