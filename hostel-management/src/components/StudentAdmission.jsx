import React, { useState, useEffect } from 'react';
import {
    Box, Button, TextField, Typography, Grid, Paper, MenuItem,
    FormControl, InputLabel, Select
} from '@mui/material';
import axios from 'axios';

const StudentAdmission = () => {
    const [student, setStudent] = useState({
        name: '',
        rollNumber: '',
        email: '',
        phone: '',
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

    useEffect(() => {
        fetchRooms();
    }, []);

    useEffect(() => {
        calculateFees();
    }, [student.messPlan, student.roomId]);

    const fetchRooms = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/rooms');
            setRooms(response.data.filter(r => r.status === 'Available'));
        } catch (error) {
            console.error('Error fetching rooms:', error);
        }
    };

    const calculateFees = () => {
        let messCharges = 0;
        switch (student.messPlan) {
            case 'Basic': messCharges = 2000; break;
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
        try {
            await axios.post('http://localhost:5000/api/students', student);
            alert('Student Registered Successfully!');
            // Reset form or redirect
            setStudent({
                name: '', rollNumber: '', email: '', phone: '',
                guardianName: '', guardianPhone: '', address: '',
                course: '', year: '', roomId: '', messPlan: 'None',
                totalFees: 0
            });
        } catch (error) {
            alert(error.response?.data?.message || 'Error registering student');
        }
    };

    return (
        <Paper sx={{ p: 4, maxWidth: 800, mx: 'auto', mt: 4 }}>
            <Typography variant="h4" gutterBottom>Student Admission</Typography>
            <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Full Name" name="name" value={student.name} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Roll Number" name="rollNumber" value={student.rollNumber} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Email" type="email" name="email" value={student.email} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Phone" name="phone" value={student.phone} onChange={handleChange} />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Guardian Name" name="guardianName" value={student.guardianName} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth required label="Guardian Phone" name="guardianPhone" value={student.guardianPhone} onChange={handleChange} />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth required>
                            <InputLabel>Assign Room</InputLabel>
                            <Select name="roomId" value={student.roomId} label="Assign Room" onChange={handleChange}>
                                {rooms.map(room => (
                                    <MenuItem key={room._id} value={room._id}>
                                        Room {room.roomNumber} ({room.type}) - ₹{room.rentPerMonth}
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
                                <MenuItem value="Basic">Basic (₹2000/mo)</MenuItem>
                                <MenuItem value="Standard">Standard (₹3000/mo)</MenuItem>
                                <MenuItem value="Premium">Premium (₹4000/mo)</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12}>
                        <TextField fullWidth multiline rows={2} label="Address" name="address" value={student.address} onChange={handleChange} />
                    </Grid>

                    <Grid item xs={12}>
                        <Typography variant="h6" color="primary">
                            Total Monthly Fees: ₹{student.totalFees}
                        </Typography>
                    </Grid>

                    <Grid item xs={12}>
                        <Button type="submit" variant="contained" size="large" fullWidth>
                            Register Student
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </Paper>
    );
};

export default StudentAdmission;
