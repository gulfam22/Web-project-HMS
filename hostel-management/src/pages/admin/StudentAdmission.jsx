import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box, Button, TextField, Typography, Grid, Paper, MenuItem,
    FormControl, InputLabel, Select, Alert
} from '@mui/material';
import api from '../../services/api';

const StudentAdmission = () => {
    const navigate = useNavigate();
    const [student, setStudent] = useState({
        name: '',
        rollNumber: '',
        email: '',
        phone: '',
        password: '',
        guardianName: '',
        guardianPhone: '',
        address: '',
        course: '',
        year: '',
        roomId: '',
        messPlan: 'None',
        totalFees: 0
    });
    const [rooms, setRooms] = useState([]);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    useEffect(() => {
        fetchRooms();
    }, []);

    useEffect(() => {
        calculateFees();
        // eslint-disable-next-line
    }, [student.messPlan, student.roomId]);

    const fetchRooms = async () => {
        try {
            const data = await api.get('/api/rooms');
            setRooms(data.filter(r => r.status === 'Available'));
        } catch (error) {
            console.error('Error fetching rooms:', error);
        }
    };

    const calculateFees = () => {
        let messCharges = 0;
        switch (student.messPlan) {
            case 'Basic': messCharges = 5000; break;
            case 'Standard': messCharges = 3000; break;
            case 'Premium': messCharges = 4000; break;
            default: messCharges = 0;
        }

        let roomRent = 0;
        if (student.roomId) {
            const selectedRoom = rooms.find(r => r._id === student.roomId);
            if (selectedRoom) roomRent = selectedRoom.rentPerMonth;
        }

        setStudent(prev => ({
            ...prev,
            totalFees: messCharges + roomRent
        }));
    };

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        
        // Validation
        if (!student.name || !student.rollNumber || !student.email || !student.phone || 
            !student.guardianName || !student.guardianPhone || !student.course || !student.year || !student.password) {
            setError('All fields including password are required');
            return;
        }

        if (student.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        try {
            // Prepare data - exclude roomId if empty
            const submitData = {
                name: student.name,
                rollNumber: student.rollNumber,
                email: student.email,
                phone: student.phone,
                password: student.password,
                guardianName: student.guardianName,
                guardianPhone: student.guardianPhone,
                address: student.address,
                course: student.course,
                year: student.year,
                messPlan: student.messPlan,
                totalFees: student.totalFees
            };

            // Only add roomId if one is selected
            if (student.roomId) {
                submitData.roomId = student.roomId;
            }

            await api.post('/api/admin/students', submitData);
            setSuccess('Student Registered Successfully!');
            setStudent({
                name: '', rollNumber: '', email: '', phone: '', password: '',
                guardianName: '', guardianPhone: '', address: '',
                course: '', year: '', roomId: '', messPlan: 'None',
                totalFees: 0
            });
            setTimeout(() => navigate('/admin/residents'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Error registering student');
        }
    };

    return (
        <Paper sx={{ p: 4, maxWidth: 900, mx: 'auto', mt: 4, borderRadius: 2, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1f2937', mb: 3 }}>Student Admission</Typography>
            
            {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 1 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2, borderRadius: 1 }}>{success}</Alert>}
            
            <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                    {/* Basic Information Section */}
                    <Grid item xs={12}>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: '#374151', mb: 2 }}>Basic Information</Typography>
                    </Grid>
                    
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Full Name" name="name" value={student.name} onChange={handleChange} variant="outlined" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Roll Number" name="rollNumber" value={student.rollNumber} onChange={handleChange} variant="outlined" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Email Address" type="email" name="email" value={student.email} onChange={handleChange} variant="outlined" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Password" type="password" name="password" value={student.password} onChange={handleChange} placeholder="Min 6 characters" variant="outlined" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Phone Number" name="phone" value={student.phone} onChange={handleChange} variant="outlined" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="Address" name="address" value={student.address} onChange={handleChange} placeholder="Student address (optional)" variant="outlined" />
                    </Grid>

                    {/* Academic Information Section */}
                    <Grid item xs={12}>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: '#374151', mb: 2 }}>Academic Information</Typography>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth required>
                            <InputLabel>Course</InputLabel>
                            <Select name="course" value={student.course} label="Course" onChange={handleChange}>
                                <MenuItem value="BCS">Bachelor of Computer Science</MenuItem>
                                <MenuItem value="BEE">Bachelor of Electrical Engineering</MenuItem>
                                <MenuItem value="BCE">Bachelor of Civil Engineering</MenuItem>
                                <MenuItem value="BSE">Bachelor of Software Engineering</MenuItem>
                                <MenuItem value="Other">Other</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth required>
                            <InputLabel>Year/Batch</InputLabel>
                            <Select name="year" value={student.year} label="Year/Batch" onChange={handleChange}>
                                <MenuItem value="1st">1st Year</MenuItem>
                                <MenuItem value="2nd">2nd Year</MenuItem>
                                <MenuItem value="3rd">3rd Year</MenuItem>
                                <MenuItem value="4th">4th Year</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* Guardian Information Section */}
                    <Grid item xs={12}>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: '#374151', mb: 2 }}>Guardian Information</Typography>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Guardian Name" name="guardianName" value={student.guardianName} onChange={handleChange} variant="outlined" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Guardian Phone" name="guardianPhone" value={student.guardianPhone} onChange={handleChange} variant="outlined" />
                    </Grid>

                    {/* Hostel & Mess Section */}
                    <Grid item xs={12}>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: '#374151', mb: 2 }}>Hostel & Mess Assignment</Typography>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                            <InputLabel>Assign Room (Optional)</InputLabel>
                            <Select name="roomId" value={student.roomId} label="Assign Room (Optional)" onChange={handleChange}>
                                <MenuItem value="">No Room</MenuItem>
                                {rooms.map(room => (
                                    <MenuItem key={room._id} value={room._id}>
                                        Room {room.roomNumber} ({room.type}) - PKR {room.rentPerMonth?.toLocaleString()}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                            <InputLabel>Mess Plan</InputLabel>
                            <Select name="messPlan" value={student.messPlan} label="Mess Plan" onChange={handleChange}>
                                <MenuItem value="None">None</MenuItem>
                                <MenuItem value="Basic">Basic (PKR 5,000/mo)</MenuItem>
                                <MenuItem value="Standard">Standard (PKR 3,000/mo)</MenuItem>
                                <MenuItem value="Premium">Premium (PKR 4,000/mo)</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12}>
                        <Box sx={{ p: 3, backgroundColor: '#f0f9ff', borderRadius: 2, border: '1px solid #bfdbfe' }}>
                            <Typography variant="h6" sx={{ color: '#1e40af', fontWeight: 'bold' }}>
                                Total Monthly Fees
                            </Typography>
                            <Typography variant="h5" sx={{ color: '#1e3a8a', fontWeight: 'bold', mt: 1 }}>
                                PKR {student.totalFees.toLocaleString()}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#1e40af', display: 'block', mt: 1 }}>
                                {student.messPlan !== 'None' ? `Mess (${student.messPlan}): Included` : 'No mess plan selected'}
                            </Typography>
                        </Box>
                    </Grid>

                    <Grid item xs={12}>
                        <Button type="submit" variant="contained" size="large" fullWidth sx={{ 
                            py: 1.5, 
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
                            borderRadius: 2,
                            '&:hover': {
                                background: 'linear-gradient(135deg, #4338ca 0%, #2563eb 100%)',
                                boxShadow: '0 8px 16px rgba(79, 70, 229, 0.3)'
                            }
                        }}>
                            REGISTER STUDENT
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </Paper>
    );
};

export default StudentAdmission;
