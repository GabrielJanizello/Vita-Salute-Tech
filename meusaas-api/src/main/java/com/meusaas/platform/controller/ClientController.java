package com.meusaas.platform.controller;

import com.meusaas.platform.dto.ClientRequestDTO;
import com.meusaas.platform.enums.UserRole;
import com.meusaas.platform.model.User;
import com.meusaas.platform.repository.UserRepository;
import com.meusaas.platform.service.ClientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/clients")
public class ClientController {

    @Autowired
    private ClientService clientService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> createClient(@RequestBody ClientRequestDTO dto) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();

        try {
            User newClient = clientService.createClient(dto, loggedInProfessional);
            
            Map<String, Object> response = new HashMap<>();
            response.put("id", newClient.getId());
            response.put("name", newClient.getName());
            response.put("email", newClient.getEmail());
            response.put("message", "Cliente cadastrado com sucesso!");

            return ResponseEntity.status(201).body(response);
            
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // NOVA ROTA: Buscar clientes para a tabela
    @GetMapping
    public ResponseEntity<?> listClients() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();

        // Vai ao banco e procura: "Traga-me todos da mesma clínica que tenham a Role CLIENT"
        List<User> clients = userRepository.findByTenantAndRole(loggedInProfessional.getTenant(), UserRole.CLIENT);

        // Limpa os dados para evitar erros de JSON e não enviar senhas para o Frontend
        List<Map<String, Object>> clientList = clients.stream().map(client -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", client.getId());
            map.put("name", client.getName());
            map.put("email", client.getEmail());
            map.put("phone", client.getPhone());
            map.put("plan", client.getPlan());
            map.put("status", "Ativo"); // Em breve criaremos lógica de status real
            
            // Tratamento simples para pegar a data de criação (se existir)
            String date = client.getCreatedAt() != null ? client.getCreatedAt().toString().substring(0, 10) : "Hoje";
            map.put("date", date);
            
            return map;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(clientList);
    }

    // NOVA ROTA: Buscar um único cliente pelo ID para a página de Perfil
    @GetMapping("/{id}")
    public ResponseEntity<?> getClientById(@PathVariable java.util.UUID id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();

        // Tenta encontrar o cliente garantindo que ele pertence à clínica do profissional
        return userRepository.findByIdAndTenant(id, loggedInProfessional.getTenant())
                .map(client -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("id", client.getId());
                    map.put("name", client.getName());
                    map.put("email", client.getEmail());
                    map.put("phone", client.getPhone());
                    map.put("plan", client.getPlan());
                    map.put("status", "Ativo");
                    return ResponseEntity.ok(map);
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}