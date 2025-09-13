const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');


router.post('/mark', attendanceController.markAttendance);
router.get('/student/:studentId', attendanceController.getAttendanceByStudent);
router.get('/date/:date', attendanceController.getAttendanceByDate);


module.exports = router;