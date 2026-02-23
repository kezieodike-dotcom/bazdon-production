const express = require('express');
const cors = require('cors');
const db = require('./db.js');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'bazdon-super-secret-key';

// Utility for creating UUIDs easily
const generateId = () => Math.random().toString(36).substring(2, 15);


// --- AUTH ROUTES ---
app.post('/api/auth/register', (req, res) => {
    const { email, name, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const id = `usr_${generateId()}`;
    db.run(`INSERT INTO users (id, email, name, password) VALUES (?, ?, ?, ?)`, [id, email, name, password], function (err) {
        if (err) return res.status(500).json({ error: 'Email already exists or DB error' });

        const token = jwt.sign({ id, email, role: 'customer' }, JWT_SECRET);
        res.json({ token, user: { id, email, name, role: 'customer' } });
    });
});

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    db.get(`SELECT * FROM users WHERE email = ? AND password = ?`, [email, password], (err, user) => {
        if (err || !user) return res.status(401).json({ error: 'Invalid credentials' });

        const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
        res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
    });
});


// --- SERVICES ROUTES ---
app.get('/api/services', (req, res) => {
    db.all(`SELECT * FROM services`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });

        // Parse options back to object
        const formatted = rows.map(r => ({
            ...r,
            options: JSON.parse(r.options)
        }));
        res.json(formatted);
    });
});


// --- ORDERS ROUTES ---
app.post('/api/orders/create', (req, res) => {
    const { userId, serviceId, title, amount, customization } = req.body;
    if (!userId || !serviceId || !amount) return res.status(400).json({ error: 'Missing core order fields' });

    const id = `ORD-${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`;
    const initialTracking = JSON.stringify([
        { stage: "Order Placed", updatedAt: new Date().toISOString() }
    ]);

    db.run(
        `INSERT INTO orders (id, user_id, service_id, title, amount, customization, tracking) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, userId, serviceId, title, amount, JSON.stringify(customization), initialTracking],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });

            db.get(`SELECT * FROM orders WHERE id = ?`, [id], (e, order) => {
                res.json({ ...order, customization: JSON.parse(order.customization), tracking: JSON.parse(order.tracking) });
            });
        }
    );
});

app.get('/api/orders', (req, res) => {
    // Basic auth check bypass for dev speed, pulling all orders for the dashboard
    db.all(`SELECT * FROM orders ORDER BY created_at DESC`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        const orders = rows.map(r => ({
            ...r,
            customization: JSON.parse(r.customization),
            tracking: r.tracking ? JSON.parse(r.tracking) : []
        }));
        res.json(orders);
    });
});

app.get('/api/orders/:id', (req, res) => {
    db.get(`SELECT * FROM orders WHERE id = ?`, [req.params.id], (err, order) => {
        if (err || !order) return res.status(404).json({ error: 'Order not found' });
        res.json({
            ...order,
            customization: JSON.parse(order.customization),
            tracking: order.tracking ? JSON.parse(order.tracking) : []
        });
    });
});

app.put('/api/orders/:id/status', (req, res) => {
    const { status } = req.body;
    const orderId = req.params.id;

    // Fetch existing order to update tracking
    db.get(`SELECT tracking FROM orders WHERE id = ?`, [orderId], (err, order) => {
        if (err || !order) return res.status(404).json({ error: 'Order not found' });

        let tracking = order.tracking ? JSON.parse(order.tracking) : [];
        tracking.push({ stage: status.replace(/_/g, ' '), updatedAt: new Date().toISOString() });

        db.run(`UPDATE orders SET status = ?, tracking = ? WHERE id = ?`, [status, JSON.stringify(tracking), orderId], function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, status, tracking });
        });
    });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`BAZDON Backend Server running on port ${PORT}`);
});
