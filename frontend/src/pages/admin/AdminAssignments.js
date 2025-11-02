import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import api from '../../api';

const AdminAssignments = () => {
  const [teachers, setTeachers] = useState([]);
  const [classrooms, setClassrooms] = useState([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ teacher_id: '', subject: '', classroom_id: '' });

  useEffect(() => {
    const loadData = async () => {
      const users = await api.get('admin/users/');
      setTeachers(users.data.filter((user) => user.role === 'TEACHER'));
      const classes = await api.get('admin/classrooms/');
      setClassrooms(classes.data);
    };
    loadData();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const payload = { ...form, teacher_id: Number(form.teacher_id), classroom_id: Number(form.classroom_id) };
      const response = await api.post('admin/assign-teacher-subject/', payload);
      setMessage(response.data.sukurta ? 'Paskyrimas sukurtas.' : 'Paskyrimas jau egzistavo, informacija atnaujinta.');
    } catch (error) {
      setMessage('Nepavyko sukurti paskyrimo.');
    }
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Mokytojų paskyrimai
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: 3 }} component="form" onSubmit={handleSubmit}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Naujas paskyrimas
            </Typography>
            {message && (
              <Alert severity={message.includes('Nepavyko') ? 'error' : 'success'} sx={{ mb: 2 }}>
                {message}
              </Alert>
            )}
            <TextField
              select
              label="Mokytojas"
              name="teacher_id"
              value={form.teacher_id}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            >
              {teachers.map((teacher) => (
                <MenuItem key={teacher.id} value={teacher.id}>
                  {teacher.first_name} {teacher.last_name}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Dalykas"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              select
              label="Klasė"
              name="classroom_id"
              value={form.classroom_id}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            >
              {classrooms.map((classroom) => (
                <MenuItem key={classroom.id} value={classroom.id}>
                  {classroom.grade_level}{classroom.title}
                </MenuItem>
              ))}
            </TextField>
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Išsaugoti paskyrimą
            </Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="body1" color="text.secondary">
              Esami paskyrimai rodomi mokytojo aplinkoje. Norėdami peržiūrėti, naudokitės mokytojo paskyra.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminAssignments;
