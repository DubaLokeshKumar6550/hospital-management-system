/* ==========================================================================
   AuraCare Hospital Management System - Frontend SPA Controller
   ========================================================================== */

const API_BASE = '/api';

// Cached Data Collections
let cache = {
    patients: [],
    doctors: [],
    appointments: [],
    records: [],
    invoices: []
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initClock();
    loadDashboardStats();
    loadPatients();
    loadDoctors();
    loadAppointments();
    loadMedicalRecords();
    loadInvoices();
});

// Real-Time Clock
function initClock() {
    const update = () => {
        const now = new Date();
        document.getElementById('live-clock').innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };
    update();
    setInterval(update, 1000);
}

// Navigation Tabs Handler
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
}

function switchTab(tabId) {
    // Update active nav button
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });

    // Update active tab section
    document.querySelectorAll('.tab-content').forEach(sec => {
        sec.classList.toggle('active', sec.id === `tab-${tabId}`);
    });

    // Update page header titles & action button
    const titleMap = {
        'dashboard': { title: 'Dashboard Overview', sub: 'Real-time clinical operations and revenue monitoring', btn: '+ New Patient', action: () => openModal('patient-modal') },
        'patients': { title: 'Patients Directory', sub: 'Manage patient registrations and health records', btn: '+ Register Patient', action: () => openModal('patient-modal') },
        'doctors': { title: 'Doctor Specialists Roster', sub: 'Manage medical staff and clinic availability hours', btn: '+ Add Doctor', action: () => openModal('doctor-modal') },
        'appointments': { title: 'Appointments Booking', sub: 'Schedule consultations and track appointment statuses', btn: '+ Book Appointment', action: () => openAppointmentModal() },
        'records': { title: 'Medical Records & E-Prescriptions', sub: 'View clinical diagnosis reports and lab results', btn: '+ New Medical Record', action: () => openMedicalRecordModal() },
        'billing': { title: 'Billing & Invoices', sub: 'Patient invoices, fee items, and payment processing', btn: '+ Create Invoice', action: () => openInvoiceModal() }
    };

    const config = titleMap[tabId] || titleMap['dashboard'];
    document.getElementById('page-title').innerText = config.title;
    document.getElementById('page-subtitle').innerText = config.sub;
    
    const actBtn = document.getElementById('global-action-btn');
    actBtn.innerHTML = `<span>${config.btn}</span>`;
    actBtn.onclick = config.action;
}

