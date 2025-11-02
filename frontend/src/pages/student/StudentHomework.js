import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, List, ListItem, ListItemText, Paper, Typography } from '@mui/material';
import api from '../../api';

const StudentHomework = () => {
  const [homework, setHomework] = useState(null);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('student/dashboard/');
      setHomework(response.data.upcoming_homework);
    };
    load();
  }, []);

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
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <List>
          {homework.map((item) => (
            <ListItem key={item.id} sx={{ px: 0 }}>
              <ListItemText
                primary={`${item.lesson.subject} • iki ${new Date(item.due_date).toLocaleDateString('lt-LT')}`}
                secondary={item.description}
              />
            </ListItem>
          ))}
          {!homework.length && (
            <Typography variant="body2" color="text.secondary">
              Namų darbų nėra.
            </Typography>
          )}
        </List>
      </Paper>
    </Box>
  );
};

export default StudentHomework;
