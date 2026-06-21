// public/js/auth.js

const API_URL = 'http://localhost:3000/api';

// ===== UTILIDADES =====
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.classList.add('show');
    }
}

function clearError(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = '';
        element.classList.remove('show');
    }
}

function showAlert(alertId, message, show = true) {
    const alert = document.getElementById(alertId);
    if (alert) {
        alert.textContent = message;
        alert.classList.toggle('show', show);
    }
}

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePassword(password) {
    // Mínimo 8 caracteres
    return password.length >= 8;
}

// Toggle Password Visibility
const togglePasswordButtons = document.querySelectorAll('.toggle-password');
togglePasswordButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const input = btn.parentElement.querySelector('input');
        const icon = btn.querySelector('i');

        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });
});

// ===== FORMULARIO LOGIN =====
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberMe = document.getElementById('rememberMe');
    const submitBtn = document.querySelector('.btn-submit');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Limpiar errores previos
        clearError('emailError');
        clearError('passwordError');
        showAlert('generalError', '', false);
        showAlert('successMessage', '', false);

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        // Validaciones
        let hasErrors = false;

        if (!email) {
            showError('emailError', 'El email es requerido');
            hasErrors = true;
        } else if (!validateEmail(email)) {
            showError('emailError', 'El email no es válido');
            hasErrors = true;
        }

        if (!password) {
            showError('passwordError', 'La contraseña es requerida');
            hasErrors = true;
        }

        if (hasErrors) return;

        // Desabilitar botón y mostrar loader
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline';

        try {
            // Llamar API de login
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Error en inicio de sesión');
            }

            // Guardar token y usuario
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            // Remember me
            if (rememberMe.checked) {
                localStorage.setItem('rememberEmail', email);
            }

            // Mostrar mensaje de éxito
            showAlert('successMessage', '✅ Inicio de sesión exitoso. Redirigiendo...', true);

            // Redirigir después de 1 segundo
            setTimeout(() => {
                window.location.href = '/dashboard';
            }, 1000);

        } catch (error) {
            console.error('Error:', error);
            showAlert('generalError', `❌ ${error.message}`, true);
        } finally {
            // Re-habilitar botón
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
        }
    });

    // Cargar email si está guardado
    const savedEmail = localStorage.getItem('rememberEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMe.checked = true;
    }
}

// ===== FORMULARIO SIGNUP =====
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const submitBtn = document.querySelector('.btn-submit');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Limpiar errores
        clearError('usernameError');
        clearError('emailError');
        clearError('passwordError');
        clearError('confirmPasswordError');
        showAlert('generalError', '', false);
        showAlert('successMessage', '', false);

        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        // Validaciones
        let hasErrors = false;

        if (!username || username.length < 3) {
            showError('usernameError', 'El usuario debe tener mínimo 3 caracteres');
            hasErrors = true;
        }

        if (!email) {
            showError('emailError', 'El email es requerido');
            hasErrors = true;
        } else if (!validateEmail(email)) {
            showError('emailError', 'El email no es válido');
            hasErrors = true;
        }

        if (!password) {
            showError('passwordError', 'La contraseña es requerida');
            hasErrors = true;
        } else if (!validatePassword(password)) {
            showError('passwordError', 'La contraseña debe tener mínimo 8 caracteres');
            hasErrors = true;
        }

        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Las contraseñas no coinciden');
            hasErrors = true;
        }

        if (hasErrors) return;

        // Desabilitar botón
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline';

        try {
            // Llamar API de signup
            const response = await fetch(`${API_URL}/auth/signup`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    username, 
                    email, 
                    password,
                    firstName: '',
                    lastName: ''
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Error en registro');
            }

            // Guardar token y usuario
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            // Mostrar éxito
            showAlert('successMessage', '✅ Registro exitoso. Redirigiendo...', true);

            // Redirigir
            setTimeout(() => {
                window.location.href = '/dashboard';
            }, 1000);

        } catch (error) {
            console.error('Error:', error);
            showAlert('generalError', `❌ ${error.message}`, true);
        } finally {
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
        }
    });
}

// ===== PROTEGER RUTAS =====
function checkAuthStatus() {
    const token = localStorage.getItem('token');
    const currentPath = window.location.pathname;

    // Si está en login/signup y tiene token, ir a dashboard
    if (token && (currentPath === '/login' || currentPath === '/signup')) {
        window.location.href = '/dashboard';
    }

    // Si está en dashboard/houses sin token, ir a login
    if (!token && (currentPath === '/dashboard' || currentPath === '/houses')) {
        window.location.href = '/login';
    }
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
    console.log('✅ Auth script cargado correctamente');
    
    // Verificar si hay token válido
    const token = localStorage.getItem('token');
    if (token) {
        console.log('👤 Usuario autenticado');
    }
});

// Logout global
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
}

// Función para obtener headers con token
function getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

// Función para hacer requests autenticadas
async function authenticatedFetch(url, options = {}) {
    const headers = getAuthHeaders();
    const response = await fetch(url, {
        ...options,
        headers: { ...headers, ...options.headers }
    });

    if (response.status === 401) {
        // Token expirado
        logout();
    }

    return response;
}
