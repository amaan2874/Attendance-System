const Student = require('../models/studentModel');


// Add a new student
exports.addStudent = async (req, res) => {
try {
const { name, rollNumber } = req.body;
const student = new Student({ name, rollNumber });
await student.save();
res.json(student);
} catch (error) {
res.status(500).json({ message: 'Error adding student', error });
}
};


// Delete a student
exports.deleteStudent = async (req, res) => {
try {
await Student.findByIdAndDelete(req.params.id);
res.json({ message: 'Student deleted' });
} catch (error) {
res.status(500).json({ message: 'Error deleting student', error });
}
};


// Get all students
exports.getStudents = async (req, res) => {
try {
const students = await Student.find();
res.json(students);
} catch (error) {
res.status(500).json({ message: 'Error fetching students', error });
}
};