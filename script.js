// DOM Elements
const form = document.getElementById('daftarForm');
const steps = document.querySelectorAll('.form-step');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const progressFill = document.getElementById('progressFill');
const successModal = document.getElementById('successModal');
const loader = document.getElementById('loader');

// Step Management
let currentStep = 1;
const totalSteps = steps.length;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Hide loader
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 2500);
    
    updateProgress();
    attachEventListeners();
});

// Event Listeners
function attachEventListeners() {
    nextBtn.addEventListener('click', nextStep);
    prevBtn.addEventListener('click', prevStep);
    form.addEventListener('submit', handleSubmit);
    
    // Input validation
    document.querySelectorAll('input[required], select[required]').forEach(input => {
        input.addEventListener('blur', validateInput);
        input.addEventListener('input', clearError);
    });
}

function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < totalSteps) {
            steps[currentStep - 1].classList.remove('active');
            currentStep++;
            steps[currentStep - 1].classList.add('active');
            updateProgress();
            updateButtons();
        }
    }
}

function prevStep() {
    if (currentStep > 1) {
        steps[currentStep - 1].classList.remove('active');
        currentStep--;
        steps[currentStep - 1].classList.add('active');
        updateProgress();
        updateButtons();
    }
}

function updateProgress() {
    const progress = (currentStep / totalSteps) * 100;
    progressFill.style.width = progress + '%';
}

function updateButtons() {
    prevBtn.style.display = currentStep === 1 ? 'none' : 'flex';
    nextBtn.style.display = currentStep === totalSteps ? 'none' : 'flex';
    submitBtn.style.display = currentStep === totalSteps ? 'flex' : 'none';
}

function validateCurrentStep() {
    const currentFields = steps[currentStep - 1].querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    currentFields.forEach(field => {
        if (!field.value.trim()) {
            showError(field, 'Field ini wajib diisi');
            isValid = false;
        }
    });
    
    return isValid;
}

function validateInput(e) {
    const field = e.target;
    if (!field.value.trim() && field.hasAttribute('required')) {
        showError(field, 'Field ini wajib diisi');
    }
}

function showError(field, message) {
    clearError(field);
    const parent = field.closest('.input-group');
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    error.style.cssText = `
        color: #e74c3c;
        font-size: 0.85rem;
        margin-top: 0.5rem;
        position: absolute;
        bottom: -30px;
        left: 0;
    `;
    parent.style.position = 'relative';
    parent.appendChild(error);
}

function clearError(field) {
    const parent = field.closest('.input-group');
    const error = parent.querySelector('.error-message');
    if (error) error.remove();
}

function handleSubmit(e) {
    e.preventDefault();
    
    if (validateCurrentStep()) {
        // Collect data
        const formData = {
            namaAnak: document.getElementById('namaAnak').value,
            tglLahir: document.getElementById('tglLahir').value,
            jenisKelamin: document.getElementById('jenisKelamin').value,
            namaAyah: document.getElementById('namaAyah').value,
            namaIbu: document.getElementById('namaIbu').value,
            noHp: document.getElementById('noHp').value,
            alamat: document.getElementById('alamat').value,
            asalTK: document.getElementById('asalTK').value,
            nisn: document.getElementById('nisn').value || 'Tidak ada',
            tanggalDaftar: new Date().toLocaleDateString('id-ID')
        };
        
        // Save to localStorage
        localStorage.setItem('pendaftaran_sd_' + Date.now(), JSON.stringify(formData));
        
        // Show success
        showSuccess(formData);
    }
}

function showSuccess(data) {
    document.getElementById('successText').innerHTML = `
        Terima kasih <strong>${data.namaAnak}</strong> telah mendaftar!<br>
        Kami akan hubungi <strong>${data.namaAyah} / ${data.namaIbu}</strong><br>
        melalui WhatsApp <strong>${data.noHp}</strong>
    `;
    successModal.classList.remove('hidden');
}

function resetForm() {
    form.reset();
    currentStep = 1;
    steps[0].classList.add('active');
    steps.forEach((step, index) => {
        if (index !== 0) step.classList.remove('active');
    });
    updateProgress();
    updateButtons();
    successModal.classList.add('hidden');
    clearAllErrors();
}

function printData() {
    const data = {
        namaAnak: document.getElementById('namaAnak').value,
        namaAyah: document.getElementById('namaAyah').value,
        noHp: document.getElementById('noHp').value,
        tanggalDaftar: new Date().toLocaleDateString('id-ID')
    };
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head><title>Bukti Pendaftaran SD Inpres Nggeru</title></head>
        <body style="font-family: Arial; padding: 20px; max-width: 400px; margin: 0 auto;">
            <h2 style="text-align: center; color: #e74c3c;">BUKTI PENDAFTARAN</h2>
            <hr>
            <p><strong>Nama Anak:</strong> ${data.namaAnak}</p>
            <p><strong>Nama Orang Tua:</strong> ${data.namaAyah}</p>
            <p><strong>WhatsApp:</strong> ${data.noHp}</p>
            <p><strong>Tanggal:</strong> ${data.tanggalDaftar}</p>
            <hr>
            <p style="text-align: center; font-size: 0.9rem;">Simpan bukti ini untuk konfirmasi</p>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

function clearAllErrors() {
    document.querySelectorAll('.error-message').forEach(error => error.remove());
}

// Auto-format phone
document.getElementById('noHp').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.startsWith('0')) value = '62' + value.substring(1);
    else if (value.startsWith('62')) value = value;
    else value = '62' + value;
    e.target.value = value;
});

// Navbar mobile
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', function() {
    this.classList.toggle('active');
});