package com.meusaas.platform.controller;

import com.meusaas.platform.enums.UserRole;
import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.AppointmentRepository;
import com.meusaas.platform.repository.DietRepository;
import com.meusaas.platform.repository.TenantRepository;
import com.meusaas.platform.repository.UserRepository;
import com.meusaas.platform.repository.WorkoutRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    @Autowired private UserRepository userRepository;
    @Autowired private AppointmentRepository appointmentRepository;
    @Autowired private WorkoutRepository workoutRepository;
    @Autowired private DietRepository dietRepository;
    @Autowired private TenantRepository tenantRepository; // Adicione esta linha se não existir

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();
        Tenant tenant = loggedInProfessional.getTenant();

        // 1. Total de Clientes
        long totalClients = userRepository.countByTenantAndRole(tenant, UserRole.CLIENT);

        // 2. Agendamentos de Hoje (Pega o início e o fim do dia atual)
        LocalDateTime startOfDay = LocalDateTime.now().with(LocalTime.MIN);
        LocalDateTime endOfDay = LocalDateTime.now().with(LocalTime.MAX);
        long appointmentsToday = appointmentRepository.countByTenantAndAppointmentDateBetween(tenant, startOfDay, endOfDay);

        // 3. Planos Ativos (Soma de todos os treinos e dietas criados na clínica)
        long activePlans = workoutRepository.countByTenant(tenant) + dietRepository.countByTenant(tenant);

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalClients", totalClients);
        stats.put("appointmentsToday", appointmentsToday);
        stats.put("activePlans", activePlans);

        // Lógica 100% segura para o MVP (Não exige alterações no UserRepository)
        // Se a clínica não tem clientes, mostra 0%. Se tiver, por enquanto mostra 0% até criarmos o módulo de Analytics no futuro.
        String monthlyGrowth = (totalClients == 0) ? "0%" : "+0%"; 
        
        stats.put("monthlyGrowth", monthlyGrowth);

        return ResponseEntity.ok(stats);
    }

   @GetMapping("/my-invite-code")
    public ResponseEntity<?> getMyInviteCode() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            User loggedInProfessional = (User) authentication.getPrincipal();

            // 1. Verifica se o profissional realmente tem um Tenant (Clínica)
            if (loggedInProfessional.getTenant() == null) {
                return ResponseEntity.badRequest().body(Map.of("code", "ERRO-S/CLINICA"));
            }

            // 2. Busca a Clínica "fresquinha" direto da base de dados (Evita erros de cache/sessão)
            Tenant dbTenant = tenantRepository.findById(loggedInProfessional.getTenant().getId()).orElse(null);

            if (dbTenant == null) {
                return ResponseEntity.badRequest().body(Map.of("code", "ERRO-N/ENCONTRADA"));
            }

            // 3. Se não tiver código, gera e salva!
            if (dbTenant.getInviteCode() == null) {
                dbTenant.setInviteCode(java.util.UUID.randomUUID().toString().substring(0, 6).toUpperCase());
                tenantRepository.save(dbTenant);
            }

            // 4. Devolve o código em formato JSON válido
            return ResponseEntity.ok(Map.of("code", dbTenant.getInviteCode()));

        } catch (Exception e) {
            // Imprime o erro no terminal do VS Code para sabermos o que se passa
            e.printStackTrace(); 
            return ResponseEntity.internalServerError().body(Map.of("code", "ERRO-500"));
        }
    }
}