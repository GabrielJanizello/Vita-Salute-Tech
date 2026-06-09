package com.meusaas.platform.dto;

import lombok.Getter;
import lombok.Setter;

/**
 * DTO que recebe os dados do formulário de registo do SaaS.
 * Recebe simultaneamente os dados do negócio e os dados do dono.
 */
@Getter
@Setter
public class RegisterOwnerRequest {
    private String clinicName; // Nome do Negócio (Ex: CT Gabriel)
    private String ownerName;  // Nome do Dono (Ex: Gabriel)
    private String email;      // Email de acesso
    private String password;   // Palavra-passe
}