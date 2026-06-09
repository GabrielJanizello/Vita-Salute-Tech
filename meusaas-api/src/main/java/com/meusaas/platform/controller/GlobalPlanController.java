package com.meusaas.platform.controller;

import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.DietRepository;
import com.meusaas.platform.repository.WorkoutRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/plans")
public class GlobalPlanController {

    @Autowired private WorkoutRepository workoutRepository;
    @Autowired private DietRepository dietRepository;

    @GetMapping
    public ResponseEntity<?> getAllPlans() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User professional = (User) auth.getPrincipal();
        Tenant tenant = professional.getTenant();

        Map<String, Object> data = new HashMap<>();
        data.put("workouts", workoutRepository.findByTenantOrderByCreatedAtDesc(tenant));
        data.put("diets", dietRepository.findByTenantOrderByCreatedAtDesc(tenant));

        return ResponseEntity.ok(data);
    }
}