import React, { useContext } from 'react';
import { Box, Typography, Button, IconButton, Paper, Grid, Divider } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <Box sx={{ mt: 8, textAlign: 'center' }} className="animate-fade-in">
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }} color="primary">Your Cart is Empty</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>Looks like you haven't added anything to your cart yet.</Typography>
        <Button variant="contained" color="primary" component={Link} to="/products" sx={{ mr: 2, borderRadius: 8 }}>Shop Products</Button>
        <Button variant="outlined" color="primary" component={Link} to="/pets" sx={{ borderRadius: 8 }}>Find a Pet</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 4 }} className="animate-fade-in">
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 800 }} color="#1A202C">
        Shopping <span style={{ color: '#FF7043' }}>Cart</span>
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          {cart.map((item) => {
            // ERD padi id use pannanum, fallback-ku _id
            const itemId = item.id || item._id; 
            
            return (
              <Paper key={itemId + item.type} className="glass-panel" sx={{ p: 2, mb: 2, display: 'flex', alignItems: 'center', borderRadius: 3 }}>
                <Box 
                  component="img" 
                  // Mukhya-mana fix: image_url add panniyachu
                  src={item.image_url || item.imageUrl || item.image || 'https://via.placeholder.com/150'} 
                  alt={item.name} 
                  sx={{ width: 100, height: 100, borderRadius: 2, objectFit: 'cover', mr: 2, border: '1px solid #eee' }} 
                />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize', mb: 1 }}>
                    {item.type} | {item.breed_name || item.species || 'Category'}
                  </Typography>
                  <Typography color="primary" sx={{ fontWeight: 800, fontSize: '1.2rem' }}>${item.price}</Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mx: 2, bgcolor: '#f5f5f5', borderRadius: 2, p: 0.5 }}>
                  <IconButton onClick={() => updateQuantity(itemId, item.type, item.quantity - 1)} disabled={item.quantity <= 1} size="small">
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ mx: 1.5, fontWeight: 700 }}>{item.quantity}</Typography>
                  <IconButton onClick={() => updateQuantity(itemId, item.type, item.quantity + 1)} size="small">
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>

                <IconButton color="error" onClick={() => removeFromCart(itemId, item.type)} sx={{ ml: 1 }}>
                  <DeleteIcon />
                </IconButton>
              </Paper>
            );
          })}
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, position: 'sticky', top: 100, borderRadius: 4, border: '1px solid #eee', bgcolor: '#fafafa' }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>Order Summary</Typography>
            <Divider sx={{ my: 2 }} />
            
            <Box display="flex" justifyContent="space-between" mb={1.5}>
              <Typography color="text.secondary">Subtotal</Typography>
              <Typography sx={{ fontWeight: 600 }}>${cartTotal.toFixed(2)}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" mb={2}>
              <Typography color="text.secondary">Shipping</Typography>
              <Typography color="success.main" sx={{ fontWeight: 600 }}>Free</Typography>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            <Box display="flex" justifyContent="space-between" mb={4}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Total Amount</Typography>
              <Typography variant="h5" color="primary" sx={{ fontWeight: 800 }}>${cartTotal.toFixed(2)}</Typography>
            </Box>

            <Button 
              fullWidth 
              variant="contained" 
              color="primary" 
              size="large"
              onClick={() => user ? navigate('/checkout') : navigate('/login')}
              sx={{ py: 2, borderRadius: 3, fontWeight: 700, textTransform: 'none', fontSize: '1.1rem', boxShadow: '0 8px 20px rgba(255, 112, 67, 0.3)' }}
            >
              {user ? 'Proceed to Checkout' : 'Login to Checkout'}
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Cart;