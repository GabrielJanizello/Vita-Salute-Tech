package com.meusaas.platform.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID; // <-- Não se esqueça deste novo import!

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "tb_tenant")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Tenant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name; // Ex: "Clínica Vida Saudável" ou "CT Gabriel"

    @Column(unique = true)
    private String document; // CNPJ da clínica ou CPF do profissional autônomo

    // NOVO CAMPO: O Código de Convite da Clínica
    @Column(unique = true)
    private String inviteCode; 

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        
        // NOVO: Gera um código de 6 caracteres aleatórios antes de salvar na base de dados
        if (this.inviteCode == null) {
            this.inviteCode = UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        }
    }
}