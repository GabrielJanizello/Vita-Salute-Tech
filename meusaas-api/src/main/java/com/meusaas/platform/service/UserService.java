package com.meusaas.platform.service;

import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

/**
 * CAMADA DE SERVIÇO
 * Aqui garantimos que a senha do usuário seja criptografada ANTES de ir para o banco.
 */
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Injetamos o PasswordEncoder configurado no SecurityConfig
    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<User> findAll() {
        return userRepository.findAll();
    }

    public User save(User user) {
        // 1. Verifica se o e-mail já existe para não quebrar o banco
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Este e-mail já está cadastrado.");
        }

        // 2. Transforma a senha "123" em um hash seguro ("$2a$10$...") 
        String senhaCriptografada = passwordEncoder.encode(user.getPassword());
        user.setPassword(senhaCriptografada);

        // 3. Salva no banco de dados
        return userRepository.save(user);
    }
}