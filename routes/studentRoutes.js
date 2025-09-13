const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');


router.post('/add', studentController.addStudent);
router.delete('/delete/:id', studentController.deleteStudent);
router.get('/', studentController.getStudents);


module.exports = router;