// Dashboard Data Fetching
async function loadDashboardStats() {
    try {
        const res = await fetch(`${API_BASE}/dashboard/stats`);
        if (res.ok) {
            const data = await res.json();
            document.getElementById('stat-patients').innerText = data.totalPatients || 0;
            document.getElementById('stat-doctors').innerText = data.totalDoctors || 0;
            document.getElementById('stat-today-appointments').innerText = data.todayAppointments || 0;
            document.getElementById('stat-paid-revenue').innerText = `$${(data.totalPaidRevenue || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

            document.getElementById('billing-paid-sum').innerText = `$${(data.totalPaidRevenue || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
            document.getElementById('billing-pending-sum').innerText = `$${(data.totalPendingRevenue || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        }
    } catch (err) {
        console.error('Error loading stats:', err);
    }
}

// PATIENTS MODULE
async function loadPatients() {
    try {
        const res = await fetch(`${API_BASE}/patients`);
        if (res.ok) {
            cache.patients = await res.json();
            renderPatients(cache.patients);
        }
    } catch (err) {
        showToast('Error loading patients', 'error');
    }
}

function renderPatients(patients) {
    const tbody = document.getElementById('patients-table-body');
    if (!patients || patients.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center">No patients found.</td></tr>`;
        return;
    }

    tbody.innerHTML = patients.map(p => `
        <tr>
            <td><strong>#P-${p.id}</strong></td>
            <td><strong>${p.firstName} ${p.lastName}</strong></td>
            <td>${p.dateOfBirth || 'N/A'} <br><small class="text-muted">${p.gender}</small></td>
            <td><span class="badge badge-scheduled">${p.bloodGroup || 'N/A'}</span></td>
            <td>${p.phone}</td>
            <td>${p.email || 'N/A'}</td>
            <td>${p.emergencyContactName ? `${p.emergencyContactName} (${p.emergencyContactPhone || ''})` : 'None'}</td>
            <td>
                <button class="btn btn-sm btn-ghost" onclick="editPatient(${p.id})">Edit</button>
            </td>
        </tr>
    `).join('');
}

function searchPatients() {
    const query = document.getElementById('patient-search').value.toLowerCase();
    const filtered = cache.patients.filter(p => 
        p.firstName.toLowerCase().includes(query) ||
        p.lastName.toLowerCase().includes(query) ||
        p.phone.includes(query) ||
        (p.email && p.email.toLowerCase().includes(query))
    );
    renderPatients(filtered);
}

async function handlePatientSubmit(e) {
    e.preventDefault();
    const patientId = document.getElementById('patient-id').value;
    const body = {
        firstName: document.getElementById('patient-first-name').value,
        lastName: document.getElementById('patient-last-name').value,
        dateOfBirth: document.getElementById('patient-dob').value,
        gender: document.getElementById('patient-gender').value,
        phone: document.getElementById('patient-phone').value,
        email: document.getElementById('patient-email').value,
        bloodGroup: document.getElementById('patient-blood').value,
        address: document.getElementById('patient-address').value,
        emergencyContactName: document.getElementById('patient-emergency-name').value,
        emergencyContactPhone: document.getElementById('patient-emergency-phone').value,
        medicalHistoryNotes: document.getElementById('patient-notes').value
    };

    const method = patientId ? 'PUT' : 'POST';
    const url = patientId ? `${API_BASE}/patients/${patientId}` : `${API_BASE}/patients`;

    try {
        const res = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        if (res.ok) {
            showToast(patientId ? 'Patient updated successfully!' : 'Patient registered successfully!', 'success');
            closeModal('patient-modal');
            document.getElementById('patient-form').reset();
            document.getElementById('patient-id').value = '';
            loadPatients();
            loadDashboardStats();
        } else {
            showToast('Failed to save patient. Please check required fields.', 'error');
        }
    } catch (err) {
        showToast('Network error saving patient', 'error');
    }
}

function editPatient(id) {
    const p = cache.patients.find(item => item.id === id);
    if (!p) return;
    document.getElementById('patient-id').value = p.id;
    document.getElementById('patient-first-name').value = p.firstName;
    document.getElementById('patient-last-name').value = p.lastName;
    document.getElementById('patient-dob').value = p.dateOfBirth;
    document.getElementById('patient-gender').value = p.gender;
    document.getElementById('patient-phone').value = p.phone;
    document.getElementById('patient-email').value = p.email || '';
    document.getElementById('patient-blood').value = p.bloodGroup || 'A+';
    document.getElementById('patient-address').value = p.address || '';
    document.getElementById('patient-emergency-name').value = p.emergencyContactName || '';
    document.getElementById('patient-emergency-phone').value = p.emergencyContactPhone || '';
    document.getElementById('patient-notes').value = p.medicalHistoryNotes || '';
    document.getElementById('patient-modal-title').innerText = 'Edit Patient Details';
    openModal('patient-modal');
}

// DOCTORS MODULE
async function loadDoctors() {
    try {
        const res = await fetch(`${API_BASE}/doctors`);
        if (res.ok) {
            cache.doctors = await res.json();
            renderDoctors(cache.doctors);
            renderDashboardDoctors(cache.doctors);
        }
    } catch (err) {
        showToast('Error loading doctors roster', 'error');
    }
}

function renderDoctors(doctors) {
    const grid = document.getElementById('doctors-grid');
    if (!doctors || doctors.length === 0) {
        grid.innerHTML = `<p class="text-center">No doctors registered.</p>`;
        return;
    }

    grid.innerHTML = doctors.map(d => `
        <div class="doctor-card glass-card">
            <div class="doctor-card-header">
                <div class="doctor-avatar-lg">${d.name.replace('Dr. ', '').charAt(0)}</div>
                <div>
                    <h4>${d.name}</h4>
                    <p class="text-muted">${d.specialization}</p>
                </div>
            </div>
            <div class="doctor-card-body">
                <p><strong>Department:</strong> ${d.department}</p>
                <p><strong>Qualification:</strong> ${d.qualification || 'N/A'}</p>
                <p><strong>Phone:</strong> ${d.phone}</p>
                <p><strong>Availability:</strong> ${d.availableDays || 'Mon-Fri'} (${d.availableTimeSlot || 'Standard Hours'})</p>
            </div>
            <div class="doctor-card-footer">
                <span class="fee-tag">$${d.consultationFee ? d.consultationFee.toFixed(2) : '0.00'}</span>
                <span class="badge ${d.isAvailable ? 'badge-completed' : 'badge-cancelled'}">
                    ${d.isAvailable ? 'Available' : 'On Leave'}
                </span>
            </div>
        </div>
    `).join('');
}

function renderDashboardDoctors(doctors) {
    const container = document.getElementById('dash-doctors-list');
    if (!doctors || doctors.length === 0) {
        container.innerHTML = `<p class="text-center">No doctors on duty.</p>`;
        return;
    }
    container.innerHTML = doctors.slice(0, 4).map(d => `
        <div class="doctor-item">
            <div class="doctor-info-box">
                <div class="avatar-circle">${d.name.replace('Dr. ', '').charAt(0)}</div>
                <div class="doctor-meta">
                    <h4>${d.name}</h4>
                    <p>${d.specialization} • Fee: $${d.consultationFee}</p>
                </div>
            </div>
            <span class="badge badge-completed">${d.availableDays ? d.availableDays.split(',')[0] : 'Available'}</span>
        </div>
    `).join('');
}

function searchDoctors() {
    const query = document.getElementById('doctor-search').value.toLowerCase();
    const filtered = cache.doctors.filter(d => 
        d.name.toLowerCase().includes(query) ||
        d.specialization.toLowerCase().includes(query) ||
        d.department.toLowerCase().includes(query)
    );
    renderDoctors(filtered);
}

async function handleDoctorSubmit(e) {
    e.preventDefault();
    const body = {
        name: document.getElementById('doc-name').value,
        specialization: document.getElementById('doc-specialization').value,
        department: document.getElementById('doc-department').value,
        qualification: document.getElementById('doc-qualification').value,
        phone: document.getElementById('doc-phone').value,
        email: document.getElementById('doc-email').value,
        consultationFee: parseFloat(document.getElementById('doc-fee').value),
        availableDays: document.getElementById('doc-days').value,
        availableTimeSlot: document.getElementById('doc-slot').value,
        isAvailable: true
    };

    try {
        const res = await fetch(`${API_BASE}/doctors`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        if (res.ok) {
            showToast('Doctor profile saved successfully!', 'success');
            closeModal('doctor-modal');
            document.getElementById('doctor-form').reset();
            loadDoctors();
            loadDashboardStats();
        } else {
            showToast('Error saving doctor. Please check inputs.', 'error');
        }
    } catch (err) {
        showToast('Network error saving doctor', 'error');
    }
}

// APPOINTMENTS MODULE
async function loadAppointments(filter = 'all') {
    try {
        const url = filter === 'today' ? `${API_BASE}/appointments?todayOnly=true` : `${API_BASE}/appointments`;
        const res = await fetch(url);
        if (res.ok) {
            cache.appointments = await res.json();
            renderAppointments(cache.appointments);
            if (filter === 'all') {
                renderDashboardAppointments(cache.appointments.filter(a => a.appointmentDate === new Date().toISOString().split('T')[0]));
            }
        }
    } catch (err) {
        showToast('Error loading appointments', 'error');
    }
}

function renderAppointments(appointments) {
    const tbody = document.getElementById('appointments-table-body');
    if (!appointments || appointments.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center">No appointments found.</td></tr>`;
        return;
    }

    tbody.innerHTML = appointments.map(a => `
        <tr>
            <td><strong>#APT-${a.id}</strong></td>
            <td><strong>${a.patient ? a.patient.firstName + ' ' + a.patient.lastName : 'N/A'}</strong></td>
            <td>${a.doctor ? a.doctor.name : 'N/A'}</td>
            <td>${a.appointmentDate} at ${a.appointmentTime}</td>
            <td>${a.reasonForVisit || 'General Consultation'}</td>
            <td><span class="badge badge-${a.status.toLowerCase()}">${a.status}</span></td>
            <td>
                ${a.status === 'SCHEDULED' ? `
                    <button class="btn btn-sm btn-ghost" onclick="updateAppointmentStatus(${a.id}, 'COMPLETED')">Complete</button>
                    <button class="btn btn-sm btn-danger" onclick="updateAppointmentStatus(${a.id}, 'CANCELLED')">Cancel</button>
                ` : '<span class="text-muted">-</span>'}
            </td>
        </tr>
    `).join('');
}

function renderDashboardAppointments(appointments) {
    const tbody = document.getElementById('dash-appointments-table');
    if (!appointments || appointments.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center">No appointments scheduled for today.</td></tr>`;
        return;
    }

    tbody.innerHTML = appointments.slice(0, 5).map(a => `
        <tr>
            <td><strong>${a.patient ? a.patient.firstName + ' ' + a.patient.lastName : 'N/A'}</strong></td>
            <td>${a.doctor ? a.doctor.name : 'N/A'}</td>
            <td>${a.appointmentTime}</td>
            <td><span class="badge badge-${a.status.toLowerCase()}">${a.status}</span></td>
        </tr>
    `).join('');
}

function openAppointmentModal() {
    populateSelect('app-patient-select', cache.patients, p => `${p.firstName} ${p.lastName} (#P-${p.id})`);
    populateSelect('app-doctor-select', cache.doctors, d => `${d.name} (${d.specialization})`);
    document.getElementById('app-date').value = new Date().toISOString().split('T')[0];
    openModal('appointment-modal');
}

async function handleAppointmentSubmit(e) {
    e.preventDefault();
    const body = {
        patientId: parseInt(document.getElementById('app-patient-select').value),
        doctorId: parseInt(document.getElementById('app-doctor-select').value),
        appointmentDate: document.getElementById('app-date').value,
        appointmentTime: document.getElementById('app-time').value + ':00',
        reasonForVisit: document.getElementById('app-reason').value
    };

    try {
        const res = await fetch(`${API_BASE}/appointments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        if (res.ok) {
            showToast('Appointment booked successfully!', 'success');
            closeModal('appointment-modal');
            document.getElementById('appointment-form').reset();
            loadAppointments();
            loadDashboardStats();
        } else {
            showToast('Error booking appointment.', 'error');
        }
    } catch (err) {
        showToast('Network error booking appointment', 'error');
    }
}

async function updateAppointmentStatus(id, status) {
    try {
        const res = await fetch(`${API_BASE}/appointments/${id}/status?status=${status}`, {
            method: 'PATCH'
        });
        if (res.ok) {
            showToast(`Appointment status updated to ${status}!`, 'success');
            loadAppointments();
            loadDashboardStats();
        }
    } catch (err) {
        showToast('Error updating status', 'error');
    }
}

// MEDICAL RECORDS MODULE
async function loadMedicalRecords() {
    try {
        const res = await fetch(`${API_BASE}/medical-records`);
        if (res.ok) {
            cache.records = await res.json();
            renderMedicalRecords(cache.records);
        }
    } catch (err) {
        showToast('Error loading medical records', 'error');
    }
}

function renderMedicalRecords(records) {
    const container = document.getElementById('medical-records-list');
    if (!records || records.length === 0) {
        container.innerHTML = `<p class="text-center">No clinical records registered.</p>`;
        return;
    }

    container.innerHTML = records.map(r => `
        <div class="record-card glass-card">
            <div class="record-header">
                <div>
                    <h3>${r.patient ? r.patient.firstName + ' ' + r.patient.lastName : 'Unknown Patient'}</h3>
                    <p class="text-muted">Attending: ${r.doctor ? r.doctor.name : 'Unknown Doctor'} (${r.doctor ? r.doctor.specialization : ''})</p>
                </div>
                <span class="badge badge-scheduled">Date: ${r.recordDate}</span>
            </div>
            <div class="record-body-grid">
                <div class="record-block">
                    <h4>Clinical Diagnosis</h4>
                    <p>${r.diagnosis}</p>
                </div>
                <div class="record-block">
                    <h4>E-Prescription (Rx)</h4>
                    <p>${r.prescription || 'No medications prescribed.'}</p>
                </div>
                <div class="record-block">
                    <h4>Lab & Diagnostic Results</h4>
                    <p>${r.labResults || 'None recorded.'}</p>
                </div>
                <div class="record-block">
                    <h4>Doctor Notes & Advice</h4>
                    <p>${r.doctorNotes || 'None recorded.'}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function openMedicalRecordModal() {
    populateSelect('rec-patient-select', cache.patients, p => `${p.firstName} ${p.lastName} (#P-${p.id})`);
    populateSelect('rec-doctor-select', cache.doctors, d => `${d.name} (${d.specialization})`);
    populateSelect('rec-appt-select', cache.appointments, a => `#APT-${a.id} - ${a.patient ? a.patient.firstName + ' ' + a.patient.lastName : ''} (${a.appointmentDate})`);
    openModal('record-modal');
}

async function handleRecordSubmit(e) {
    e.preventDefault();
    const apptVal = document.getElementById('rec-appt-select').value;
    const body = {
        patientId: parseInt(document.getElementById('rec-patient-select').value),
        doctorId: parseInt(document.getElementById('rec-doctor-select').value),
        appointmentId: apptVal ? parseInt(apptVal) : null,
        diagnosis: document.getElementById('rec-diagnosis').value,
        prescription: document.getElementById('rec-prescription').value,
        labResults: document.getElementById('rec-lab-results').value,
        doctorNotes: document.getElementById('rec-notes').value,
        recordDate: new Date().toISOString().split('T')[0]
    };

    try {
        const res = await fetch(`${API_BASE}/medical-records`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        if (res.ok) {
            showToast('Medical record created successfully!', 'success');
            closeModal('record-modal');
            document.getElementById('record-form').reset();
            loadMedicalRecords();
        } else {
            showToast('Error creating medical record.', 'error');
        }
    } catch (err) {
        showToast('Network error creating medical record', 'error');
    }
}

// BILLING & INVOICES MODULE
async function loadInvoices() {
    try {
        const res = await fetch(`${API_BASE}/billing/invoices`);
        if (res.ok) {
            cache.invoices = await res.json();
            renderInvoices(cache.invoices);
        }
    } catch (err) {
        showToast('Error loading billing invoices', 'error');
    }
}

function renderInvoices(invoices) {
    const tbody = document.getElementById('invoices-table-body');
    if (!invoices || invoices.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" class="text-center">No invoices generated yet.</td></tr>`;
        return;
    }

    tbody.innerHTML = invoices.map(i => `
        <tr>
            <td><strong>${i.invoiceNumber}</strong></td>
            <td><strong>${i.patient ? i.patient.firstName + ' ' + i.patient.lastName : 'N/A'}</strong></td>
            <td>${i.invoiceDate}</td>
            <td>$${i.subTotal ? i.subTotal.toFixed(2) : '0.00'}</td>
            <td>$${i.taxAmount ? i.taxAmount.toFixed(2) : '0.00'}</td>
            <td><strong>$${i.totalAmount ? i.totalAmount.toFixed(2) : '0.00'}</strong></td>
            <td>$${i.paidAmount ? i.paidAmount.toFixed(2) : '0.00'}</td>
            <td><span class="badge badge-${i.paymentStatus.toLowerCase()}">${i.paymentStatus}</span></td>
            <td>
                <button class="btn btn-sm btn-ghost" onclick="viewInvoice(${i.id})">View/Print</button>
                ${i.paymentStatus !== 'PAID' ? `<button class="btn btn-sm btn-primary" onclick="quickPayInvoice(${i.id}, ${i.totalAmount - i.paidAmount})">Pay</button>` : ''}
            </td>
        </tr>
    `).join('');
}

function openInvoiceModal() {
    populateSelect('inv-patient-select', cache.patients, p => `${p.firstName} ${p.lastName} (#P-${p.id})`);
    populateSelect('inv-appt-select', cache.appointments, a => `#APT-${a.id} - ${a.patient ? a.patient.firstName + ' ' + a.patient.lastName : ''}`);
    document.getElementById('invoice-items-list').innerHTML = '';
    addInvoiceItemRow('Consultation Fee', 1, 150.00);
    openModal('invoice-modal');
}

function addInvoiceItemRow(desc = '', qty = 1, price = 0) {
    const container = document.getElementById('invoice-items-list');
    const row = document.createElement('div');
    row.className = 'item-row';
    row.innerHTML = `
        <input type="text" class="item-desc" placeholder="Description (e.g. Lab Test, ECG)" value="${desc}" required>
        <input type="number" class="item-qty" placeholder="Qty" value="${qty}" min="1" required>
        <input type="number" step="0.01" class="item-price" placeholder="Price ($)" value="${price}" required>
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">X</button>
    `;
    container.appendChild(row);
}

async function handleInvoiceSubmit(e) {
    e.preventDefault();
    const rows = document.querySelectorAll('#invoice-items-list .item-row');
    const items = Array.from(rows).map(r => ({
        itemDescription: r.querySelector('.item-desc').value,
        quantity: parseInt(r.querySelector('.item-qty').value),
        unitPrice: parseFloat(r.querySelector('.item-price').value)
    }));

    const apptVal = document.getElementById('inv-appt-select').value;
    const body = {
        patientId: parseInt(document.getElementById('inv-patient-select').value),
        appointmentId: apptVal ? parseInt(apptVal) : null,
        items: items,
        discountAmount: parseFloat(document.getElementById('inv-discount').value || 0),
        paidAmount: parseFloat(document.getElementById('inv-paid').value || 0),
        paymentMethod: document.getElementById('inv-method').value,
        paymentStatus: parseFloat(document.getElementById('inv-paid').value || 0) > 0 ? 'PAID' : 'PENDING'
    };

    try {
        const res = await fetch(`${API_BASE}/billing/invoices`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        if (res.ok) {
            showToast('Invoice generated successfully!', 'success');
            closeModal('invoice-modal');
            loadInvoices();
            loadDashboardStats();
        } else {
            showToast('Error generating invoice.', 'error');
        }
    } catch (err) {
        showToast('Network error generating invoice', 'error');
    }
}

async function quickPayInvoice(id, remaining) {
    try {
        const res = await fetch(`${API_BASE}/billing/invoices/${id}/pay?amount=${remaining}&paymentMethod=CREDIT_CARD`, {
            method: 'POST'
        });
        if (res.ok) {
            showToast('Payment recorded successfully!', 'success');
            loadInvoices();
            loadDashboardStats();
        }
    } catch (err) {
        showToast('Error processing payment', 'error');
    }
}

function viewInvoice(id) {
    const inv = cache.invoices.find(item => item.id === id);
    if (!inv) return;

    const details = document.getElementById('invoice-details-view');
    details.innerHTML = `
        <div style="display: flex; justify-content: space-between; border-bottom: 2px solid var(--primary); padding-bottom: 15px; margin-bottom: 20px;">
            <div>
                <h2>AuraCare Hospital Enterprise</h2>
                <p>100 Healthcare Boulevard, Suite 500</p>
                <p>Phone: +1 (800) 555-AURA • Email: billing@auracare.org</p>
            </div>
            <div style="text-align: right;">
                <h3>INVOICE</h3>
                <p><strong>Invoice #:</strong> ${inv.invoiceNumber}</p>
                <p><strong>Date:</strong> ${inv.invoiceDate}</p>
                <p><strong>Status:</strong> <span class="badge badge-${inv.paymentStatus.toLowerCase()}">${inv.paymentStatus}</span></p>
            </div>
        </div>

        <div style="margin-bottom: 20px;">
            <h4>Billed To:</h4>
            <p><strong>Patient Name:</strong> ${inv.patient ? inv.patient.firstName + ' ' + inv.patient.lastName : 'N/A'}</p>
            <p><strong>Phone:</strong> ${inv.patient ? inv.patient.phone : 'N/A'}</p>
            <p><strong>Address:</strong> ${inv.patient ? inv.patient.address || 'N/A' : 'N/A'}</p>
        </div>

        <table class="data-table" style="margin-bottom: 20px;">
            <thead>
                <tr>
                    <th>Item Description</th>
                    <th>Qty</th>
                    <th>Unit Price</th>
                    <th>Total Price</th>
                </tr>
            </thead>
            <tbody>
                ${inv.items ? inv.items.map(item => `
                    <tr>
                        <td>${item.itemDescription}</td>
                        <td>${item.quantity}</td>
                        <td>$${item.unitPrice.toFixed(2)}</td>
                        <td>$${item.totalPrice.toFixed(2)}</td>
                    </tr>
                `).join('') : ''}
            </tbody>
        </table>

        <div style="display: flex; justify-content: flex-end;">
            <div style="width: 250px; text-align: right;">
                <p>Subtotal: <strong>$${inv.subTotal ? inv.subTotal.toFixed(2) : '0.00'}</strong></p>
                <p>Tax (5%): <strong>$${inv.taxAmount ? inv.taxAmount.toFixed(2) : '0.00'}</strong></p>
                <p>Discount: <strong>-$${inv.discountAmount ? inv.discountAmount.toFixed(2) : '0.00'}</strong></p>
                <hr style="margin: 8px 0; border-color: var(--border-color);">
                <h3>Grand Total: $${inv.totalAmount ? inv.totalAmount.toFixed(2) : '0.00'}</h3>
                <p style="color: var(--emerald);">Amount Paid: $${inv.paidAmount ? inv.paidAmount.toFixed(2) : '0.00'}</p>
            </div>
        </div>
    `;

    openModal('print-invoice-modal');
}

// HELPER UTILITIES
function populateSelect(elementId, items, labelFn) {
    const select = document.getElementById(elementId);
    select.innerHTML = items.map(item => `<option value="${item.id}">${labelFn(item)}</option>`).join('');
}

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✓' : '⚠️'}</span> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}
