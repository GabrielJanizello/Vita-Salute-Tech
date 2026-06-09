package com.meusaas.platform.controller;

import com.meusaas.platform.model.User;
import com.meusaas.platform.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * Expõe os endpoints da API para o Frontend (React).
 */
@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;

    // Retorna todos os usuários: GET /api/users
    @GetMapping
    public List<User> getAll() {
        return userService.findAll();
    }

    // Cria um novo usuário: POST /api/users
    @PostMapping
    public User create(@RequestBody User user) {
        return userService.save(user);
    }
}