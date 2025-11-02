import React, { useEffect, useState } from 'react';
import { Box, Chip, CircularProgress, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import api from '../../api';
import DashboardCard from '../../components/DashboardCard';

const StudentDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('student/dashboard/');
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
          <DashboardCard title="Šiandienos pamokos" description="Tvarkaraštis pagal mokytojų suplanuotas pamokas">
            <List>
              {data.today_lessons.map((lesson) => (
                <ListItem key={lesson.id} sx={{ px: 0 }}>
                  <ListItemText
                    primary={`${lesson.subject} • ${lesson.start_time}–${lesson.end_time}`}
                    secondary={lesson.topic}
                  />
                </ListItem>
              ))}
              {!data.today_lessons.length && (
                <Typography variant="body2" color="text.secondary">
                  Šiandien pamokų nėra.
                </Typography>
              )}
            </List>
          </DashboardCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <DashboardCard title="Naujausi pažymiai" description="Automatiškai skaičiuojamas vidurkis">
            <List>
              {data.recent_grades.map((grade) => (
                <ListItem key={grade.id} sx={{ px: 0 }}>
                  <ListItemText
                    primary={`${grade.lesson.subject} • ${Number(grade.value).toFixed(2)}`}
                    secondary={new Date(grade.created_at).toLocaleDateString('lt-LT')}
                  />
                </ListItem>
              ))}
              {!data.recent_grades.length && (
                <Typography variant="body2" color="text.secondary">
                  Nėra naujų pažymių.
                </Typography>
              )}
            </List>
          </DashboardCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <DashboardCard title="Artimiausi namų darbai" description="Namų darbai generuojami iš mokytojų planų">
            <List>
              {data.upcoming_homework.map((item) => (
                <ListItem key={item.id} sx={{ px: 0 }}>
                  <ListItemText
                    primary={`${item.lesson.subject} • iki ${new Date(item.due_date).toLocaleDateString('lt-LT')}`}
                    secondary={item.description}
                  />
                </ListItem>
              ))}
              {!data.upcoming_homework.length && (
                <Typography variant="body2" color="text.secondary">
                  Kol kas nėra namų darbų.
                </Typography>
              )}
            </List>
          </DashboardCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <DashboardCard title="Lankomumas" description="Statistika pagal žymėtus pamokų lankymus">
            <Box display="flex" gap={1} flexWrap="wrap">
              {Object.entries(data.attendance_summary).map(([key, value]) => (
                <Chip key={key} label={`${key}: ${value}`} color="primary" variant="outlined" />
              ))}
              {!Object.keys(data.attendance_summary).length && (
                <Typography variant="body2" color="text.secondary">
                  Dar nėra lankomumo įrašų.
                </Typography>
              )}
            </Box>
          </DashboardCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentDashboard;
