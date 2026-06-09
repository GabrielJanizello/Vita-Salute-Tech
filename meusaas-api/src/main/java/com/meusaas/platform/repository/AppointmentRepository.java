package com.meusaas.platform.repository;

import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, UUID> {
    
    // Busca todos os agendamentos da clínica ordenados pela data
    List<Appointment> findByTenantOrderByAppointmentDateAsc(Tenant tenant);

    // Conta os agendamentos de um dia específico (Para a Dashboard!)
    long countByTenantAndAppointmentDateBetween(Tenant tenant, LocalDateTime startOfDay, LocalDateTime endOfDay);
}