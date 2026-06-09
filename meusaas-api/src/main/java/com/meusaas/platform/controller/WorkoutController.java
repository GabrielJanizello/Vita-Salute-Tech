package com.meusaas.platform.controller;

import com.meusaas.platform.dto.WorkoutRequestDTO;
import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.User;
import com.meusaas.platform.model.Workout;
import com.meusaas.platform.repository.UserRepository;
import com.meusaas.platform.repository.WorkoutRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@CrossOrigin("*") // <-- Permite que o React (Dashboard do Profissional) grave os dados
@RestController
@RequestMapping("/workouts")
public class WorkoutController {

    @Autowired
    private WorkoutRepository workoutRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> createWorkout(@RequestBody WorkoutRequestDTO dto) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();
        Tenant tenant = loggedInProfessional.getTenant();

        Optional<User> clientOpt = userRepository.findByIdAndTenant(dto.getClientId(), tenant);
        if (clientOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Cliente não encontrado ou não pertence a esta clínica.");
        }

        Workout workout = new Workout();
        workout.setTitle(dto.getTitle());
        workout.setDescription(dto.getDescription());
        workout.setExercises(dto.getExercises());
        workout.setClient(clientOpt.get());
        workout.setTenant(tenant); 

        workoutRepository.save(workout);

        return ResponseEntity.status(201).body("Treino criado com sucesso!");
    }

    @GetMapping("/client/{clientId}")
    public ResponseEntity<?> getClientWorkouts(@PathVariable UUID clientId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();

        // Chamada atualizada para combinar com o Repositório
        List<Workout> workouts = workoutRepository.findByClientIdAndTenantOrderByCreatedAtDesc(clientId, loggedInProfessional.getTenant());
        
        return ResponseEntity.ok(workouts);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteWorkout(@PathVariable UUID id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();

        Optional<Workout> workoutOpt = workoutRepository.findById(id);
        
        if (workoutOpt.isPresent() && workoutOpt.get().getTenant().getId().equals(loggedInProfessional.getTenant().getId())) {
            workoutRepository.deleteById(id);
            return ResponseEntity.ok("Treino excluído com sucesso.");
        }
        
        return ResponseEntity.status(403).body("Sem permissão para excluir este treino.");
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateWorkout(@PathVariable UUID id, @RequestBody WorkoutRequestDTO dto) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();

        Optional<Workout> workoutOpt = workoutRepository.findById(id);

        if (workoutOpt.isPresent() && workoutOpt.get().getTenant().getId().equals(loggedInProfessional.getTenant().getId())) {
            Workout workout = workoutOpt.get();
            workout.setTitle(dto.getTitle());
            workout.setDescription(dto.getDescription());
            workout.setExercises(dto.getExercises());
            
            workoutRepository.save(workout); 
            return ResponseEntity.ok("Treino atualizado com sucesso.");
        }

        return ResponseEntity.status(403).body("Sem permissão para editar este treino.");
    }
}