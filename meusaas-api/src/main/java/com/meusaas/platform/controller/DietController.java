package com.meusaas.platform.controller;

import com.meusaas.platform.dto.DietRequestDTO;
import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.User;
import com.meusaas.platform.model.Diet;
import com.meusaas.platform.repository.UserRepository;
import com.meusaas.platform.repository.DietRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/diets")
public class DietController {

    @Autowired
    private DietRepository dietRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> createDiet(@RequestBody DietRequestDTO dto) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();
        Tenant tenant = loggedInProfessional.getTenant();

        Optional<User> clientOpt = userRepository.findByIdAndTenant(dto.getClientId(), tenant);
        if (clientOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Cliente não encontrado.");
        }

        Diet diet = new Diet();
        diet.setTitle(dto.getTitle());
        diet.setDescription(dto.getDescription());
        diet.setMeals(dto.getMeals());
        diet.setClient(clientOpt.get());
        diet.setTenant(tenant);

        dietRepository.save(diet);
        return ResponseEntity.status(201).body("Dieta criada com sucesso!");
    }

    @GetMapping("/client/{clientId}")
    public ResponseEntity<?> getClientDiets(@PathVariable UUID clientId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();
        List<Diet> diets = dietRepository.findByClientIdAndTenant(clientId, loggedInProfessional.getTenant());
        return ResponseEntity.ok(diets);
    }

    // ROTA: Excluir uma dieta
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDiet(@PathVariable UUID id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();

        Optional<Diet> dietOpt = dietRepository.findById(id);
        
        // Segurança: Verifica se a dieta existe e se pertence à clínica do profissional
        if (dietOpt.isPresent() && dietOpt.get().getTenant().getId().equals(loggedInProfessional.getTenant().getId())) {
            dietRepository.deleteById(id);
            return ResponseEntity.ok("Dieta excluída com sucesso.");
        }
        
        return ResponseEntity.status(403).body("Sem permissão para excluir esta dieta.");
    }

    // ROTA: Atualizar uma dieta existente (EDITAR)
    @PutMapping("/{id}")
    public ResponseEntity<?> updateDiet(@PathVariable UUID id, @RequestBody DietRequestDTO dto) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();

        Optional<Diet> dietOpt = dietRepository.findById(id);

        if (dietOpt.isPresent() && dietOpt.get().getTenant().getId().equals(loggedInProfessional.getTenant().getId())) {
            Diet diet = dietOpt.get();
            diet.setTitle(dto.getTitle());
            diet.setDescription(dto.getDescription());
            diet.setMeals(dto.getMeals());
            
            dietRepository.save(diet);
            return ResponseEntity.ok("Dieta atualizada com sucesso.");
        }

        return ResponseEntity.status(403).body("Sem permissão para editar esta dieta.");
    }
}