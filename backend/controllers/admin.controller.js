const User = require('../models/User');
const Student = require('../models/Student');
const Room = require('../models/Room');
const Mess = require('../models/Mess');
const Fee = require('../models/Fee');
const Staff = require('../models/Staff');
const bcrypt = require('bcryptjs');

// ========== ROOMS ==========
exports.getAllRooms = async (req, res) => {
    try {
        const rooms = await Room.find().lean();
        res.json(rooms);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching rooms' });
    }
};

exports.createRoom = async (req, res) => {
    try {
        const { roomNumber, capacity, type, status, rentPerMonth, description } = req.body;
        
        if (!roomNumber || !capacity || !rentPerMonth) {
            return res.status(400).json({ message: 'Room number, capacity, and rent required' });
        }

        const newRoom = new Room({
            roomNumber,
            capacity: Number(capacity),
            type: type || 'Double',
            status: status || 'Available',
            rentPerMonth: Number(rentPerMonth),
            description: description || '',
            occupants: []
        });

        await newRoom.save();
        res.status(201).json(newRoom);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error creating room: ' + err.message });
    }
};

exports.updateRoom = async (req, res) => {
    try {
        const { id } = req.params;
        const { roomNumber, capacity, type, status, rentPerMonth, description } = req.body;

        const room = await Room.findByIdAndUpdate(
            id,
            { 
                roomNumber, 
                capacity: Number(capacity),
                type: type || 'Double',
                status: status || 'Available',
                rentPerMonth: Number(rentPerMonth),
                description: description || ''
            },
            { new: true }
        );

        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }

        res.json(room);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error updating room' });
    }
};

exports.deleteRoom = async (req, res) => {
    try {
        const { id } = req.params;
        const room = await Room.findByIdAndDelete(id);

        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }

        res.json({ message: 'Room deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error deleting room' });
    }
};

// ========== STUDENTS/RESIDENTS ==========
exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().populate('room', 'roomNumber capacity type status rentPerMonth');
        
        // Format response to include room details
        const formatted = students.map(student => ({
            _id: student._id,
            name: student.name,
            email: student.email,
            rollNumber: student.rollNumber,
            phone: student.phone,
            batch: student.batch || student.year,
            department: student.department || student.course,
            course: student.course,
            year: student.year,
            guardianName: student.guardianName,
            guardianPhone: student.guardianPhone,
            messPlan: student.messPlan,
            roomNumber: student.room ? student.room.roomNumber : 'Unassigned',
            roomId: student.room ? student.room._id : null,
            room: student.room || null,
            totalFees: student.totalFees,
            pendingFees: student.pendingFees,
            feesPaidAmount: student.feesPaidAmount,
            feesPaid: student.feesPaid
        }));

        res.json(formatted);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching students' });
    }
};

exports.createStudent = async (req, res) => {
    try {
        const { name, rollNumber, email, phone, password, guardianName, guardianPhone, address, course, year, roomId, messPlan, totalFees } = req.body;

        // Validation
        if (!name || !rollNumber || !email || !phone || !guardianName || !guardianPhone || !course || !year || !password) {
            return res.status(400).json({ message: 'All required fields must be provided' });
        }

        // Check if student with email already exists
        const existingStudent = await Student.findOne({ email });
        if (existingStudent) {
            return res.status(400).json({ message: 'Student with this email already exists' });
        }

        // Check if rollNumber is unique
        const existingRoll = await Student.findOne({ rollNumber });
        if (existingRoll) {
            return res.status(400).json({ message: 'Student with this roll number already exists' });
        }

        // Check if user with email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User account with this email already exists' });
        }

        // Create student record
        const newStudent = new Student({
            name,
            rollNumber,
            email,
            phone,
            guardianName,
            guardianPhone,
            address: address || '',
            course,
            year,
            room: roomId || null,
            messPlan: messPlan || 'None',
            totalFees: totalFees || 0,
            pendingFees: totalFees || 0,
            feesPaidAmount: 0,
            feesPaid: false
        });

        const savedStudent = await newStudent.save();

        // Create user account for login
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: 'student'
        });

        await newUser.save();

        res.status(201).json({
            message: 'Student registered successfully',
            student: {
                _id: savedStudent._id,
                name: savedStudent.name,
                email: savedStudent.email,
                rollNumber: savedStudent.rollNumber,
                course: savedStudent.course,
                year: savedStudent.year,
                messPlan: savedStudent.messPlan
            }
        });
    } catch (err) {
        console.error('Error creating student:', err);
        res.status(500).json({ message: 'Error registering student: ' + err.message });
    }
};

exports.assignRoomToStudent = async (req, res) => {
    try {
        const { studentId } = req.params;
        const { roomId } = req.body;

        const student = await Student.findByIdAndUpdate(
            studentId,
            { room: roomId },
            { new: true }
        ).populate('room', 'roomNumber capacity type status rentPerMonth');

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error assigning room' });
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const { studentId } = req.params;
        const { batch, department, phone } = req.body;

        const student = await Student.findByIdAndUpdate(
            studentId,
            { batch, department, phone },
            { new: true }
        ).populate('userId', 'name email').populate('roomId', 'roomNumber');

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error updating student' });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const { studentId } = req.params;

        // Find student to get email
        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        // Delete student record
        await Student.findByIdAndDelete(studentId);

        // Delete associated user account
        await User.deleteOne({ email: student.email, role: 'student' });

        res.json({ message: 'Student and associated account deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error deleting student: ' + err.message });
    }
};

