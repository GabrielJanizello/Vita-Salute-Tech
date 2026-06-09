package com.meusaas.platform.repository;

import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.Workout;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface WorkoutRepository extends JpaRepository<Workout, UUID> {
    
    // Alinhado para garantir a ordenação correta sem quebrar os seus controladores
    List<Workout> findByClientIdAndTenantOrderByCreatedAtDesc(UUID clientId, Tenant tenant);

    long countByTenant(Tenant tenant);

    List<Workout> findByTenantOrderByCreatedAtDesc(Tenant tenant);
}