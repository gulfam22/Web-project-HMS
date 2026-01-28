const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student.controller');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.use(authMiddleware);
router.use(roleMiddleware(['student']));

router.get('/profile', studentController.getProfile);
router.put('/profile', studentController.updateProfile);
router.get('/fees', studentController.getFees);
router.get('/complaints', studentController.getComplaints);
router.post('/complaints', studentController.createComplaint);

module.exports = router;
