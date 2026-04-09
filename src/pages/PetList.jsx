import React, { useState, useEffect } from 'react';
import { 
  Typography, Grid, Card, CardContent, CardActions, Button, 
  CircularProgress, Box, Alert, Chip, IconButton, Snackbar
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link } from 'react-router-dom';
import { getPets, deletePet } from '../services/api';
import ConfirmDialog from '../components/ConfirmDialog';

const PetList = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [deleteId, setDeleteId] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const fetchPets = async () => {
    try {
      setLoading(true);
      const response = await getPets();
      setPets(response.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch pets. Please make sure the API is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    try {
      await deletePet(deleteId);
      setPets(pets.filter(pet => pet.id !== deleteId));
      setSuccessMsg("Pet deleted successfully!");
    } catch (err) {
      console.error(err);
      setError("Failed to delete pet. Please try again.");
    } finally {
      setIsConfirmOpen(false);
      setDeleteId(null);
    }
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Our Pets</Typography>
        <Button variant="contained" color="secondary" component={Link} to="/add-pet" sx={{ borderRadius: 8, textTransform: 'none' }}>
          + Add New Pet
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      
      {pets.length === 0 && !error && (
        <Alert severity="info" sx={{ mb: 3 }}>No pets available in the shop currently.</Alert>
      )}

      <Grid container spacing={3}>
        {pets.map((pet) => (
          <Grid item xs={12} sm={6} md={4} key={pet.id}>
            <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid #e0e0e0', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 3 } }}>
              <CardContent>
                <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {pet.Name || pet.name}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <Chip label={pet.Type || pet.type || 'Unknown'} color="primary" size="small" variant="outlined" />
                  <Chip label={`${pet.Age || pet.age} years`} color="secondary" size="small" variant="outlined" />
                </Box>
                <Typography variant="h6" color="text.primary" sx={{ fontWeight: 'medium' }}>
                  ${pet.Price || pet.price}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'flex-end', px: 2, pb: 2 }}>
                <IconButton color="primary" component={Link} to={`/edit-pet/${pet.id}`} size="small">
                  <EditIcon />
                </IconButton>
                <IconButton color="error" onClick={() => handleDeleteClick(pet.id)} size="small">
                  <DeleteIcon />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <ConfirmDialog 
        open={isConfirmOpen} 
        onClose={() => setIsConfirmOpen(false)} 
        onConfirm={handleConfirmDelete} 
        title="Delete Pet" 
        content="Are you sure you want to delete this pet? This action cannot be undone." 
      />

      <Snackbar 
        open={Boolean(successMsg)} 
        autoHideDuration={4000} 
        onClose={() => setSuccessMsg("")}
        message={successMsg}
      />
    </Box>
  );
};

export default PetList;
