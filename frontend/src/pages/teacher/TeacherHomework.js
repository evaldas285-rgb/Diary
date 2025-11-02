import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import api from '../../api';

const TeacherHomework = () => {
  const [lessons, setLessons] = useState([]);
  const [homework, setHomework] = useState(null);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ lesson: '', description: '', due_date: '' });

  useEffect(() => {
    const loadInitial = async () => {
      const lessonsResponse = await api.get('teacher/lessons/');
      setLessons(lessonsResponse.data);
      const homeworkResponse = await api.get('teacher/homework/');
      setHomework(homeworkResponse.data);
    };
    loadInitial();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const payload = { ...form, lesson: Number(form.lesson) };
      await api.post('teacher/homework/', payload);
      setMessage('Namų darbai išsaugoti.');
      setForm({ lesson: '', description: '', due_date: '' });
      const homeworkResponse = await api.get('teacher/homework/');
      setHomework(homeworkResponse.data);
    } catch (error) {
      setMessage('Nepavyko išsaugoti namų darbų.');
    }
  };

  if (!homework) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Namų darbai
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 3 }} component="form" onSubmit={handleSubmit}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Nauji namų darbai
            </Typography>
            {message && (
              <Alert severity={message.includes('išsaugoti') ? 'success' : 'error'} sx={{ mb: 2 }}>
                {message}
              </Alert>
            )}
            <TextField
              select
              label="Pamoka"
              name="lesson"
              value={form.lesson}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            >
              {lessons.map((lesson) => (
                <MenuItem key={lesson.id} value={lesson.id}>
                  {lesson.subject} • {lesson.date}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Aprašymas"
              name="description"
              value={form.description}
              onChange={handleChange}
              fullWidth
              margin="normal"
              multiline
              minRows={3}
              required
            />
            <TextField
              label="Terminas"
              name="due_date"
              type="date"
              value={form.due_date}
              onChange={handleChange}
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Išsaugoti
            </Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Suplanuoti namų darbai
            </Typography>
            {homework.map((item) => (
              <Box key={item.id} sx={{ borderBottom: '1px solid #e2e8f0', py: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {item.lesson.subject} • iki {new Date(item.due_date).toLocaleDateString('lt-LT')}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.lesson.classroom} | {item.lesson.topic}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {item.description}
                </Typography>
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TeacherHomework;
