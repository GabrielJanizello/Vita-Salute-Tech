package com.meusaas.platform.dto;

import java.util.UUID;

public class WorkoutRequestDTO {
    private String title;
    private String description;
    private String exercises;
    private UUID clientId; // Para sabermos a qual cliente este treino pertence

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getExercises() { return exercises; }
    public void setExercises(String exercises) { this.exercises = exercises; }

    public UUID getClientId() { return clientId; }
    public void setClientId(UUID clientId) { this.clientId = clientId; }
}