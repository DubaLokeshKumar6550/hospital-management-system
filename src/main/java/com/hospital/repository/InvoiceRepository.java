package com.hospital.repository;

import com.hospital.model.Invoice;
import com.hospital.model.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {

    Optional<Invoice> findByInvoiceNumber(String invoiceNumber);

    List<Invoice> findByPatientIdOrderByInvoiceDateDesc(Long patientId);

    List<Invoice> findByPaymentStatus(PaymentStatus paymentStatus);

    @Query("SELECT SUM(i.totalAmount) FROM Invoice i WHERE i.paymentStatus = 'PAID'")
    BigDecimal calculateTotalPaidRevenue();

    @Query("SELECT SUM(i.totalAmount - i.paidAmount) FROM Invoice i WHERE i.paymentStatus <> 'PAID'")
    BigDecimal calculateTotalPendingRevenue();
}
