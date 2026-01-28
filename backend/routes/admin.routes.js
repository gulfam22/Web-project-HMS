const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.use(authMiddleware);
router.use(roleMiddleware(['admin']));

// Dashboard & Stats
router.get('/dashboard', adminController.getDashboardStats);

// Room Management
router.get('/rooms', adminController.getAllRooms);
router.post('/rooms', adminController.createRoom);
router.patch('/rooms/:id', adminController.updateRoom);
router.put('/rooms/:id', adminController.updateRoom);
router.delete('/rooms/:id', adminController.deleteRoom);

// Student/Residents Management
router.get('/students', adminController.getAllStudents);
router.post('/students', adminController.createStudent);
router.post('/students/:studentId/assign-room', adminController.assignRoomToStudent);
router.put('/students/:studentId', adminController.updateStudent);
router.delete('/students/:studentId', adminController.deleteStudent);

// Mess Management
router.get('/mess', adminController.getAllMess);
router.post('/mess', adminController.createMessMenu);
router.put('/mess/:id', adminController.updateMessMenu);
router.delete('/mess/:id', adminController.deleteMessMenu);

// Fee Management
router.get('/fees', adminController.getAllFees);
router.post('/fees', adminController.createFee);
router.put('/fees/:feeId/mark-paid', adminController.markFeeAsPaid);
router.delete('/fees/:feeId', adminController.deleteFee);

// Staff Management
router.get('/staff', adminController.getAllStaff);
router.post('/staff', adminController.createStaff);
router.put('/staff/:staffId', adminController.updateStaff);
router.delete('/staff/:staffId', adminController.deleteStaff);

module.exports = router;
