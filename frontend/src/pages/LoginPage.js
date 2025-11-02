import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Paper, TextField, Typography, Alert } from '@mui/material';
import api, { setTokens } from '../api';

const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const { data } = await api.post('auth/login/', { username, password });
      setTokens({ access: data.access, refresh: data.refresh });
      onLogin(data.user);
      const role = data.user.role;
      if (role === 'ADMIN') {
        navigate('/admin/pagrindinis');
      } else if (role === 'TEACHER') {
        navigate('/mokytojas/pagrindinis');
      } else {
        navigate('/mokinys/pagrindinis');
      }
    } catch (err) {
      setError('Neteisingi prisijungimo duomenys.');
    }
  };

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      minHeight="100vh"
      sx={{
        background: 'linear-gradient(135deg, #1d4ed8 0%, #38bdf8 100%)',
        p: 2,
      }}
    >
      <Paper elevation={6} sx={{ p: { xs: 4, md: 6 }, width: '100%', maxWidth: 420, borderRadius: 4 }}>
        <Box textAlign="center" mb={4}>
          <img src="/logo.svg" alt="Ateities Lyderių Gimnazija" width={72} height={72} />
          <Typography variant="h4" sx={{ fontWeight: 600, mt: 2 }}>
            Ateities Lyderių Gimnazija
          </Typography>
          <Typography variant="subtitle1" sx={{ color: 'text.secondary', mt: 1 }}>
            Prisijunkite prie elektroninio dienyno
          </Typography>
        </Box>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Vartotojo vardas"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Slaptažodis"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            fullWidth
            margin="normal"
            required
          />
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
          <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 3 }}>
            Prisijungti
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default LoginPage;
