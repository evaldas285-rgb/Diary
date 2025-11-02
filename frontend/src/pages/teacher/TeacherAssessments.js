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

const TeacherAssessments = () => {
  const [assignments, setAssignments] = useState([]);
  const [assessments, setAssessments] = useState(null);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ assignment: '', title: '', description: '', date: '' });

  useEffect(() => {
    const loadInitial = async () => {
      const assignmentsResponse = await api.get('teacher/assignments/');
      setAssignments(assignmentsResponse.data);
      const assessmentsResponse = await api.get('teacher/assessments/');
      setAssessments(assessmentsResponse.data);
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
      const payload = { ...form, assignment: Number(form.assignment) };
      await api.post('teacher/assessments/', payload);
      setMessage('Atsiskaitymas išsaugotas.');
      setForm({ assignment: '', title: '', description: '', date: '' });
      const assessmentsResponse = await api.get('teacher/assessments/');
      setAssessments(assessmentsResponse.data);
    } catch (error) {
      setMessage('Nepavyko išsaugoti atsiskaitymo.');
    }
  };

  if (!assessments) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Atsiskaitymai
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 3 }} component="form" onSubmit={handleSubmit}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Naujas atsiskaitymas
            </Typography>
            {message && (
              <Alert severity={message.includes('išsaugotas') ? 'success' : 'error'} sx={{ mb: 2 }}>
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
                  {assignment.subject.name} • {assignment.classroom.title}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Pavadinimas"
              name="title"
              value={form.title}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Aprašymas"
              name="description"
              value={form.description}
              onChange={handleChange}
              fullWidth
              margin="normal"
              multiline
              minRows={3}
            />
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
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Išsaugoti
            </Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Suplanuoti atsiskaitymai
            </Typography>
            {assessments.map((assessment) => (
              <Box key={assessment.id} sx={{ borderBottom: '1px solid #e2e8f0', py: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {assessment.title} • {new Date(assessment.date).toLocaleDateString('lt-LT')}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {assessment.assignment.subject.name} | {assessment.assignment.classroom.grade_level}{assessment.assignment.classroom.title}
                </Typography>
                {assessment.description && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {assessment.description}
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

export default TeacherAssessments;
