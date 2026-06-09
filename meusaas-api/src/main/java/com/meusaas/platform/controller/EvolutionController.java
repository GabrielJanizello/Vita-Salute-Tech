package com.meusaas.platform.controller;

import com.meusaas.platform.model.Evolution;
import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.EvolutionRepository;
import com.meusaas.platform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/evolution")
public class EvolutionController {

    @Autowired 
    private EvolutionRepository evolutionRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> addEntry(@RequestBody Evolution evolution) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            User securityUser = (User) authentication.getPrincipal();
            User dbStudent = userRepository.findById(securityUser.getId()).orElseThrow();

            evolution.setStudent(dbStudent);
            return ResponseEntity.ok(evolutionRepository.save(evolution));
        } catch (Exception e) {
            e.printStackTrace(); 
            return ResponseEntity.badRequest().body("Falha no Java: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<?> getHistory() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            User securityUser = (User) authentication.getPrincipal();
            User dbStudent = userRepository.findById(securityUser.getId()).orElseThrow();

            return ResponseEntity.ok(evolutionRepository.findByStudentOrderByDateDesc(dbStudent));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Falha no Java: " + e.getMessage());
        }
    }

    // --- NOVA ROTA: APAGAR REGISTO ---
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteEntry(@PathVariable Long id) {
        try {
            // 1. Quem é o aluno que está a tentar apagar?
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            User securityUser = (User) authentication.getPrincipal();

            // 2. Procura a evolução na base de dados
            Evolution evolution = evolutionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Registo não encontrado"));

            // 3. SEGURANÇA: Garante que o registo pertence ao aluno logado!
            if (!evolution.getStudent().getId().equals(securityUser.getId())) {
                return ResponseEntity.status(403).body("Não tem permissão para apagar este registo.");
            }

            // 4. Apaga e devolve sucesso
            evolutionRepository.delete(evolution);
            return ResponseEntity.ok().build();
            
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Erro ao apagar: " + e.getMessage());
        }
    }
}