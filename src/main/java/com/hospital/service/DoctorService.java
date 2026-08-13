package com.hospital.service;

import com.hospital.exception.ResourceNotFoundException;
import com.hospital.model.Doctor;
import com.hospital.repository.DoctorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with id: " + id));
    }

    @Transactional
    public Doctor saveDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    @Transactional
    public Doctor updateDoctor(Long id, Doctor updatedDetails) {
        Doctor doctor = getDoctorById(id);
        doctor.setName(updatedDetails.getName());
        doctor.setSpecialization(updatedDetails.getSpecialization());
        doctor.setQualification(updatedDetails.getQualification());
        doctor.setDepartment(updatedDetails.getDepartment());
        doctor.setPhone(updatedDetails.getPhone());
        doctor.setEmail(updatedDetails.getEmail());
        doctor.setConsultationFee(updatedDetails.getConsultationFee());
        doctor.setAvailableDays(updatedDetails.getAvailableDays());
        doctor.setAvailableTimeSlot(updatedDetails.getAvailableTimeSlot());
        doctor.setIsAvailable(updatedDetails.getIsAvailable());
        return doctorRepository.save(doctor);
    }

    @Transactional
    public void deleteDoctor(Long id) {
        Doctor doctor = getDoctorById(id);
        doctorRepository.delete(doctor);
    }

    public List<Doctor> getDoctorsBySpecialization(String specialization) {
        return doctorRepository.findBySpecializationIgnoreCase(specialization);
    }

    public List<Doctor> searchDoctors(String query) {
        if (query == null || query.trim().isEmpty()) {
            return getAllDoctors();
        }
        return doctorRepository.searchDoctors(query.trim());
    }

    public long getTotalCount() {
        return doctorRepository.count();
    }
}
