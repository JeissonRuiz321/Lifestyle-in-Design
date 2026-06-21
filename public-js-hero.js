// public/js/hero.js

// Inicializar AOS
AOS.init({
    duration: 800,
    once: false,
    offset: 100
});

// Search functionality
const heroSearch = document.getElementById('heroSearch');
if (heroSearch) {
    heroSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const searchTerm = heroSearch.value.trim().toLowerCase();
            if (searchTerm) {
                // Redirigir a houses con parámetro de búsqueda
                window.location.href = `/houses?search=${encodeURIComponent(searchTerm)}`;
            }
        }
    });

    // Buscar al hacer clic en el botón de búsqueda
    document.querySelector('.search-btn').addEventListener('click', () => {
        const searchTerm = heroSearch.value.trim().toLowerCase();
        if (searchTerm) {
            window.location.href = `/houses?search=${encodeURIComponent(searchTerm)}`;
        }
    });
}

// Smooth scroll indicator
document.addEventListener('scroll', () => {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator && window.scrollY > 100) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
    } else if (scrollIndicator) {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = 'auto';
    }
});

// Detectar si el usuario está logueado
function checkAuthStatus() {
    const token = localStorage.getItem('token');
    const navButtons = document.querySelector('.nav-buttons');

    if (token && navButtons) {
        // Usuario logueado - cambiar botones
        navButtons.innerHTML = `
            <a href="/dashboard" class="btn-login" style="text-decoration: none; color: inherit;">
                <i class="fas fa-user"></i> Mi Dashboard
            </a>
            <button class="btn-signup" id="logoutBtn">
                <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
            </button>
        `;

        // Event listener para logout
        document.getElementById('logoutBtn').addEventListener('click', () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.reload();
        });
    }
}

// Llamar función al cargar
document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
    console.log('✅ Hero page cargado correctamente');
});
