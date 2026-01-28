const express = require('express');
const router = express.Router();
const roomController = require('../controllers/room.controller');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.use(authMiddleware);

// Public or Protected routes
router.get('/', roomController.getAllRooms);

// Admin only routes
router.post('/', roleMiddleware(['admin']), roomController.createRoom);

module.exports = router;
