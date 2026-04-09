import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, CircularProgress, Stepper, Step, StepLabel } from '@mui/material';
import { orderApi } from '../services/mockServices';

const steps = ['Pending', 'Processing', 'Shipped', 'Delivered'];

const getStepIndex = (status) => {
  switch (status) {
    case 'Pending': return 0;
    case 'Processing': return 1;
    case 'Shipped': return 2;
    case 'Delivered': return 3;
    default: return 0;
  }
};

const ShipmentTracking = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderApi.getOrders().then(res => {
      setOrders(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <Box display="flex" justifyContent="center" mt={8}><CircularProgress /></Box>;
  }

  return (
    <Box sx={{ mt: 4 }} className="animate-fade-in">
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }} className="gradient-text">
        Your Orders & Tracking
      </Typography>

      {orders.length === 0 ? (
        <Typography color="text.secondary">You have no past orders.</Typography>
      ) : (
        orders.map(order => (
          <Paper key={order._id} className="glass-panel" sx={{ p: 4, mb: 4, borderRadius: 4 }}>
            <Box display="flex" justifyContent="space-between" mb={3} flexWrap="wrap">
              <Typography variant="h6">Order ID: #{order._id}</Typography>
              <Typography color="text.secondary">{new Date(order.date).toLocaleDateString()}</Typography>
            </Box>

            <Box sx={{ width: '100%', mb: 4 }}>
              <Stepper activeStep={getStepIndex(order.status)} alternativeLabel>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            </Box>

            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Items:</Typography>
            {order.items.map((item, idx) => (
              <Box key={idx} display="flex" justifyContent="space-between" sx={{ mb: 1 }}>
                <Typography color="text.secondary">{item.quantity}x {item.name}</Typography>
              </Box>
            ))}
            
            <Box display="flex" justifyContent="flex-end" mt={2}>
              <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>Total: ${order.total?.toFixed(2) || (0).toFixed(2)}</Typography>
            </Box>
          </Paper>
        ))
      )}
    </Box>
  );
};

export default ShipmentTracking;
