import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import api from '../../api';
import DashboardCard from '../../components/DashboardCard';

const TeacherDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('teacher/dashboard/');
      setData(response.data);
    };
    load();
  }, []);

  if (!data) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Sveiki, {data.user.first_name}
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <DashboardCard title="Artimiausios pamokos" description="Pamokos artimiausioms 7 dienoms">
            <List>
              {data.next_lessons.map((lesson) => (
                <ListItem key={lesson.id} sx={{ px: 0 }}>
                  <ListItemText
                    primary={`${lesson.subject} • ${new Date(lesson.date).toLocaleDateString('lt-LT')}`}
                    secondary={`${lesson.start_time}–${lesson.end_time} | ${lesson.topic}`}
                  />
                </ListItem>
              ))}
              {!data.next_lessons.length && (
                <Typography variant="body2" color="text.secondary">
                  Artimiausių pamokų nėra.
                </Typography>
              )}
            </List>
          </DashboardCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <DashboardCard title="Namų darbai" description="Namų darbų terminai ir turinys">
            <List>
              {data.pending_homework.map((item) => (
                <ListItem key={item.id} sx={{ px: 0 }}>
                  <ListItemText
                    primary={`${item.lesson.subject} • iki ${new Date(item.due_date).toLocaleDateString('lt-LT')}`}
                    secondary={item.description}
                  />
                </ListItem>
              ))}
              {!data.pending_homework.length && (
                <Typography variant="body2" color="text.secondary">
                  Namų darbų nėra.
                </Typography>
              )}
            </List>
          </DashboardCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <DashboardCard title="Atsiskaitymai" description="Suplanuoti atsiskaitymai klasėms">
            <List>
              {data.upcoming_assessments.map((assessment) => (
                <ListItem key={assessment.id} sx={{ px: 0 }}>
                  <ListItemText
                    primary={`${assessment.title} • ${new Date(assessment.date).toLocaleDateString('lt-LT')}`}
                    secondary={`Paskyrimas: ${assessment.assignment.subject.name} • ${assessment.assignment.classroom.title}`}
                  />
                </ListItem>
              ))}
              {!data.upcoming_assessments.length && (
                <Typography variant="body2" color="text.secondary">
                  Ateinančių atsiskaitymų nėra.
                </Typography>
              )}
            </List>
          </DashboardCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <DashboardCard title="Pagyrimai ir pastabos" description="Naujausi įrašai mokiniams">
            <List>
              {data.notes.map((note) => (
                <ListItem key={note.id} sx={{ px: 0 }}>
                  <ListItemText
                    primary={`${note.student.first_name} ${note.student.last_name} • ${note.note_type === 'praise' ? 'Pagyrimas' : 'Pastaba'}`}
                    secondary={`${new Date(note.created_at).toLocaleDateString('lt-LT')} • ${note.text}`}
                  />
                </ListItem>
              ))}
              {!data.notes.length && (
                <Typography variant="body2" color="text.secondary">
                  Pagyrimų ar pastabų dar nėra.
                </Typography>
              )}
            </List>
          </DashboardCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TeacherDashboard;
