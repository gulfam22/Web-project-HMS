import React, { useState, useEffect } from 'react';
import {
    Box, Typography, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Button, Dialog, DialogTitle,
    DialogContent, DialogActions, TextField, Select, MenuItem,
    FormControl, InputLabel, Grid, Alert
} from '@mui/material';
import api from '../../services/api';

const StaffManagement = () => {
    const [staff, setStaff] = useState([]);
    const [open, setOpen] = useState(false);
    const [currentStaff, setCurrentStaff] = useState(null);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    useEffect(() => {
        fetchStaff();
    }, []);

    const fetchStaff = async () => {
        try {
            const data = await api.get('/api/admin/staff');
            setStaff(Array.isArray(data) ? data : []);
            setError(null);
        } catch (error) {
            console.error('Error fetching staff:', error);
            setError('Failed to load staff');
        }
    };

    const handleOpen = (member = null) => {
        if (member) {
            setCurrentStaff({ ...member });
        } else {
            setCurrentStaff({
                name: '',
                position: 'Warden',
                phone: '',
                email: '',
                salary: 0
            });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setCurrentStaff(null);
    };

    const handleSubmit = async () => {
        try {
            if (!currentStaff.name || !currentStaff.position) {
                setError('Name and position are required');
                return;
            }

            if (currentStaff._id) {
                await api.put(`/api/admin/staff/${currentStaff._id}`, currentStaff);
                setSuccess('Staff updated successfully');
            } else {
                await api.post('/api/admin/staff', currentStaff);
                setSuccess('Staff added successfully');
            }

            fetchStaff();
            handleClose();
            setTimeout(() => setSuccess(null), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Error saving staff');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this staff member?')) {
            try {
                await api.delete(`/api/admin/staff/${id}`);
                setSuccess('Staff deleted successfully');
                fetchStaff();
                setTimeout(() => setSuccess(null), 3000);
            } catch (error) {
                setError('Error deleting staff');
            }
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Staff Management</Typography>
                <Button variant="contained" onClick={() => handleOpen()}>Add Staff</Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                            <TableCell><strong>Name</strong></TableCell>
                            <TableCell><strong>Position</strong></TableCell>
                            <TableCell><strong>Phone</strong></TableCell>
                            <TableCell><strong>Email</strong></TableCell>
                            <TableCell><strong>Salary (PKR)</strong></TableCell>
                            <TableCell align="center"><strong>Actions</strong></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {staff.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center">No staff members added yet</TableCell>
                            </TableRow>
                        ) : (
                            staff.map((member) => (
                                <TableRow key={member._id}>
                                    <TableCell>{member.name}</TableCell>
                                    <TableCell>{member.position}</TableCell>
                                    <TableCell>{member.phone || '-'}</TableCell>
                                    <TableCell>{member.email || '-'}</TableCell>
                                    <TableCell>PKR {member.salary?.toLocaleString() || 0}</TableCell>
                                    <TableCell align="center">
                                        <Button size="small" color="primary" onClick={() => handleOpen(member)}>Edit</Button>
                                        <Button size="small" color="error" onClick={() => handleDelete(member._id)}>Delete</Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>{currentStaff?._id ? 'Edit Staff' : 'Add New Staff'}</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                autoFocus
                                fullWidth
                                label="Name"
                                value={currentStaff?.name || ''}
                                onChange={(e) => setCurrentStaff({ ...currentStaff, name: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel>Position</InputLabel>
                                <Select
                                    value={currentStaff?.position || 'Warden'}
                                    label="Position"
                                    onChange={(e) => setCurrentStaff({ ...currentStaff, position: e.target.value })}
                                >
                                    <MenuItem value="Warden">Warden</MenuItem>
                                    <MenuItem value="Cook">Cook</MenuItem>
                                    <MenuItem value="Cleaner">Cleaner</MenuItem>
                                    <MenuItem value="Security">Security</MenuItem>
                                    <MenuItem value="Manager">Manager</MenuItem>
                                    <MenuItem value="Other">Other</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Phone"
                                value={currentStaff?.phone || ''}
                                onChange={(e) => setCurrentStaff({ ...currentStaff, phone: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Email"
                                type="email"
                                value={currentStaff?.email || ''}
                                onChange={(e) => setCurrentStaff({ ...currentStaff, email: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Salary (PKR)"
                                type="number"
                                value={currentStaff?.salary || 0}
                                onChange={(e) => setCurrentStaff({ ...currentStaff, salary: parseFloat(e.target.value) })}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained" color="primary">Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default StaffManagement;
