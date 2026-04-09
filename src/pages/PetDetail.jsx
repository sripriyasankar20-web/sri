import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, CircularProgress, Grid, Paper, Chip } from '@mui/material';
import { getPet } from '../services/api';
import { mockPets } from '../services/mockServices'; // Mock data import pannunga
import { CartContext } from '../context/CartContext';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const PetDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchPet = async () => {
      try {
        setLoading(true);
        const response = await getPet(id);
        
        if (response.data && Object.keys(response.data).length > 0) {
          setPet(response.data);
        } else {
          // API-la data illana mockPets-la check pannum
          findInMock();
        }
      } catch (error) {
        console.error('Error fetching pet from API, checking mock data...', error);
        findInMock();
      } finally {
        setLoading(false);
      }
    };

    const findInMock = () => {
      // URL ID string-ah irukkum, mock ID number-ah irukkum, so String() conversion mukkiyam
      const foundPet = mockPets.find(p => String(p.id) === String(id));
      setPet(foundPet);
    };

    fetchPet();
  }, [id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!pet) {
    return (
      <Box textAlign="center" mt={8}>
        <Typography variant="h5" color="text.secondary">Oops! Pet not found.</Typography>
        <Button variant="contained" onClick={() => navigate('/pets')} sx={{ mt: 2 }}>
          Back to Pets
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 4 }} className="animate-fade-in">
      <Button 
        startIcon={<ArrowBackIcon />} 
        onClick={() => navigate(-1)} 
        sx={{ mb: 2, fontWeight: 600 }}
      >
        Back
      </Button>
      
      <Paper elevation={0} sx={{ p: { xs: 2, md: 4 }, borderRadius: 4, border: '1px solid #eee' }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box 
              component="img"
              // Home.jsx-la image_url nu irukku, so rendu keys-ayum check panrom
              src={pet.image_url || pet.imageUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800'}
              alt={pet.name}
              sx={{ 
                width: '100%', 
                borderRadius: 4, 
                objectFit: 'cover', 
                height: { xs: 300, md: 500 },
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)' 
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 800, color: '#1A202C' }}>
              {pet.name}
            </Typography>
            
            <Typography variant="h4" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
              ${pet.price || 150}
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
              <Chip 
                label={pet.pet_type_name || pet.species || 'Pet'} 
                color="primary" 
                sx={{ fontWeight: 600 }} 
              />
              <Chip 
                label={pet.breed_name || 'Breed Info'} 
                variant="outlined" 
                sx={{ fontWeight: 600 }} 
              />
              <Chip 
                label={`Age: ${pet.age_months ? pet.age_months + ' mo' : (pet.age || 'N/A')}`} 
                variant="outlined" 
              />
            </Box>
            
            <Typography variant="body1" paragraph color="text.secondary" sx={{ fontSize: '1.1rem', flexGrow: 1, lineHeight: 1.8 }}>
              {pet.description || 'This beautiful pet is waiting for a forever home. They are well-behaved, vaccinated, and ready to meet their new family.'}
            </Typography>
            
            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<ShoppingCartIcon />}
              onClick={() => addToCart(pet, 'pet')}
              sx={{ 
                py: 2, 
                fontSize: '1.1rem', 
                borderRadius: 2,
                boxShadow: '0 8px 20px rgba(255, 112, 67, 0.3)',
                '&:hover': { transform: 'translateY(-2px)' },
                transition: '0.3s'
              }}
            >
              Add to Cart
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default PetDetail;