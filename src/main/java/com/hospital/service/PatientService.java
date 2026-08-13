package com.hospital.service;

import com.hospital.exception.ResourceNotFoundException;
import com.hospital.model.Patient;
import com.hospital.repository.PatientRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    public Patient getPatientById(Long id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + id));
    }

    @Transactional
    public Patient registerPatient(Patient patient) {
        return patientRepository.save(patient);
    }

    @Transactional
    public Patient updatePatient(Long id, Patient updatedDetails) {
        Patient patient = getPatientById(id);
        patient.setFirstName(updatedDetails.getFirstName());
        patient.setLastName(updatedDetails.getLastName());
        patient.setDateOfBirth(updatedDetails.getDateOfBirth());
        patient.setGender(updatedDetails.getGender());
        patient.setPhone(updatedDetails.getPhone());
        patient.setEmail(updatedDetails.getEmail());
        patient.setAddress(updatedDetails.getAddress());
        patient.setBloodGroup(updatedDetails.getBloodGroup());
        patient.setEmergencyContactName(updatedDetails.getEmergencyContactName());
        patient.setEmergencyContactPhone(updatedDetails.getEmergencyContactPhone());
        patient.setMedicalHistoryNotes(updatedDetails.getMedicalHistoryNotes());
        return patientRepository.save(patient);
    }

    @Transactional
    public void deletePatient(Long id) {
        Patient patient = getPatientById(id);
        patientRepository.delete(patient);
    }

    public List<Patient> searchPatients(String query) {
        if (query == null || query.trim().isEmpty()) {
            return getAllPatients();
        }
        return patientRepository.searchPatients(query.trim());
    }

    public long getTotalCount() {
        return patientRepository.count();
    }
}
