package com.meusaas.platform.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public class AppointmentRequestDTO {
    private String title;
    private LocalDateTime appointmentDate;
    private String notes;
    private UUID clientId;

    // Getters e Setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public LocalDateTime getAppointmentDate() { return appointmentDate; }
    public void setAppointmentDate(LocalDateTime appointmentDate) { this.appointmentDate = appointmentDate; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public UUID getClientId() { return clientId; }
    public void setClientId(UUID clientId) { this.clientId = clientId; }
}