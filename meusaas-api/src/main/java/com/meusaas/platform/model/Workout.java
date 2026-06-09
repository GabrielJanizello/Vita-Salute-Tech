package com.meusaas.platform.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "tb_workouts")
public class Workout {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String title; // Ex: "Treino A - Hipertrofia"
    
    private String description; // Ex: "Focar na fase excêntrica"

    // Vamos guardar os exercícios (nome, séries, repetições) num formato de texto (JSON) 
    // para dar total liberdade ao React de desenhar a ficha como quiser.
    @Column(columnDefinition = "TEXT")
    private String exercises;

    // Relacionamento: Este treino pertence a UM cliente (User)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "client_id", nullable = false)
    private User client;

    // Relacionamento (Multi-Tenant): Este treino pertence a UMA clínica
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    private LocalDateTime createdAt = LocalDateTime.now();

    // ==========================================
    // GETTERS E SETTERS
    // ==========================================
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getExercises() { return exercises; }
    public void setExercises(String exercises) { this.exercises = exercises; }

    public User getClient() { return client; }
    public void setClient(User client) { this.client = client; }

    public Tenant getTenant() { return tenant; }
    public void setTenant(Tenant tenant) { this.tenant = tenant; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
