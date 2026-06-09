package com.meusaas.platform.service;

import com.meusaas.platform.dto.RegisterOwnerRequest;
import com.meusaas.platform.enums.UserRole;
import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.TenantRepository;
import com.meusaas.platform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RegistrationService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TenantRepository tenantRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    /**
     * @Transactional garante que ou salva TUDO (Tenant + User) ou não salva NADA.
     * Impede que o sistema crie um Tenant sem dono caso dê erro na criação do usuário.
     */
    @Transactional
    public User registerOwner(RegisterOwnerRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Este e-mail já está em uso na plataforma.");
        }

        // 1. Criar a Clínica/Negócio (Tenant)
        Tenant tenant = new Tenant();
        tenant.setName(request.getClinicName());
        tenant = tenantRepository.save(tenant); // Salva e já retorna com o ID gerado pelo banco

        // 2. Criar o Dono (Owner) vinculado a este Tenant
        User owner = new User();
        owner.setName(request.getOwnerName());
        owner.setEmail(request.getEmail());
        owner.setPassword(passwordEncoder.encode(request.getPassword()));
        owner.setRole(UserRole.OWNER);
        owner.setTenant(tenant); // <-- A ligação mágica acontece aqui

        return userRepository.save(owner);
    }
}
