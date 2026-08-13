package com.hospital.controller;

import com.hospital.dto.MedicalRecordRequestDTO;
import com.hospital.model.MedicalRecord;
import com.hospital.service.MedicalRecordService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medical-records")
@CrossOrigin(origins = "*")
public class MedicalRecordController {

    private final MedicalRecordService medicalRecordService;

    public MedicalRecordController(MedicalRecordService medicalRecordService) {
        this.medicalRecordService = medicalRecordService;
    }

    @GetMapping
    public ResponseEntity<List<MedicalRecord>> getAllRecords(@RequestParam(required = false) Long patientId) {
        if (patientId != null) {
            return ResponseEntity.ok(medicalRecordService.getRecordsByPatient(patientId));
        }
        return ResponseEntity.ok(medicalRecordService.getAllRecords());
    }

    @GetMapping("/{id}")
    public ResponseEntity<MedicalRecord> getRecordById(@PathVariable Long id) {
        return ResponseEntity.ok(medicalRecordService.getRecordById(id));
    }

    @PostMapping
    public ResponseEntity<MedicalRecord> createRecord(@Valid @RequestBody MedicalRecordRequestDTO dto) {
        MedicalRecord record = medicalRecordService.createRecord(dto);
        return new ResponseEntity<>(record, HttpStatus.CREATED);
    }
}
