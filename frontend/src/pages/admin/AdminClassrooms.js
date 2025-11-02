import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Grid,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import api from '../../api';

const AdminClassrooms = () => {
  const [classrooms, setClassrooms] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ title: '', grade_level: '', homeroom_teacher: '' });

  const loadClassrooms = async () => {
    const response = await api.get('admin/classrooms/');
    setClassrooms(response.data);
  };

  useEffect(() => {
    loadClassrooms();
    const loadTeachers = async () => {
      const users = await api.get('admin/users/');
      setTeachers(users.data.filter((user) => user.role === 'TEACHER'));
    };
    loadTeachers();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const payload = { ...form, grade_level: Number(form.grade_level), homeroom_teacher: form.homeroom_teacher || null };
      await api.post('admin/classrooms/', payload);
      setMessage('Klasė sukurta.');
      setForm({ title: '', grade_level: '', homeroom_teacher: '' });
      loadClassrooms();
    } catch (error) {
      setMessage('Nepavyko sukurti klasės.');
    }
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Klasės
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 3 }} component="form" onSubmit={handleSubmit}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Nauja klasė
            </Typography>
            {message && (
              <Alert severity={message.includes('sukurta') ? 'success' : 'error'} sx={{ mb: 2 }}>
                {message}
              </Alert>
            )}
            <TextField label="Raide" name="title" value={form.title} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Klasė" name="grade_level" type="number" value={form.grade_level} onChange={handleChange} fullWidth margin="normal" required />
            <TextField
              select
              label="Auklėtojas"
              name="homeroom_teacher"
              value={form.homeroom_teacher}
              onChange={handleChange}
              fullWidth
              margin="normal"
            >
              <MenuItem value="">Nepriskirta</MenuItem>
              {teachers.map((teacher) => (
                <MenuItem key={teacher.id} value={teacher.id}>
                  {teacher.first_name} {teacher.last_name}
                </MenuItem>
              ))}
            </TextField>
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Išsaugoti
            </Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Klasė</TableCell>
                  <TableCell>Auklėtojas</TableCell>
                  <TableCell>Mokinių skaičius</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {classrooms.map((classroom) => (
                  <TableRow key={classroom.id}>
                    <TableCell>
                      {classroom.grade_level}{classroom.title}
                    </TableCell>
                    <TableCell>{classroom.homeroom_teacher_name || "-"}</TableCell>
                    <TableCell>-</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminClassrooms;
