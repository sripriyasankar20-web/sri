import React, { useState, useEffect, useContext } from 'react';
import { Box, Typography, Button, Paper, Grid, TextField, Radio, RadioGroup, FormControlLabel } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { addressApi } from '../services/mockServices';
import { CartContext } from '../context/CartContext';

const Checkout = () => {
  const [addresses, setAddresses] = useState([]);
  const [selectedAddr, setSelectedAddr] = useState('');
  const { cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    addressApi.getAddresses().then(res => {
      setAddresses(res.data);
      if(res.data.length > 0) setSelectedAddr(res.data[0]._id);
    });
  }, []);

  const handlePlaceOrder = () => {
    // Ideally we would pass order details here
    navigate('/payment');
  };

  return (
    <Box sx={{ mt: 4 }} className="animate-fade-in">
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }} className="gradient-text">
        Secure Checkout
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper className="glass-panel" sx={{ p: 4, mb: 4, borderRadius: 4 }}>
            <Typography variant="h5" sx={{ mb: 3 }}>1. Shipping Address</Typography>
            
            <RadioGroup value={selectedAddr} onChange={(e) => setSelectedAddr(e.target.value)}>
              {addresses.map(addr => (
                <FormControlLabel 
                  key={addr._id} 
                  value={addr._id} 
                  control={<Radio color="primary" />} 
                  label={
                    <Box>
                      <Typography sx={{ fontWeight: 600 }}>{addr.label} {addr.isDefault && '(Default)'}</Typography>
                      <Typography color="text.secondary">{addr.street}, {addr.city}, {addr.state} {addr.zip}</Typography>
                    </Box>
                  } 
                  sx={{ mb: 2, border: '1px solid var(--surface-border)', p: 2, borderRadius: 2, ml: 0, mr: 0 }}
                />
              ))}
            </RadioGroup>
            
            <Button variant="outlined" sx={{ mt: 2 }}>+ Add New Address</Button>
          </Paper>

          <Paper className="glass-panel" sx={{ p: 4, borderRadius: 4 }}>
            <Typography variant="h5" sx={{ mb: 3 }}>2. Payment Method</Typography>
            <Typography color="text.secondary" paragraph>
              For this demonstration, mock payment integration will be used in the next step.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
           <Paper className="glass-panel" sx={{ p: 3, position: 'sticky', top: 100 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>Total to Pay</Typography>
            <Typography variant="h3" color="primary" sx={{ fontWeight: 700, mb: 4 }}>${cartTotal.toFixed(2)}</Typography>
            
            <Button 
              fullWidth 
              variant="contained" 
              color="secondary" 
              size="large"
              onClick={handlePlaceOrder}
              disabled={!selectedAddr}
              sx={{ py: 2, fontSize: '1.2rem', borderRadius: 2 }}
            >
              Pay Now
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Checkout;
