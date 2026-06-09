package com.meusaas.platform.dto;

import lombok.Getter;
import lombok.Setter;

/**
 * DTO (Data Transfer Object)
 * * Este arquivo não é uma tabela no banco. Ele serve apenas para "empacotar"
 * os dados que vêm do Frontend no momento do Login (apenas email e senha).
 * Isso evita expor a entidade 'User' inteira na rede.
 */
@Getter
@Setter
public class LoginRequest {
    private String email;
    private String password;
}