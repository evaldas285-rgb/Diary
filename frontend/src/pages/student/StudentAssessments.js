import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, List, ListItem, ListItemText, Paper, Typography } from '@mui/material';
import api from '../../api';

const StudentAssessments = () => {
  const [assessments, setAssessments] = useState(null);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('student/dashboard/');
      setAssessments(response.data.upcoming_assessments);
    };
    load();
  }, []);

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
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <List>
          {assessments.map((assessment) => (
            <ListItem key={assessment.id} sx={{ px: 0 }}>
              <ListItemText
                primary={`${assessment.title} • ${new Date(assessment.date).toLocaleDateString('lt-LT')}`}
                secondary={`${assessment.assignment.subject.name} | ${assessment.assignment.classroom.title}`}
              />
            </ListItem>
          ))}
          {!assessments.length && (
            <Typography variant="body2" color="text.secondary">
              Artimų atsiskaitymų nėra.
            </Typography>
          )}
        </List>
      </Paper>
    </Box>
  );
};

export default StudentAssessments;
