import React, { useState } from 'react';
import { Typography, Box, TextField, Button, Paper, CircularProgress, Alert, Snackbar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { addPet } from '../services/api';

const AddPet = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    age: '',
    price: '',
    image_url: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await addPet({
        ...formData,
        age: parseInt(formData.age),
        price: parseFloat(formData.price)
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/pets');
      }, 1500);
    } catch (err) {
      console.error('Error adding pet:', err);
      setError('Failed to add pet. Please try again.');
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
      <Paper elevation={0} sx={{ p: 4, width: '100%', maxWidth: 500, borderRadius: 3, border: '1px solid #e0e0e0' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>Add a New Pet</Typography>
        
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
        
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Type (e.g. Dog, Cat)"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Age (Months)"
            name="age"
            type="number"
            value={formData.age}
            onChange={handleChange}
            required
            margin="normal"
            variant="outlined"
            inputProps={{ min: 0 }}
          />
          <TextField
            fullWidth
            label="Price ($)"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            required
            margin="normal"
            variant="outlined"
            inputProps={{ min: 0, step: "0.01" }}
          />
          <TextField
            fullWidth
            label="Image URL"
            name="image_url"
            value={formData.image_url}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
            placeholder="https://example.com/image.jpg"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            disabled={loading}
            sx={{ mt: 4, mb: 2, py: 1.5, borderRadius: 8 }}
            disableElevation
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Save Pet'}
          </Button>
          <Button
            fullWidth
            variant="text"
            color="inherit"
            onClick={() => navigate('/pets')}
          >
            Cancel
          </Button>
        </form>
      </Paper>
      
      <Snackbar open={success} autoHideDuration={3000} message="Pet added successfully! Redirecting..." />
    </Box>
  );
};

export default AddPet;
