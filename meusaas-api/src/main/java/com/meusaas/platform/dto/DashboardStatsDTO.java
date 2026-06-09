package com.meusaas.platform.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class DashboardStatsDTO {
    private int totalClients;
    private int activeAppointments;
    private double monthlyRevenue;
}