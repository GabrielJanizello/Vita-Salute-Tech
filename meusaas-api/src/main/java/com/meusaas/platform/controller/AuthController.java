package com.meusaas.platform.controller;

import com.meusaas.platform.dto.LoginRequest;
import com.meusaas.platform.dto.LoginResponse;
import com.meusaas.platform.dto.RegisterOwnerRequest;
import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.UserRepository;
import com.meusaas.platform.service.RegistrationService;
import com.meusaas.platform.service.TokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private TokenService tokenService;

    // 1. Injetamos o novo serviço de registo
    @Autowired
    private RegistrationService registrationService;

    // 2. Nova rota para criar a conta do negócio (Tenant + Owner)
    @PostMapping("/register")
    public ResponseEntity<?> registerOwner(@RequestBody RegisterOwnerRequest request) {
        try {
            User newOwner = registrationService.registerOwner(request);
            // Retornamos 201 Created com uma mensagem de sucesso
            return ResponseEntity.status(201).body("Conta criada com sucesso para o negócio: " + newOwner.getTenant().getName());
        } catch (RuntimeException e) {
            // Se o email já existir, cai aqui e retorna um erro 400 Bad Request
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // A sua rota de login original (mantida intacta)
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginData) {

        Optional<User> userOpt = userRepository.findByEmail(loginData.getEmail());

        if (userOpt.isPresent()) {
            User user = userOpt.get();
            
            if (passwordEncoder.matches(loginData.getPassword(), user.getPassword())) {
                String token = tokenService.generateToken(user);
                return ResponseEntity.ok(new LoginResponse(user, token)); 
            }
        }

        return ResponseEntity.status(401).body("E-mail ou palavra-passe inválidos.");
    }
}