import React, { useState, useContext } from 'react';
import { Box, Typography, TextField, Button, CircularProgress } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box 
        sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: 'calc(100vh - 64px)', 
            p: 2 
        }} 
        className="animate-fade-in"
    >
      <Box 
        className="glass-card" 
        sx={{ 
            p: { xs: 4, md: 5 }, 
            width: '100%', 
            maxWidth: 420,
            borderRadius: 3,
            boxShadow: '0px 10px 30px rgba(0,0,0,0.05)',
            border: '1px solid rgba(0,0,0,0.08)'
        }}
      >
        <Typography 
            variant="h4" 
            gutterBottom 
            sx={{ 
                fontWeight: 700, 
                textAlign: 'center', 
                color: '#2d3748',
                mb: 1
            }}
        >
          Welcome Back
        </Typography>
        <Typography 
            variant="body1" 
            sx={{ 
                mb: 4, 
                textAlign: 'center', 
                color: '#718096' 
            }}
        >
          Sign in to your account to continue
        </Typography>

        <form onSubmit={handleLogin}>
          <TextField
            fullWidth
            label="Email Address"
            variant="outlined"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            sx={{ 
                mb: 2, 
                mt: 0,
                '& .MuiOutlinedInput-root': { 
                    borderRadius: 2,
                }
            }}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            sx={{ 
                mb: 1, 
                mt: 0,
                '& .MuiOutlinedInput-root': { 
                    borderRadius: 2,
                }
            }}
          />

          {error && (
            <Typography color="error" sx={{ mt: 1, mb: 1, textAlign: 'center', fontSize: '0.9rem' }}>
              {error}
            </Typography>
          )}

          <Button
            fullWidth
            variant="contained"
            type="submit"
            disabled={loading}
            sx={{ 
                py: 1.5, 
                mt: 3,
                mb: 3, 
                fontSize: '1rem', 
                fontWeight: 600,
                borderRadius: 2,
                backgroundColor: '#FF7043',
                color: '#ffffff',
                textTransform: 'none',
                boxShadow: '0 4px 12px rgba(255, 112, 67, 0.3)',
                '&:hover': {
                    backgroundColor: '#F4511E',
                    boxShadow: '0 6px 16px rgba(255, 112, 67, 0.4)',
                }
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
          </Button>

          <Typography sx={{ textAlign: 'center', color: '#718096', fontSize: '0.95rem' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#FF7043', textDecoration: 'none', fontWeight: 600 }}>
              Sign up
            </Link>
          </Typography>
        </form>
      </Box>
    </Box>
  );
};

export default Login;
