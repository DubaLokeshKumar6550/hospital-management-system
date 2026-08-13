package com.hospital.dto;

import java.math.BigDecimal;

public class DashboardStatsDTO {

    private long totalPatients;
    private long totalDoctors;
    private long todayAppointments;
    private long pendingAppointments;
    private BigDecimal totalPaidRevenue;
    private BigDecimal totalPendingRevenue;

    public DashboardStatsDTO() {
    }

    public DashboardStatsDTO(long totalPatients, long totalDoctors, long todayAppointments, long pendingAppointments, BigDecimal totalPaidRevenue, BigDecimal totalPendingRevenue) {
        this.totalPatients = totalPatients;
        this.totalDoctors = totalDoctors;
        this.todayAppointments = todayAppointments;
        this.pendingAppointments = pendingAppointments;
        this.totalPaidRevenue = totalPaidRevenue != null ? totalPaidRevenue : BigDecimal.ZERO;
        this.totalPendingRevenue = totalPendingRevenue != null ? totalPendingRevenue : BigDecimal.ZERO;
    }

    public long getTotalPatients() {
        return totalPatients;
    }

    public void setTotalPatients(long totalPatients) {
        this.totalPatients = totalPatients;
    }

    public long getTotalDoctors() {
        return totalDoctors;
    }

    public void setTotalDoctors(long totalDoctors) {
        this.totalDoctors = totalDoctors;
    }

    public long getTodayAppointments() {
        return todayAppointments;
    }

    public void setTodayAppointments(long todayAppointments) {
        this.todayAppointments = todayAppointments;
    }

    public long getPendingAppointments() {
        return pendingAppointments;
    }

    public void setPendingAppointments(long pendingAppointments) {
        this.pendingAppointments = pendingAppointments;
    }

    public BigDecimal getTotalPaidRevenue() {
        return totalPaidRevenue;
    }

    public void setTotalPaidRevenue(BigDecimal totalPaidRevenue) {
        this.totalPaidRevenue = totalPaidRevenue;
    }

    public BigDecimal getTotalPendingRevenue() {
        return totalPendingRevenue;
    }

    public void setTotalPendingRevenue(BigDecimal totalPendingRevenue) {
        this.totalPendingRevenue = totalPendingRevenue;
    }
}
