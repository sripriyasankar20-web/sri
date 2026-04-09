import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Badge, IconButton } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import PetsIcon from '@mui/icons-material/Pets';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircle from '@mui/icons-material/AccountCircle';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="sticky" elevation={0} className="glass-panel" sx={{ mb: 4, background: 'transparent' }}>
      <Toolbar>
        <PetsIcon sx={{ mr: 2, color: 'var(--primary)' }} />
        <Typography variant="h5" component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'var(--text-primary)', fontWeight: 'bold' }}>
          Paws<span style={{ color: 'var(--primary)' }}>&</span>Cart
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button color="inherit" component={Link} to="/pets" sx={{ fontWeight: '500', textTransform: 'none' }}>Pets</Button>
          <Button color="inherit" component={Link} to="/products" sx={{ fontWeight: '500', textTransform: 'none' }}>Products</Button>
          
          <IconButton color="inherit" component={Link} to="/cart" sx={{ ml: 1 }}>
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          {user ? (
            <>
              {user.role === 'Admin' && (
                <Button color="inherit" component={Link} to="/admin" sx={{ fontWeight: '600', color: 'var(--secondary)', textTransform: 'none' }}>
                  Admin Panel
                </Button>
              )}
              <Button color="inherit" onClick={handleLogout} sx={{ fontWeight: '500', textTransform: 'none' }}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login" sx={{ fontWeight: '500', textTransform: 'none' }}>Login</Button>
              <Button variant="contained" color="primary" component={Link} to="/register" sx={{ fontWeight: '500', textTransform: 'none', borderRadius: '20px' }}>
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