// ========== DASHBOARD STATS ==========
exports.getDashboardStats = async (req, res) => {
    try {
        const totalStudents = await User.countDocuments({ role: 'student' });
        const totalRooms = await Room.countDocuments();
        const occupiedRooms = await Student.countDocuments();
        const totalAdmins = await User.countDocuments({ role: 'admin' });

        res.json({
            totalStudents,
            totalRooms,
            occupiedRooms,
            totalAdmins,
            vacantRooms: totalRooms - occupiedRooms
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching stats' });
    }
};

// ========== MESS MANAGEMENT ==========
exports.getAllMess = async (req, res) => {
    try {
        const mess = await Mess.find().sort({ day: 1 }).lean();
        res.json(mess);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching mess menu' });
    }
};

exports.createMessMenu = async (req, res) => {
    try {
        const { day, breakfast, lunch, dinner } = req.body;
        
        if (!day || !breakfast || !lunch || !dinner) {
            return res.status(400).json({ message: 'All fields required' });
        }

        // Check if menu for this day already exists
        const existing = await Mess.findOne({ day });
        if (existing) {
            return res.status(400).json({ message: `Menu for ${day} already exists` });
        }

        const newMenu = new Mess({ day, breakfast, lunch, dinner });
        await newMenu.save();
        res.status(201).json(newMenu);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error creating mess menu' });
    }
};

exports.updateMessMenu = async (req, res) => {
    try {
        const { id } = req.params;
        const { breakfast, lunch, dinner } = req.body;

        const menu = await Mess.findByIdAndUpdate(
            id,
            { breakfast, lunch, dinner },
            { new: true }
        );

        if (!menu) {
            return res.status(404).json({ message: 'Menu not found' });
        }

        res.json(menu);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error updating menu' });
    }
};

exports.deleteMessMenu = async (req, res) => {
    try {
        const { id } = req.params;
        const menu = await Mess.findByIdAndDelete(id);

        if (!menu) {
            return res.status(404).json({ message: 'Menu not found' });
        }

        res.json({ message: 'Menu deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error deleting menu' });
    }
};

// ========== FEE MANAGEMENT ==========
exports.getAllFees = async (req, res) => {
    try {
        const fees = await Fee.find()
            .populate('studentId', 'name email')
            .lean();

        const formatted = fees.map(f => ({
            _id: f._id,
            studentId: f.studentId._id,
            studentName: f.studentId.name,
            studentEmail: f.studentId.email,
            amount: f.amount,
            dueDate: f.dueDate,
            paidDate: f.paidDate,
            status: f.status
        }));

        res.json(formatted);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching fees' });
    }
};

exports.createFee = async (req, res) => {
    try {
        const { studentId, amount, dueDate } = req.body;

        if (!studentId || !amount || !dueDate) {
            return res.status(400).json({ message: 'All fields required' });
        }

        const newFee = new Fee({
            studentId,
            amount,
            dueDate,
            status: 'pending'
        });

        await newFee.save();
        const populated = await Fee.findById(newFee._id).populate('studentId', 'name email');
        res.status(201).json(populated);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error creating fee' });
    }
};

exports.markFeeAsPaid = async (req, res) => {
    try {
        const { feeId } = req.params;

        const fee = await Fee.findByIdAndUpdate(
            feeId,
            { status: 'paid', paidDate: new Date() },
            { new: true }
        ).populate('studentId', 'name email');

        if (!fee) {
            return res.status(404).json({ message: 'Fee not found' });
        }

        res.json(fee);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error marking fee as paid' });
    }
};

exports.deleteFee = async (req, res) => {
    try {
        const { feeId } = req.params;
        const fee = await Fee.findByIdAndDelete(feeId);

        if (!fee) {
            return res.status(404).json({ message: 'Fee not found' });
        }

        res.json({ message: 'Fee deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error deleting fee' });
    }
};

// ========== STAFF MANAGEMENT ==========
exports.getAllStaff = async (req, res) => {
    try {
        const staff = await Staff.find().lean();
        // Transform response to match frontend expectations
        const formatted = staff.map(s => ({
            ...s,
            position: s.role, // Map role to position for frontend compatibility
            phone: s.contact  // Map contact to phone for frontend compatibility
        }));
        res.json(formatted);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching staff' });
    }
};

exports.createStaff = async (req, res) => {
    try {
        const { name, position, phone, email, salary, shift } = req.body;

        if (!name || !position) {
            return res.status(400).json({ message: 'Name and position required' });
        }

        const newStaff = new Staff({ 
            name, 
            role: position, // Map position to role field
            contact: phone, // Map phone to contact field
            email, 
            salary,
            shift: shift || 'Full'
        });
        await newStaff.save();
        
        // Return with frontend-compatible field names
        const response = newStaff.toObject();
        response.position = response.role;
        response.phone = response.contact;
        
        res.status(201).json(response);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error creating staff' });
    }
};

exports.updateStaff = async (req, res) => {
    try {
        const { staffId } = req.params;
        const { name, position, phone, email, salary, shift } = req.body;

        const staff = await Staff.findByIdAndUpdate(
            staffId,
            { 
                name, 
                role: position, // Map position to role field
                contact: phone, // Map phone to contact field
                email, 
                salary,
                shift: shift || 'Full'
            },
            { new: true }
        );

        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        // Return with frontend-compatible field names
        const response = staff.toObject();
        response.position = response.role;
        response.phone = response.contact;
        
        res.json(response);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error updating staff' });
    }
};

exports.deleteStaff = async (req, res) => {
    try {
        const { staffId } = req.params;
        const staff = await Staff.findByIdAndDelete(staffId);

        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        res.json({ message: 'Staff deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error deleting staff' });
    }
};
