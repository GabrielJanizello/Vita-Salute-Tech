package com.meusaas.platform.controller;

import com.meusaas.platform.dto.AppointmentRequestDTO;
import com.meusaas.platform.model.Tenant;
import com.meusaas.platform.model.User;
import com.meusaas.platform.model.Appointment;
import com.meusaas.platform.repository.UserRepository;
import com.meusaas.platform.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> createAppointment(@RequestBody AppointmentRequestDTO dto) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();
        Tenant tenant = loggedInProfessional.getTenant();

        Optional<User> clientOpt = userRepository.findByIdAndTenant(dto.getClientId(), tenant);
        if (clientOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Cliente não encontrado.");
        }

        Appointment appointment = new Appointment();
        appointment.setTitle(dto.getTitle());
        appointment.setAppointmentDate(dto.getAppointmentDate());
        appointment.setNotes(dto.getNotes());
        appointment.setClient(clientOpt.get());
        appointment.setTenant(tenant);

        appointmentRepository.save(appointment);
        return ResponseEntity.status(201).body("Agendamento criado com sucesso!");
    }

    @GetMapping
    public ResponseEntity<?> getAllAppointments() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User loggedInProfessional = (User) authentication.getPrincipal();
        
        List<Appointment> appointments = appointmentRepository.findByTenantOrderByAppointmentDateAsc(loggedInProfessional.getTenant());
        return ResponseEntity.ok(appointments);
    }
}