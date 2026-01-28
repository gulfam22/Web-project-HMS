const db = require('../db');

exports.getAllRooms = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM rooms ORDER BY room_number ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching rooms' });
    }
};

exports.createRoom = async (req, res) => {
    const { room_number, type, capacity, price } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO rooms (room_number, type, capacity, price) VALUES ($1, $2, $3, $4) RETURNING *',
            [room_number, type, capacity, price]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        if (err.code === '23505') { // Unique violation
            return res.status(400).json({ message: 'Room number already exists' });
        }
        res.status(500).json({ message: 'Error creating room' });
    }
};
