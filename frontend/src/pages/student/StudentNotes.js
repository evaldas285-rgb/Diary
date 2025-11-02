import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Paper, Typography } from '@mui/material';
import api from '../../api';

const StudentNotes = () => {
  const [notes, setNotes] = useState(null);

  useEffect(() => {
    const load = async () => {
      const response = await api.get('student/notes/');
      setNotes(response.data);
    };
    load();
  }, []);

  if (!notes) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        Pagyrimai ir pastabos
      </Typography>
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        {notes.length ? (
          notes.map((note) => (
            <Box key={note.id} sx={{ borderBottom: '1px solid #e2e8f0', py: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {note.note_type === 'praise' ? 'Pagyrimas' : 'Pastaba'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {new Date(note.created_at).toLocaleDateString('lt-LT')} • {note.teacher.first_name} {note.teacher.last_name}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {note.text}
              </Typography>
            </Box>
          ))
        ) : (
          <Typography variant="body2" color="text.secondary">
            Pagyrimų ar pastabų nėra.
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default StudentNotes;
