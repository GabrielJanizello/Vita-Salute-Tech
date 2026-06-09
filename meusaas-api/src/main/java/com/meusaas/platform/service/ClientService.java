package com.meusaas.platform.service;

import com.meusaas.platform.dto.ClientRequestDTO;
import com.meusaas.platform.enums.UserRole;
import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class ClientService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User createClient(ClientRequestDTO dto, User loggedInProfessional) {
        // Verifica se o e-mail já existe no sistema
        if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Este e-mail já está registado no sistema.");
        }

        User client = new User();
        client.setName(dto.getName());
        client.setEmail(dto.getEmail());
        client.setPhone(dto.getPhone());
        client.setPlan(dto.getPlan());
        
        // CORREÇÃO: Utilizar o Enum UserRole em vez de uma String pura
        client.setRole(UserRole.CLIENT); 
        
        // Define uma senha padrão temporária (ex: mudar123) para o cliente aceder depois
        client.setPassword(passwordEncoder.encode("mudar123")); 
        
        // A MÁGICA DO MULTI-TENANT: Vincula este cliente à mesma clínica do profissional logado
        client.setTenant(loggedInProfessional.getTenant());

        return userRepository.save(client);
    }
}