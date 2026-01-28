const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Student = require('./models/Student');
const Room = require('./models/Room');

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Student.deleteMany({});
        await Room.deleteMany({});
        console.log('Cleared existing data');

        // Create rooms
        const rooms = await Room.insertMany([
            { roomNumber: '101', capacity: 2, occupants: 1, floor: 1, building: 'A' },
            { roomNumber: '102', capacity: 2, occupants: 2, floor: 1, building: 'A' },
            { roomNumber: '201', capacity: 2, occupants: 1, floor: 2, building: 'A' },
            { roomNumber: '202', capacity: 2, occupants: 0, floor: 2, building: 'A' },
            { roomNumber: '204', capacity: 2, occupants: 1, floor: 2, building: 'A' },
            { roomNumber: '301', capacity: 2, occupants: 2, floor: 3, building: 'B' },
        ]);
        console.log('Created rooms:', rooms.length);

        // Create admin user
        const adminPassword = await bcrypt.hash('admin@123', 10);
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@hostel.com',
            password: adminPassword,
            role: 'admin'
        });
        console.log('Created admin user:', admin.email);

        // Create student users
        const studentPassword = await bcrypt.hash('student@123', 10);
        const students = await User.insertMany([
            {
                name: 'Rajesh Kumar',
                email: 'rajesh.kumar@student.com',
                password: studentPassword,
                role: 'student'
            },
            {
                name: 'Priya Sharma',
                email: 'priya.sharma@student.com',
                password: studentPassword,
                role: 'student'
            },
            {
                name: 'Amit Patel',
                email: 'amit.patel@student.com',
                password: studentPassword,
                role: 'student'
            },
            {
                name: 'Neha Singh',
                email: 'neha.singh@student.com',
                password: studentPassword,
                role: 'student'
            }
        ]);
        console.log('Created students:', students.length);

        // Create student profiles
        const studentProfiles = await Student.insertMany([
            {
                userId: students[0]._id,
                batch: '2024',
                department: 'Computer Science',
                phone: '9876543210',
                roomId: rooms[4]._id
            },
            {
                userId: students[1]._id,
                batch: '2024',
                department: 'Electronics',
                phone: '9876543211',
                roomId: rooms[2]._id
            },
            {
                userId: students[2]._id,
                batch: '2023',
                department: 'Mechanical',
                phone: '9876543212',
                roomId: rooms[1]._id
            },
            {
                userId: students[3]._id,
                batch: '2023',
                department: 'Civil',
                phone: '9876543213',
                roomId: rooms[5]._id
            }
        ]);
        console.log('Created student profiles:', studentProfiles.length);

        console.log('\n✅ Database seeding completed successfully!');
        console.log('\nTest Credentials:');
        console.log('Admin:');
        console.log('  Email: admin@hostel.com');
        console.log('  Password: admin@123');
        console.log('\nStudent Examples:');
        console.log('  Email: rajesh.kumar@student.com');
        console.log('  Password: student@123');
        console.log('  Name: Rajesh Kumar');
        console.log('\n  Email: priya.sharma@student.com');
        console.log('  Password: student@123');
        console.log('  Name: Priya Sharma');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
