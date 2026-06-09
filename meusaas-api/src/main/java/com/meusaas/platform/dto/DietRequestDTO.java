package com.meusaas.platform.dto;
import java.util.UUID;

public class DietRequestDTO {
    private String title;
    private String description;
    private String meals;
    private UUID clientId;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getMeals() { return meals; }
    public void setMeals(String meals) { this.meals = meals; }
    public UUID getClientId() { return clientId; }
    public void setClientId(UUID clientId) { this.clientId = clientId; }
}