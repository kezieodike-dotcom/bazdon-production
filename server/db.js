const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error connecting to SQLite database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initializeTables();
    }
});

function initializeTables() {
    db.serialize(() => {
        // Users Table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            email TEXT UNIQUE NOT NULL,
            name TEXT,
            role TEXT DEFAULT 'customer',
            password TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Services Table
        db.run(`CREATE TABLE IF NOT EXISTS services (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            category TEXT,
            base_price INTEGER,
            description TEXT,
            options JSON
        )`);

        // Orders Table
        db.run(`CREATE TABLE IF NOT EXISTS orders (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            service_id TEXT NOT NULL,
            title TEXT,
            amount INTEGER NOT NULL,
            customization JSON,
            status TEXT DEFAULT 'PENDING_PAYMENT',
            tracking JSON,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id),
            FOREIGN KEY (service_id) REFERENCES services (id)
        )`);

        console.log("Core tables initialized.");
        seedServices();
    });
}

function seedServices() {
    // Quick seed logic to populate the exact same data from the frontend mock
    db.get('SELECT COUNT(*) as count FROM services', (err, row) => {
        if (!err && row.count === 0) {
            const stmt = db.prepare('INSERT INTO services (id, title, category, base_price, description, options) VALUES (?, ?, ?, ?, ?, ?)');

            const services = [
                {
                    id: "srv_cards_1",
                    title: "Premium Business Cards",
                    category: "Print",
                    base_price: 150,
                    description: "High-quality, thick cardstock business cards that make a lasting impression.",
                    options: JSON.stringify({
                        sizes: [
                            { id: "standard", name: "Standard (3.5 x 2)", price: 0 },
                            { id: "square", name: "Square (2.5 x 2.5)", price: 20 },
                            { id: "moo", name: "MOO Size (3.3 x 2.16)", price: 30 }
                        ],
                        materials: [
                            { id: "matte", name: "Soft Touch Matte", price: 0 },
                            { id: "gloss", name: "High Gloss", price: 0 },
                            { id: "cotton", name: "100% Recycled Cotton", price: 50 },
                            { id: "plastic", name: "Frosted Plastic", price: 100 }
                        ],
                        finishes: [
                            { id: "standard", name: "Standard Print", price: 0 },
                            { id: "foil_gold", name: "Gold Foil Stamping", price: 120 },
                            { id: "foil_silver", name: "Silver Foil Stamping", price: 120 },
                            { id: "spot_uv", name: "Raised Spot UV", price: 80 }
                        ]
                    })
                },
                {
                    id: "srv_uniforms_1",
                    title: "Corporate Polo Shirts",
                    category: "Apparel",
                    base_price: 25,
                    description: "Durable, breathable polo shirts featuring high-precision embroidery of your logo.",
                    options: JSON.stringify({
                        sizes: [
                            { id: "s", name: "Small", price: 0 },
                            { id: "m", name: "Medium", price: 0 },
                            { id: "l", name: "Large", price: 0 },
                            { id: "xl", name: "X-Large", price: 5 }
                        ],
                        materials: [
                            { id: "cotton", name: "100% Cotton", price: 0 },
                            { id: "blend", name: "Poly-Cotton Blend", price: -5 }
                        ],
                        finishes: [
                            { id: "embroidery_front", name: "Left Chest Embroidery", price: 0 },
                            { id: "embroidery_both", name: "Left Chest + Back Embroidery", price: 15 }
                        ]
                    })
                }
            ];

            services.forEach(s => {
                stmt.run(s.id, s.title, s.category, s.base_price, s.description, s.options);
            });
            stmt.finalize();
            console.log("Services seeded.");
        }
    });
}

module.exports = db;
