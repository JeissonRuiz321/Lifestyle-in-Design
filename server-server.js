// server/server.js
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.static(path.join(__dirname, '../views')));

// Importar rutas de autenticación
const authRoutes = require('./routes/auth');

// Usar rutas
app.use('/api/auth', authRoutes);

// Ruta raíz - servir index.html (Hero page)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/index.html'));
});

// Ruta para login
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/login.html'));
});

// Ruta para signup
app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/signup.html'));
});

// Ruta para dashboard (después de login)
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/dashboard.html'));
});

// Ruta para casas
app.get('/houses', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/houses.html'));
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK',
        timestamp: new Date().toISOString(),
        message: 'Servidor OpenHauses en línea ✅'
    });
});

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Ruta no encontrada',
        path: req.path
    });
});

// Manejo de errores global
app.use((err, req, res, next) => {
    console.error('❌ Error:', err);
    res.status(500).json({ 
        error: 'Error interno del servidor',
        message: err.message
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log('\n');
    console.log('═══════════════════════════════════════');
    console.log('🏠 OPENHAUSES - Servidor en línea');
    console.log('═══════════════════════════════════════');
    console.log(`✅ Express corriendo en: http://localhost:${PORT}`);
    console.log(`✅ Abre en tu navegador: http://localhost:${PORT}`);
    console.log(`✅ API Health: http://localhost:${PORT}/api/health`);
    console.log('═══════════════════════════════════════\n');
});

module.exports = app;
