package com.hospital.controller;

import com.hospital.dto.InvoiceRequestDTO;
import com.hospital.model.Invoice;
import com.hospital.model.PaymentMethod;
import com.hospital.service.BillingService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/billing")
@CrossOrigin(origins = "*")
public class BillingController {

    private final BillingService billingService;

    public BillingController(BillingService billingService) {
        this.billingService = billingService;
    }

    @GetMapping("/invoices")
    public ResponseEntity<List<Invoice>> getAllInvoices(@RequestParam(required = false) Long patientId) {
        if (patientId != null) {
            return ResponseEntity.ok(billingService.getInvoicesByPatient(patientId));
        }
        return ResponseEntity.ok(billingService.getAllInvoices());
    }

    @GetMapping("/invoices/{id}")
    public ResponseEntity<Invoice> getInvoiceById(@PathVariable Long id) {
        return ResponseEntity.ok(billingService.getInvoiceById(id));
    }

    @PostMapping("/invoices")
    public ResponseEntity<Invoice> createInvoice(@Valid @RequestBody InvoiceRequestDTO dto) {
        Invoice invoice = billingService.createInvoice(dto);
        return new ResponseEntity<>(invoice, HttpStatus.CREATED);
    }

    @PostMapping("/invoices/{id}/pay")
    public ResponseEntity<Invoice> processPayment(
            @PathVariable Long id,
            @RequestParam BigDecimal amount,
            @RequestParam(required = false) PaymentMethod paymentMethod) {
        return ResponseEntity.ok(billingService.processPayment(id, amount, paymentMethod));
    }
}
