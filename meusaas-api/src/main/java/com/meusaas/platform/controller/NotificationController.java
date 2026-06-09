package com.meusaas.platform.controller;

import com.meusaas.platform.model.Notification;
import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/notifications")
public class NotificationController {

    @Autowired
    private NotificationRepository notificationRepository;

    // 1. Busca todas as notificações e a contagem de não lidas
    @GetMapping
    public ResponseEntity<Map<String, Object>> getMyNotifications() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInUser = (User) authentication.getPrincipal();

        List<Notification> notifications = notificationRepository.findByUserIdOrderByCreatedAtDesc(loggedInUser.getId());
        long unreadCount = notificationRepository.countByUserIdAndIsReadFalse(loggedInUser.getId());

        // Mapeia para evitar enviar dados sensíveis do User no JSON de resposta
        List<Map<String, Object>> safeNotifications = notifications.stream().map(notif -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", notif.getId());
            map.put("title", notif.getTitle());
            map.put("message", notif.getMessage());
            map.put("isRead", notif.isRead());
            map.put("createdAt", notif.getCreatedAt());
            return map;
        }).collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("unreadCount", unreadCount);
        response.put("items", safeNotifications);

        return ResponseEntity.ok(response);
    }

    // 2. Marca uma notificação específica como lida
    @PutMapping("/{id}/read")
    public ResponseEntity<?> markAsRead(@PathVariable Long id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInUser = (User) authentication.getPrincipal();

        Notification notification = notificationRepository.findById(id).orElse(null);
        
        // Proteção: Só marca como lida se a notificação existir e pertencer ao utilizador atual
        if (notification != null && notification.getUser().getId().equals(loggedInUser.getId())) {
            notification.setRead(true);
            notificationRepository.save(notification);
            return ResponseEntity.ok().build();
        }
        
        return ResponseEntity.notFound().build();
    }

    // 3. Marca TODAS as notificações como lidas
    @PutMapping("/read-all")
    public ResponseEntity<?> markAllAsRead() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInUser = (User) authentication.getPrincipal();

        List<Notification> unreadNotifications = notificationRepository.findByUserIdOrderByCreatedAtDesc(loggedInUser.getId())
                .stream()
                .filter(n -> !n.isRead())
                .collect(Collectors.toList());

        unreadNotifications.forEach(n -> n.setRead(true));
        notificationRepository.saveAll(unreadNotifications);

        return ResponseEntity.ok().build();
    }
}