package com.hospital.service;

import com.hospital.dto.BillItemDTO;
import com.hospital.dto.InvoiceRequestDTO;
import com.hospital.exception.ResourceNotFoundException;
import com.hospital.model.Appointment;
import com.hospital.model.BillItem;
import com.hospital.model.Invoice;
import com.hospital.model.Patient;
import com.hospital.model.PaymentStatus;
import com.hospital.repository.AppointmentRepository;
import com.hospital.repository.InvoiceRepository;
import com.hospital.repository.PatientRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class BillingService {

    private final InvoiceRepository invoiceRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;

    public BillingService(InvoiceRepository invoiceRepository,
                          PatientRepository patientRepository,
                          AppointmentRepository appointmentRepository) {
        this.invoiceRepository = invoiceRepository;
        this.patientRepository = patientRepository;
        this.appointmentRepository = appointmentRepository;
    }

    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    public Invoice getInvoiceById(Long id) {
        return invoiceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Invoice not found with id: " + id));
    }

    public List<Invoice> getInvoicesByPatient(Long patientId) {
        return invoiceRepository.findByPatientIdOrderByInvoiceDateDesc(patientId);
    }

    @Transactional
    public Invoice createInvoice(InvoiceRequestDTO dto) {
        Patient patient = patientRepository.findById(dto.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + dto.getPatientId()));

        Invoice invoice = new Invoice();
        invoice.setPatient(patient);
        invoice.setDiscountAmount(dto.getDiscountAmount() != null ? dto.getDiscountAmount() : BigDecimal.ZERO);
        invoice.setPaidAmount(dto.getPaidAmount() != null ? dto.getPaidAmount() : BigDecimal.ZERO);
        invoice.setPaymentStatus(dto.getPaymentStatus() != null ? dto.getPaymentStatus() : PaymentStatus.PENDING);
        invoice.setPaymentMethod(dto.getPaymentMethod());
        invoice.setDueDate(dto.getDueDate());
        invoice.setNotes(dto.getNotes());

        if (dto.getAppointmentId() != null) {
            Appointment appointment = appointmentRepository.findById(dto.getAppointmentId()).orElse(null);
            invoice.setAppointment(appointment);
        }

        if (dto.getItems() != null) {
            for (BillItemDTO itemDto : dto.getItems()) {
                BillItem item = new BillItem(
                        itemDto.getItemDescription(),
                        itemDto.getQuantity() != null ? itemDto.getQuantity() : 1,
                        itemDto.getUnitPrice() != null ? itemDto.getUnitPrice() : BigDecimal.ZERO
                );
                invoice.addItem(item);
            }
        }

        return invoiceRepository.save(invoice);
    }

    @Transactional
    public Invoice processPayment(Long invoiceId, BigDecimal paymentAmount, com.hospital.model.PaymentMethod paymentMethod) {
        Invoice invoice = getInvoiceById(invoiceId);
        BigDecimal currentPaid = invoice.getPaidAmount() != null ? invoice.getPaidAmount() : BigDecimal.ZERO;
        BigDecimal newPaid = currentPaid.add(paymentAmount);
        invoice.setPaidAmount(newPaid);
        if (paymentMethod != null) {
            invoice.setPaymentMethod(paymentMethod);
        }

        if (newPaid.compareTo(invoice.getTotalAmount()) >= 0) {
            invoice.setPaymentStatus(PaymentStatus.PAID);
        } else if (newPaid.compareTo(BigDecimal.ZERO) > 0) {
            invoice.setPaymentStatus(PaymentStatus.PARTIAL);
        }

        return invoiceRepository.save(invoice);
    }

    public BigDecimal getTotalPaidRevenue() {
        return invoiceRepository.calculateTotalPaidRevenue();
    }

    public BigDecimal getTotalPendingRevenue() {
        return invoiceRepository.calculateTotalPendingRevenue();
    }
}
