package com.hospital.config;

import com.hospital.model.*;
import com.hospital.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;
    private final MedicalRecordRepository medicalRecordRepository;
    private final InvoiceRepository invoiceRepository;

    public DataInitializer(DoctorRepository doctorRepository,
                           PatientRepository patientRepository,
                           AppointmentRepository appointmentRepository,
                           MedicalRecordRepository medicalRecordRepository,
                           InvoiceRepository invoiceRepository) {
        this.doctorRepository = doctorRepository;
        this.patientRepository = patientRepository;
        this.appointmentRepository = appointmentRepository;
        this.medicalRecordRepository = medicalRecordRepository;
        this.invoiceRepository = invoiceRepository;
    }

    @Override
    public void run(String... args) {
        if (doctorRepository.count() > 0) {
            return; // Seed data already present
        }

        // Seed Doctors
        Doctor doc1 = new Doctor();
        doc1.setName("Dr. Sarah Jenkins");
        doc1.setSpecialization("Cardiology");
        doc1.setQualification("MD, FACC");
        doc1.setDepartment("Cardiovascular Sciences");
        doc1.setPhone("+1 (555) 234-5678");
        doc1.setEmail("sarah.jenkins@hospital.org");
        doc1.setConsultationFee(new BigDecimal("150.00"));
        doc1.setAvailableDays("Mon, Wed, Fri");
        doc1.setAvailableTimeSlot("09:00 AM - 01:00 PM");
        doc1 = doctorRepository.save(doc1);

        Doctor doc2 = new Doctor();
        doc2.setName("Dr. Robert Chen");
        doc2.setSpecialization("Neurology");
        doc2.setQualification("MD, PhD");
        doc2.setDepartment("Neurological Disorders");
        doc2.setPhone("+1 (555) 345-6789");
        doc2.setEmail("robert.chen@hospital.org");
        doc2.setConsultationFee(new BigDecimal("180.00"));
        doc2.setAvailableDays("Tue, Thu, Sat");
        doc2.setAvailableTimeSlot("10:00 AM - 03:00 PM");
        doc2 = doctorRepository.save(doc2);

        Doctor doc3 = new Doctor();
        doc3.setName("Dr. Emily Vance");
        doc3.setSpecialization("Pediatrics");
        doc3.setQualification("MD, FAAP");
        doc3.setDepartment("Pediatric Care");
        doc3.setPhone("+1 (555) 456-7890");
        doc3.setEmail("emily.vance@hospital.org");
        doc3.setConsultationFee(new BigDecimal("120.00"));
        doc3.setAvailableDays("Mon, Tue, Wed, Thu, Fri");
        doc3.setAvailableTimeSlot("08:30 AM - 04:00 PM");
        doc3 = doctorRepository.save(doc3);

        Doctor doc4 = new Doctor();
        doc4.setName("Dr. Marcus Thorne");
        doc4.setSpecialization("Orthopedics");
        doc4.setQualification("MS, FRCS");
        doc4.setDepartment("Orthopedics & Joint Replacement");
        doc4.setPhone("+1 (555) 567-8901");
        doc4.setEmail("marcus.thorne@hospital.org");
        doc4.setConsultationFee(new BigDecimal("160.00"));
        doc4.setAvailableDays("Mon, Wed, Thu");
        doc4.setAvailableTimeSlot("11:00 AM - 05:00 PM");
        doc4 = doctorRepository.save(doc4);

        // Seed Patients
        Patient p1 = new Patient();
        p1.setFirstName("Alice");
        p1.setLastName("Walker");
        p1.setDateOfBirth(LocalDate.of(1988, 5, 14));
        p1.setGender(Gender.FEMALE);
        p1.setPhone("+1 (555) 987-6543");
        p1.setEmail("alice.walker@example.com");
        p1.setAddress("742 Evergreen Terrace, Springfield");
        p1.setBloodGroup("A+");
        p1.setEmergencyContactName("John Walker");
        p1.setEmergencyContactPhone("+1 (555) 987-6000");
        p1.setMedicalHistoryNotes("Mild hypertension, penicillin allergy");
        p1 = patientRepository.save(p1);

        Patient p2 = new Patient();
        p2.setFirstName("David");
        p2.setLastName("Miller");
        p2.setDateOfBirth(LocalDate.of(1975, 11, 23));
        p2.setGender(Gender.MALE);
        p2.setPhone("+1 (555) 876-5432");
        p2.setEmail("david.miller@example.com");
        p2.setAddress("123 Elm Street, Metropolis");
        p2.setBloodGroup("O+");
        p2.setEmergencyContactName("Susan Miller");
        p2.setEmergencyContactPhone("+1 (555) 876-5000");
        p2.setMedicalHistoryNotes("Type 2 Diabetes controlled with metformin");
        p2 = patientRepository.save(p2);

        Patient p3 = new Patient();
        p3.setFirstName("Sophia");
        p3.setLastName("Rodriguez");
        p3.setDateOfBirth(LocalDate.of(2001, 8, 9));
        p3.setGender(Gender.FEMALE);
        p3.setPhone("+1 (555) 765-4321");
        p3.setEmail("sophia.rod@example.com");
        p3.setAddress("456 Oak Avenue, Gotham");
        p3.setBloodGroup("B-");
        p3.setEmergencyContactName("Carlos Rodriguez");
        p3.setEmergencyContactPhone("+1 (555) 765-4000");
        p3.setMedicalHistoryNotes("Seasonal asthma");
        p3 = patientRepository.save(p3);

        // Seed Appointments
        Appointment app1 = new Appointment();
        app1.setPatient(p1);
        app1.setDoctor(doc1);
        app1.setAppointmentDate(LocalDate.now());
        app1.setAppointmentTime(LocalTime.of(10, 0));
        app1.setStatus(AppointmentStatus.SCHEDULED);
        app1.setReasonForVisit("Routine cardiac checkup & ECG review");
        app1 = appointmentRepository.save(app1);

        Appointment app2 = new Appointment();
        app2.setPatient(p2);
        app2.setDoctor(doc2);
        app2.setAppointmentDate(LocalDate.now());
        app2.setAppointmentTime(LocalTime.of(11, 30));
        app2.setStatus(AppointmentStatus.COMPLETED);
        app2.setReasonForVisit("Chronic migraine consultations");
        app2 = appointmentRepository.save(app2);

        Appointment app3 = new Appointment();
        app3.setPatient(p3);
        app3.setDoctor(doc3);
        app3.setAppointmentDate(LocalDate.now().plusDays(1));
        app3.setAppointmentTime(LocalTime.of(9, 15));
        app3.setStatus(AppointmentStatus.SCHEDULED);
        app3.setReasonForVisit("Annual health screening");
        app3 = appointmentRepository.save(app3);

        // Seed Medical Record for Completed Appointment
        MedicalRecord rec = new MedicalRecord();
        rec.setPatient(p2);
        rec.setDoctor(doc2);
        rec.setAppointment(app2);
        rec.setDiagnosis("Occipital neuralgia & stress-induced tension migraine.");
        rec.setPrescription("Sumatriptan 50mg (as needed during onset), Magnesium 400mg daily.");
        rec.setLabResults("MRI Brain Scan: Normal. Blood work shows mild Vitamin D deficiency.");
        rec.setDoctorNotes("Advised stress reduction techniques and 30-minute daily light cardio. Re-evaluate in 4 weeks.");
        rec.setRecordDate(LocalDate.now());
        medicalRecordRepository.save(rec);

        // Seed Invoices
        Invoice inv1 = new Invoice();
        inv1.setPatient(p2);
        inv1.setAppointment(app2);
        inv1.setPaymentStatus(PaymentStatus.PAID);
        inv1.setPaymentMethod(PaymentMethod.CREDIT_CARD);
        inv1.setNotes("Consultation fee and initial neurological assessment.");
        inv1.addItem(new BillItem("Specialist Consultation Fee", 1, new BigDecimal("180.00")));
        inv1.addItem(new BillItem("Neurological Reflex Diagnostic Test", 1, new BigDecimal("75.00")));
        inv1.setPaidAmount(inv1.getTotalAmount());
        invoiceRepository.save(inv1);

        Invoice inv2 = new Invoice();
        inv2.setPatient(p1);
        inv2.setAppointment(app1);
        inv2.setPaymentStatus(PaymentStatus.PENDING);
        inv2.setNotes("Scheduled appointment invoice for Cardiology Consultation.");
        inv2.addItem(new BillItem("Cardiology Specialist Consultation", 1, new BigDecimal("150.00")));
        inv2.addItem(new BillItem("12-Lead Electrocardiogram (ECG)", 1, new BigDecimal("90.00")));
        invoiceRepository.save(inv2);
    }
}
