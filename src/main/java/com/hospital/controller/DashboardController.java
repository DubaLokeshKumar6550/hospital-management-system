package com.hospital.controller;

import com.hospital.dto.DashboardStatsDTO;
import com.hospital.service.AppointmentService;
import com.hospital.service.BillingService;
import com.hospital.service.DoctorService;
import com.hospital.service.PatientService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    private final PatientService patientService;
    private final DoctorService doctorService;
    private final AppointmentService appointmentService;
    private final BillingService billingService;

    public DashboardController(PatientService patientService,
                               DoctorService doctorService,
                               AppointmentService appointmentService,
                               BillingService billingService) {
        this.patientService = patientService;
        this.doctorService = doctorService;
        this.appointmentService = appointmentService;
        this.billingService = billingService;
    }

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getDashboardStats() {
        DashboardStatsDTO stats = new DashboardStatsDTO(
                patientService.getTotalCount(),
                doctorService.getTotalCount(),
                appointmentService.getTodayCount(),
                appointmentService.getPendingCount(),
                billingService.getTotalPaidRevenue(),
                billingService.getTotalPendingRevenue()
        );
        return ResponseEntity.ok(stats);
    }
}
