package com.meusaas.platform.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.meusaas.platform.enums.UserRole;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "tb_users")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    /**
     * AJUSTE DE SEGURANÇA:
     * O 'WRITE_ONLY' garante que a senha seja recebida no cadastro,
     * mas NUNCA seja enviada de volta no JSON de resposta.
     */
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @Column(nullable = false)
    private String password;

    // Define se é Owner, Professional ou Client
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private UserRole role;

    // =========================================================
    // A MÁGICA DA SEGURANÇA B2B2C ESTÁ AQUI:
    // Todo utilizador está "preso" a uma clínica/negócio específico.
    // =========================================================
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    @Column(name = "phone")
    private String phone;

    @Column(name = "plan")
    private String plan;
}