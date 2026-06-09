package com.meusaas.platform.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "tb_evolutions")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Evolution {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    private LocalDate date;
    
    // Medidas Principais
    private Double weight; // em kg
    private Double bodyFatPercentage; // % Gordura
    
    // Perímetros (opcionais)
    private Double chest;
    private Double waist;
    private Double biceps;
    private Double thigh;

    @PrePersist
    protected void onCreate() {
        if (this.date == null) this.date = LocalDate.now();
    }
}