import React, { useState, useEffect } from 'react';
import { Typography, Box, TextField, Button, Paper, CircularProgress, Alert, Snackbar } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { getPet, updatePet } from '../services/api';

const EditPet = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    age: '',
    price: ''
  });
  
  const [initialLoading, setInitialLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const response = await getPet(id);
        const pet = response.data;
        setFormData({
          name: pet.Name || pet.name || '',
          type: pet.Type || pet.type || '',
          age: pet.Age || pet.age || '',
          price: pet.Price || pet.price || ''
        });
        setError(null);
      } catch (err) {
        console.error('Error fetching pet:', err);
        setError('Failed to fetch pet details. It might have been deleted.');
      } finally {
        setInitialLoading(false);
      }
    };
    
    fetchPet();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError(null);
    try {
      await updatePet(id, {
        ...formData,
        age: parseInt(formData.age),
        price: parseFloat(formData.price)
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/pets');
      }, 1500);
    } catch (err) {
      console.error('Error updating pet:', err);
      setError('Failed to update pet. Please try again.');
      setSubmitLoading(false);
    }
  };

  if (initialLoading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>;
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
      <Paper elevation={0} sx={{ p: 4, width: '100%', maxWidth: 500, borderRadius: 3, border: '1px solid #e0e0e0' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>Edit Pet</Typography>
        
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
            InputLabelProps={{ shrink: true }}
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
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            fullWidth
            label="Age"
            name="age"
            type="number"
            value={formData.age}
            onChange={handleChange}
            required
            margin="normal"
            variant="outlined"
            inputProps={{ min: 0 }}
            InputLabelProps={{ shrink: true }}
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
            InputLabelProps={{ shrink: true }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            disabled={submitLoading || !!error}
            sx={{ mt: 4, mb: 2, py: 1.5, borderRadius: 8 }}
            disableElevation
          >
            {submitLoading ? <CircularProgress size={24} color="inherit" /> : 'Update Pet'}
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
      
      <Snackbar open={success} autoHideDuration={3000} message="Pet updated successfully! Redirecting..." />
    </Box>
  );
};

export default EditPet;
