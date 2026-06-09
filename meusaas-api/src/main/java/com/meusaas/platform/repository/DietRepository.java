package com.meusaas.platform.repository;

import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.Diet;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface DietRepository extends JpaRepository<Diet, UUID> {
    List<Diet> findByClientIdAndTenant(UUID clientId, Tenant tenant);

    long countByTenant(Tenant tenant);
    
    List<Diet> findByTenantOrderByCreatedAtDesc(Tenant tenant);
}