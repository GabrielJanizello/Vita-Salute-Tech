package com.meusaas.platform.controller;

import com.meusaas.platform.dto.StudentRegisterDTO;
import com.meusaas.platform.enums.UserRole;
import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.TenantRepository;
import com.meusaas.platform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/auth/student") // Fica dentro do /auth para que o Spring Security não bloqueie
public class PublicStudentController {

    @Autowired private UserRepository userRepository;
    @Autowired private TenantRepository tenantRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> registerStudent(@RequestBody StudentRegisterDTO dto) {
        
        // 1. Verifica se o e-mail já existe
        if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Erro: E-mail já está em uso.");
        }

        // 2. Procura a clínica pelo Código de Convite (blindado contra espaços extra)
        String cleanCode = dto.getInviteCode() != null ? dto.getInviteCode().trim().toUpperCase() : "";
        Optional<Tenant> tenantOpt = tenantRepository.findByInviteCode(cleanCode);
        
        if (tenantOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Erro: Código de convite inválido ou clínica não encontrada.");
        }

        // 3. Cria o novo aluno e associa-o à clínica
        User newStudent = new User();
        newStudent.setName(dto.getName());
        newStudent.setEmail(dto.getEmail());
        newStudent.setPassword(passwordEncoder.encode(dto.getPassword()));
        newStudent.setRole(UserRole.CLIENT);
        newStudent.setTenant(tenantOpt.get());

        userRepository.save(newStudent);

        return ResponseEntity.ok("Conta de aluno criada com sucesso!");
    }
}