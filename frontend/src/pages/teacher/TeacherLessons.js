import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Typography,
  Alert,
} from '@mui/material';
import api from '../../api';

const TeacherLessons = () => {
  const [lessons, setLessons] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({
    assignment: '',
    date: '',
    start_time: '',
    end_time: '',
    topic: '',
    homework: '',
    notes: '',
  });
  const [message, setMessage] = useState('');

  const loadLessons = async () => {
    const response = await api.get('teacher/lessons/');
    setLessons(response.data);
  };

  useEffect(() => {
    loadLessons();
    const loadAssignments = async () => {
      const { data } = await api.get('teacher/assignments/');
      setAssignments(data);
    };
    loadAssignments();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const payload = { ...form, assignment: Number(form.assignment) };
      await api.post('teacher/lessons/', payload);
      setForm({ assignment: '', date: '', start_time: '', end_time: '', topic: '', homework: '', notes: '' });
      setMessage('Pamoka sėkmingai sukurta.');
      loadLessons();
    } catch (error) {
      setMessage('Nepavyko sukurti pamokos. Patikrinkite duomenis.');
    }
  };

  if (!lessons) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Pamokų kūrimas
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 3 }} component="form" onSubmit={handleSubmit}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Nauja pamoka
            </Typography>
            {message && (
              <Alert severity={message.includes('sėkmingai') ? 'success' : 'error'} sx={{ mb: 2 }}>
                {message}
              </Alert>
            )}
            <TextField
              select
              label="Paskyrimas"
              name="assignment"
              value={form.assignment}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            >
              {assignments.map((assignment) => (
                <MenuItem key={assignment.id} value={assignment.id}>
                  {assignment.subject.name} • {assignment.classroom.grade_level}{assignment.classroom.title}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Data"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <TextField
              label="Pradžia"
              name="start_time"
              type="time"
              value={form.start_time}
              onChange={handleChange}
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <TextField
              label="Pabaiga"
              name="end_time"
              type="time"
              value={form.end_time}
              onChange={handleChange}
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <TextField
              label="Tema"
              name="topic"
              value={form.topic}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Namų darbai"
              name="homework"
              value={form.homework}
              onChange={handleChange}
              fullWidth
              margin="normal"
              multiline
              minRows={3}
            />
            <TextField
              label="Pastabos"
              name="notes"
              value={form.notes}
              onChange={handleChange}
              fullWidth
              margin="normal"
              multiline
              minRows={2}
            />
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Išsaugoti pamoką
            </Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Suplanuotos pamokos
            </Typography>
            {lessons.map((lesson) => (
              <Box
                key={lesson.id}
                sx={{ borderBottom: '1px solid #e2e8f0', py: 2, display: 'flex', flexDirection: 'column' }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {lesson.subject} • {new Date(lesson.date).toLocaleDateString('lt-LT')}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {lesson.classroom} | {lesson.start_time}–{lesson.end_time} | {lesson.topic}
                </Typography>
                {lesson.homework && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Namų darbai: {lesson.homework}
                  </Typography>
                )}
                {lesson.notes && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Pastabos: {lesson.notes}
                  </Typography>
                )}
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TeacherLessons;
