const Attendance = require('../models/attendanceModel');


// Mark or update attendance
exports.markAttendance = async (req, res) => {
try {
const { studentId, date, status } = req.body;
let attendance = await Attendance.findOne({ student: studentId, date });


if (attendance) {
attendance.status = status;
await attendance.save();
return res.json({ message: 'Attendance updated', attendance });
}


attendance = new Attendance({ student: studentId, date, status });
await attendance.save();
res.json({ message: 'Attendance marked', attendance });
} catch (error) {
res.status(500).json({ message: 'Error marking attendance', error });
}
};


// Get attendance by student
exports.getAttendanceByStudent = async (req, res) => {
try {
const records = await Attendance.find({ student: req.params.studentId }).populate('student');
res.json(records);
} catch (error) {
res.status(500).json({ message: 'Error fetching attendance', error });
}
};


// Get attendance by date
exports.getAttendanceByDate = async (req, res) => {
try {
const records = await Attendance.find({ date: req.params.date }).populate('student');
res.json(records);
} catch (error) {
res.status(500).json({ message: 'Error fetching attendance', error });
}
};