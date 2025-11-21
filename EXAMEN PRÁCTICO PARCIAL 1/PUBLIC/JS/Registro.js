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
    const Nombrecompleto = document.getElementById('Nombrecompleto').value.trim();
    if (Nombrecompleto.length < 3) {
        document.getElementById('Nombrecompleto').classList.add('is-invalid');
        document.getElementById('NombrecompletoError').textContent = 'El nombre debe tener al menos 3 caracteres.';
        isValid = false;
    }

    // Correo electrónico
    const Correo = document.getElementById('Correo').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(Correo)) {
        document.getElementById('Correo').classList.add('is-invalid');
        document.getElementById('CorreoError').textContent = 'Ingrese un correo electrónico válido.';
        isValid = false;
    }

    // Edad
    const Edad = parseInt(document.getElementById('Edad').value);
    if (isNaN(Edad) || Edad < 18 || age > 99) {
        document.getElementById('Edad').classList.add('is-invalid');
        document.getElementById('EdadError').textContent = 'La edad debe estar entre 18 y 99 años.';
        isValid = false;
    }

    // Lenguaje
    const lenguaje  = document.getElementById('lenguaje ').value;
    if (lenguaje  === '') {
        document.getElementById('lenguaje ').classList.add('is-invalid');
        document.getElementById('lenguaje Error').textContent = 'Debe seleccionar un lenguaje.';
        isValid = false;
    }

    if (isValid) {
        successMessage.style.display = 'block';
        form.reset();
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
});
