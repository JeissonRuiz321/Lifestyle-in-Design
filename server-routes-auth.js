// server/routes/auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { dbRun, dbGet, dbAll } = require('../database/db');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'tu_clave_secreta_muy_segura_2024';

// ===== VALIDAR INPUTS =====
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePassword(password) {
    // Mínimo 8 caracteres, al menos una mayúscula, un número
    return password.length >= 8 && /[A-Z]/.test(password) && /\d/.test(password);
}

// ===== SIGNUP / REGISTRO =====
router.post('/signup', async (req, res) => {
    try {
        const { username, email, password, firstName, lastName } = req.body;

        // Validaciones
        if (!username || !email || !password) {
            return res.status(400).json({ 
                error: 'Usuario, email y contraseña son requeridos' 
            });
        }

        if (!validateEmail(email)) {
            return res.status(400).json({ 
                error: 'Email inválido' 
            });
        }

        if (!validatePassword(password)) {
            return res.status(400).json({ 
                error: 'Contraseña debe tener mínimo 8 caracteres, una mayúscula y un número' 
            });
        }

        // Verificar si usuario ya existe
        const existingUser = await dbGet(
            'SELECT id FROM users WHERE email = ? OR username = ?',
            [email, username]
        );

        if (existingUser) {
            return res.status(409).json({ 
                error: 'Usuario o email ya registrado' 
            });
        }

        // Hash de contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insertar usuario en BD
        const result = await dbRun(
            `INSERT INTO users (username, email, password, firstName, lastName)
             VALUES (?, ?, ?, ?, ?)`,
            [username, email, hashedPassword, firstName || '', lastName || '']
        );

        // Generar token JWT
        const token = jwt.sign(
            { id: result.lastID, email, username },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Guardar token en localStorage del cliente (se hace en frontend)
        res.status(201).json({
            success: true,
            message: '✅ Usuario registrado exitosamente',
            token,
            user: {
                id: result.lastID,
                username,
                email,
                firstName,
                lastName
            }
        });

    } catch (err) {
        console.error('Error en signup:', err);
        res.status(500).json({ 
            error: 'Error registrando usuario',
            details: err.message
        });
    }
});

// ===== LOGIN / INICIO SESIÓN =====
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validaciones
        if (!email || !password) {
            return res.status(400).json({ 
                error: 'Email y contraseña requeridos' 
            });
        }

        // Buscar usuario por email
        const user = await dbGet(
            'SELECT id, username, email, password, firstName, lastName FROM users WHERE email = ?',
            [email]
        );

        if (!user) {
            return res.status(401).json({ 
                error: 'Email o contraseña incorrectos' 
            });
        }

        // Verificar contraseña
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({ 
                error: 'Email o contraseña incorrectos' 
            });
        }

        // Generar token JWT
        const token = jwt.sign(
            { id: user.id, email: user.email, username: user.username },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            success: true,
            message: '✅ Inicio de sesión exitoso',
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName
            }
        });

    } catch (err) {
        console.error('Error en login:', err);
        res.status(500).json({ 
            error: 'Error iniciando sesión',
            details: err.message
        });
    }
});

// ===== VALIDAR TOKEN =====
router.post('/verify', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ 
                error: 'Token requerido' 
            });
        }

        const decoded = jwt.verify(token, JWT_SECRET);

        // Obtener datos actualizados del usuario
        const user = await dbGet(
            'SELECT id, username, email, firstName, lastName FROM users WHERE id = ?',
            [decoded.id]
        );

        if (!user) {
            return res.status(401).json({ 
                error: 'Usuario no encontrado' 
            });
        }

        res.json({
            success: true,
            user,
            token
        });

    } catch (err) {
        console.error('Error validando token:', err);
        res.status(401).json({ 
            error: 'Token inválido o expirado' 
        });
    }
});

// ===== LOGOUT =====
router.post('/logout', (req, res) => {
    // En este caso, el logout se maneja en el frontend eliminando el token
    res.json({
        success: true,
        message: '✅ Sesión cerrada'
    });
});

// ===== OBTENER PERFIL =====
router.get('/profile', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ error: 'Token requerido' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await dbGet(
            'SELECT id, username, email, firstName, lastName, phone, location, profileImage, createdAt FROM users WHERE id = ?',
            [decoded.id]
        );

        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        res.json({ success: true, user });

    } catch (err) {
        res.status(401).json({ error: 'No autorizado' });
    }
});

// ===== ACTUALIZAR PERFIL =====
router.put('/profile', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ error: 'Token requerido' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const { firstName, lastName, phone, location } = req.body;

        await dbRun(
            `UPDATE users SET firstName = ?, lastName = ?, phone = ?, location = ?, updatedAt = CURRENT_TIMESTAMP
             WHERE id = ?`,
            [firstName, lastName, phone, location, decoded.id]
        );

        const user = await dbGet(
            'SELECT id, username, email, firstName, lastName, phone, location FROM users WHERE id = ?',
            [decoded.id]
        );

        res.json({ 
            success: true, 
            message: '✅ Perfil actualizado',
            user 
        });

    } catch (err) {
        res.status(500).json({ error: 'Error actualizando perfil' });
    }
});

module.exports = router;
