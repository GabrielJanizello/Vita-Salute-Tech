package com.meusaas.platform.repository;

import com.meusaas.platform.model.Evolution;
import com.meusaas.platform.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EvolutionRepository extends JpaRepository<Evolution, Long> {
    
    // Busca o histórico de avaliações de um aluno específico, ordenado da mais recente para a mais antiga
    List<Evolution> findByStudentOrderByDateDesc(User student);
    
}