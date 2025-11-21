const form = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');

function clearValidation() {
    document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    document.querySelectorAll('.invalid-feedback').forEach(el => el.textContent = '');
    successMessage.style.display = 'none';
}

form.addEventListener('submit', function(e) {
    e.preventDefault();
    clearValidation();

    let isValid = true;

    // Nombre completo
    const fullName = document.getElementById('fullName').value.trim();
    if (fullName.length < 3) {
        document.getElementById('fullName').classList.add('is-invalid');
        document.getElementById('nameError').textContent = 'El nombre debe tener al menos 3 caracteres.';
        isValid = false;
    }

    // Correo electrónico
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('email').classList.add('is-invalid');
        document.getElementById('emailError').textContent = 'Ingrese un correo electrónico válido.';
        isValid = false;
    }

    // Edad
    const age = parseInt(document.getElementById('age').value);
    if (isNaN(age) || age < 18 || age > 99) {
        document.getElementById('age').classList.add('is-invalid');
        document.getElementById('ageError').textContent = 'La edad debe estar entre 18 y 99 años.';
        isValid = false;
    }

    // Lenguaje
    const language = document.getElementById('language').value;
    if (language === '') {
        document.getElementById('language').classList.add('is-invalid');
        document.getElementById('languageError').textContent = 'Debe seleccionar un lenguaje.';
        isValid = false;
    }

    if (isValid) {
        successMessage.style.display = 'block';
        form.reset();
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
});