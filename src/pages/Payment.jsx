import React, { useState, useEffect, useContext } from 'react';
import { Box, Typography, Button, CircularProgress, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import { CartContext } from '../context/CartContext';
import { orderApi } from '../services/mockServices';

const Payment = () => {
  const [status, setStatus] = useState('processing');
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate secure payment gateway wait
    const timer = setTimeout(async () => {
      // Upon successful dummy payment, we create the order.
      try {
        await orderApi.createOrder({
          total: cartTotal,
          items: cart.map(i => ({ name: i.name, quantity: i.quantity }))
        });
        clearCart();
        setStatus('success');
      } catch (e) {
        setStatus('failed');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [cart, cartTotal, clearCart]);

  return (
    <Box sx={{ mt: 8, display: 'flex', justifyContent: 'center' }} className="animate-fade-in">
      <Paper className="glass-panel" sx={{ p: 6, textAlign: 'center', borderRadius: 4, maxWidth: 500, width: '100%' }}>
        
        {status === 'processing' && (
          <Box>
            <CircularProgress size={80} thickness={4} color="secondary" sx={{ mb: 4 }} />
            <Typography variant="h5" sx={{ fontWeight: 600 }}>Processing Payment...</Typography>
            <Typography color="text.secondary" sx={{ mt: 2 }}>Please do not close this window.</Typography>
          </Box>
        )}

        {status === 'success' && (
          <Box className="animate-fade-in">
            <CheckCircleOutlineIcon color="success" sx={{ fontSize: 100, mb: 2 }} />
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }} className="gradient-text">
              Payment Successful!
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
              Your order has been placed successfully. We will notify you once it ships.
            </Typography>
            <Button variant="contained" color="primary" onClick={() => navigate('/tracking')} sx={{ borderRadius: 2 }}>
              Track Shipment
            </Button>
          </Box>
        )}

        {status === 'failed' && (
          <Box>
            <Typography variant="h4" color="error" gutterBottom sx={{ fontWeight: 700 }}>
              Payment Failed
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>Something went wrong. Please try again.</Typography>
            <Button variant="outlined" color="primary" onClick={() => navigate('/checkout')}>Go Back</Button>
          </Box>
        )}

      </Paper>
    </Box>
  );
};

export default Payment;
