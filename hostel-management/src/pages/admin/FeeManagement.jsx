import React, { useState, useEffect } from 'react';
import {
    Box, Typography, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Chip, Button, Dialog, DialogTitle,
    DialogContent, DialogActions, TextField, Grid, Alert, Tabs, Tab
} from '@mui/material';
import api from '../../services/api';

const FeeManagement = () => {
    const [fees, setFees] = useState([]);
    const [students, setStudents] = useState([]);
    const [open, setOpen] = useState(false);
    const [tabValue, setTabValue] = useState(0);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [currentFee, setCurrentFee] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [feesData, studentsData] = await Promise.all([
                api.get('/api/admin/fees').catch(() => []),
                api.get('/api/admin/students').catch(() => [])
            ]);
            setFees(Array.isArray(feesData) ? feesData : []);
            setStudents(Array.isArray(studentsData) ? studentsData : []);
            setError(null);
        } catch (error) {
            console.error('Error fetching data:', error);
            setError('Failed to load data');
        }
    };

    const handleOpen = (fee = null) => {
        if (fee) {
            setCurrentFee({ ...fee });
        } else {
            setCurrentFee({
                studentId: '',
                amount: '',
                dueDate: '',
                feeType: 'Hostel',
                status: 'Pending'
            });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setCurrentFee(null);
    };

    const handleSubmit = async () => {
        try {
            if (!currentFee.studentId || !currentFee.amount || !currentFee.dueDate) {
                setError('Please fill all required fields');
                return;
            }

            if (currentFee._id) {
                await api.put(`/api/admin/fees/${currentFee._id}`, currentFee);
                setSuccess('Fee updated successfully');
            } else {
                await api.post('/api/admin/fees', currentFee);
                setSuccess('Fee created successfully');
            }

            fetchData();
            handleClose();
            setTimeout(() => setSuccess(null), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Error saving fee');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this fee record?')) {
            try {
                await api.delete(`/api/admin/fees/${id}`);
                setSuccess('Fee deleted successfully');
                fetchData();
                setTimeout(() => setSuccess(null), 3000);
            } catch (error) {
                setError('Error deleting fee');
            }
        }
    };

    const handleMarkPaid = async (id) => {
        try {
            await api.post(`/api/admin/fees/${id}/mark-paid`, { paidDate: new Date().toISOString() });
            setSuccess('Fee marked as paid');
            fetchData();
            setTimeout(() => setSuccess(null), 3000);
        } catch (error) {
            setError('Error marking fee as paid');
        }
    };

    const getStudentName = (studentId) => {
        const student = students.find(s => s._id === studentId);
        return student ? student.name : 'Unknown';
    };

    const pendingFees = fees.filter(f => f.status !== 'Paid');
    const paidFees = fees.filter(f => f.status === 'Paid');

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Fee Management</Typography>
                <Button variant="contained" onClick={() => handleOpen()}>Add Fee</Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} sx={{ mb: 2 }}>
                <Tab label={`Pending (${pendingFees.length})`} />
                <Tab label={`Paid (${paidFees.length})`} />
            </Tabs>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                            <TableCell><strong>Student Name</strong></TableCell>
                            <TableCell><strong>Amount (PKR)</strong></TableCell>
                            <TableCell><strong>Due Date</strong></TableCell>
                            <TableCell><strong>Fee Type</strong></TableCell>
                            <TableCell><strong>Status</strong></TableCell>
                            <TableCell align="center"><strong>Actions</strong></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(tabValue === 0 ? pendingFees : paidFees).length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center">No fee records found.</TableCell>
                            </TableRow>
                        ) : (
                            (tabValue === 0 ? pendingFees : paidFees).map((fee) => (
                                <TableRow key={fee._id}>
                                    <TableCell>{getStudentName(fee.studentId)}</TableCell>
                                    <TableCell>PKR {fee.amount?.toLocaleString() || 0}</TableCell>
                                    <TableCell>{new Date(fee.dueDate).toLocaleDateString()}</TableCell>
                                    <TableCell>{fee.feeType}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={fee.status}
                                            color={fee.status === 'Paid' ? 'success' : 'warning'}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        {tabValue === 0 && (
                                            <>
                                                <Button
                                                    size="small"
                                                    color="success"
                                                    onClick={() => handleMarkPaid(fee._id)}
                                                    sx={{ mr: 1 }}
                                                >
                                                    Mark Paid
                                                </Button>
                                                <Button size="small" color="primary" onClick={() => handleOpen(fee)}>Edit</Button>
                                            </>
                                        )}
                                        <Button size="small" color="error" onClick={() => handleDelete(fee._id)}>Delete</Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>{currentFee?._id ? 'Edit Fee' : 'Add New Fee'}</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                select
                                fullWidth
                                label="Select Student"
                                value={currentFee?.studentId || ''}
                                onChange={(e) => setCurrentFee({ ...currentFee, studentId: e.target.value })}
                                SelectProps={{
                                    native: true,
                                }}
                                disabled={!!currentFee?._id}
                            >
                                <option value="">Choose a student</option>
                                {students.map(student => (
                                    <option key={student._id} value={student._id}>{student.name} ({student.rollNumber})</option>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Amount (PKR)"
                                type="number"
                                value={currentFee?.amount || ''}
                                onChange={(e) => setCurrentFee({ ...currentFee, amount: parseFloat(e.target.value) })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Due Date"
                                type="date"
                                value={currentFee?.dueDate ? new Date(currentFee.dueDate).toISOString().split('T')[0] : ''}
                                onChange={(e) => setCurrentFee({ ...currentFee, dueDate: e.target.value })}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                select
                                fullWidth
                                label="Fee Type"
                                value={currentFee?.feeType || 'Hostel'}
                                onChange={(e) => setCurrentFee({ ...currentFee, feeType: e.target.value })}
                                SelectProps={{
                                    native: true,
                                }}
                            >
                                <option value="Hostel">Hostel</option>
                                <option value="Mess">Mess</option>
                                <option value="Utilities">Utilities</option>
                                <option value="Other">Other</option>
                            </TextField>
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

export default FeeManagement;
