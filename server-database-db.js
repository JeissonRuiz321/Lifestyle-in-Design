// server/database/db.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

// Ruta de la base de datos (se crea automáticamente)
const DB_PATH = path.join(__dirname, '../../lifestyle.db');

// Crear conexión a la BD
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error('❌ Error conectando a BD:', err);
    } else {
        console.log('✅ Conectado a SQLite en:', DB_PATH);
        initializeDatabase();
    }
});

// Promisificar db.run para usar async/await
const dbRun = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function(err) {
            if (err) reject(err);
            else resolve(this);
        });
    });
};

// Promisificar db.get para usar async/await
const dbGet = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
};

// Promisificar db.all para usar async/await
const dbAll = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
};

// Inicializar tablas de la BD
function initializeDatabase() {
    // Tabla de usuarios
    const createUsersTable = `
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            firstName TEXT,
            lastName TEXT,
            phone TEXT,
            location TEXT,
            profileImage TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `;

    // Tabla de propiedades (casas)
    const createPropertiesTable = `
        CREATE TABLE IF NOT EXISTS properties (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER NOT NULL,
            title TEXT NOT NULL,
            description TEXT,
            city TEXT NOT NULL,
            address TEXT NOT NULL,
            price REAL NOT NULL,
            bedrooms INTEGER,
            bathrooms INTEGER,
            area REAL,
            imageUrl TEXT,
            featured BOOLEAN DEFAULT 0,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (userId) REFERENCES users(id)
        )
    `;

    // Tabla de contactos/consultas
    const createInquiriesTable = `
        CREATE TABLE IF NOT EXISTS inquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER,
            propertyId INTEGER,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            message TEXT,
            status TEXT DEFAULT 'pending',
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (userId) REFERENCES users(id),
            FOREIGN KEY (propertyId) REFERENCES properties(id)
        )
    `;

    // Tabla de favoritos
    const createFavoritesTable = `
        CREATE TABLE IF NOT EXISTS favorites (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER NOT NULL,
            propertyId INTEGER NOT NULL,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (userId) REFERENCES users(id),
            FOREIGN KEY (propertyId) REFERENCES properties(id),
            UNIQUE(userId, propertyId)
        )
    `;

    // Ejecutar creación de tablas
    db.serialize(() => {
        db.run(createUsersTable, (err) => {
            if (err) console.error('Error creando tabla users:', err);
            else console.log('✅ Tabla users lista');
        });

        db.run(createPropertiesTable, (err) => {
            if (err) console.error('Error creando tabla properties:', err);
            else console.log('✅ Tabla properties lista');
        });

        db.run(createInquiriesTable, (err) => {
            if (err) console.error('Error creando tabla inquiries:', err);
            else console.log('✅ Tabla inquiries lista');
        });

        db.run(createFavoritesTable, (err) => {
            if (err) console.error('Error creando tabla favorites:', err);
            else console.log('✅ Tabla favorites lista');
        });

        // Insertar datos de ejemplo si no existen
        insertSampleData();
    });
}

// Insertar datos de ejemplo
async function insertSampleData() {
    try {
        // Verificar si ya existen usuarios
        const count = await dbGet('SELECT COUNT(*) as count FROM users');
        
        if (count.count === 0) {
            // Hash de contraseña: "password123"
            const hashedPassword = await bcrypt.hash('password123', 10);

            await dbRun(
                `INSERT INTO users (username, email, password, firstName, lastName, location)
                 VALUES (?, ?, ?, ?, ?, ?)`,
                ['demousuario', 'demo@example.com', hashedPassword, 'Demo', 'Usuario', 'Bogotá, Colombia']
            );

            console.log('✅ Usuario de ejemplo creado');
            console.log('   Email: demo@example.com');
            console.log('   Password: password123');
        }
    } catch (err) {
        console.error('Error insertando datos de ejemplo:', err);
    }
}

// Exportar funciones
module.exports = {
    db,
    dbRun,
    dbGet,
    dbAll,
    DB_PATH
};
