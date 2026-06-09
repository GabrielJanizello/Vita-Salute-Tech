package com.meusaas.platform.repository;

import com.meusaas.platform.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID; // IMPORTANTE: Adicionado o import do UUID

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    
    // Busca todas as notificações do utilizador ordenadas da mais recente para a mais antiga (Usando UUID)
    List<Notification> findByUserIdOrderByCreatedAtDesc(UUID userId);
    
    // Conta quantas notificações o utilizador ainda não leu (Usando UUID)
    long countByUserIdAndIsReadFalse(UUID userId);
}