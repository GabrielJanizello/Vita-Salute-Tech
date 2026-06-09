package com.meusaas.platform.controller;

import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.WorkoutRepository;
import com.meusaas.platform.repository.DietRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin("*") // <-- Permite que o React leia os dados
@RestController
@RequestMapping("/student")
public class StudentController {

    @Autowired private WorkoutRepository workoutRepository;
    @Autowired private DietRepository dietRepository;

    @GetMapping("/dashboard")
    public ResponseEntity<?> getStudentDashboard() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User student = (User) auth.getPrincipal();

        Map<String, Object> data = new HashMap<>();
        
        // Chamada atualizada para buscar os treinos ordenados
        data.put("workouts", workoutRepository.findByClientIdAndTenantOrderByCreatedAtDesc(student.getId(), student.getTenant()));
        
        // Mantemos a sua chamada original das dietas para não quebrar nada
        data.put("diets", dietRepository.findByClientIdAndTenant(student.getId(), student.getTenant()));
        
        return ResponseEntity.ok(data);
    }
}