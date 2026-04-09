import React, { useEffect, useState } from 'react';
import { Typography, Grid, Card, CardContent, CardMedia, Button, Box, CircularProgress, Chip } from '@mui/material';
import { Link } from 'react-router-dom';
import { getPets } from '../services/api';
import { mockPets } from '../services/mockServices';

const Pets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      const response = await getPets();
      if (response.data && response.data.length > 0) {
        setPets(response.data);
      } else {
        setPets(mockPets);
      }
    } catch (error) {
      console.error('Error fetching pets:', error);
      setPets(mockPets); // fallback to mock data on error
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Box display="flex" justifyContent="center" mt={8}><CircularProgress color="primary" /></Box>;
  }

  const filteredPets = pets.filter(p => 
    p.name?.toLowerCase().includes(search.toLowerCase()) || 
    p.pet_type_name?.toLowerCase().includes(search.toLowerCase()) ||
    p.breed_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ mt: 4 }} className="animate-fade-in">
      <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h3" sx={{ fontWeight: 700 }} className="gradient-text">
          Available Pets
        </Typography>
        <Box className="glass-panel" sx={{ p: 1, px: 2, borderRadius: 8, minWidth: 300, display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: '1.2rem', marginRight: '8px' }}>🔍</span>
          <input 
            type="text" 
            placeholder="Search by name, type, or breed..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', padding: '8px', fontSize: '1rem', color: 'var(--text-primary)' }}
          />
        </Box>
      </Box>
      
      <Grid container spacing={4}>
        {filteredPets.length === 0 ? (
          <Box width="100%" textAlign="center" mt={8}>
            <Typography variant="h5" color="text.secondary">Oops! We couldn't find any pets matching your search. 🐾</Typography>
          </Box>
        ) : (
          filteredPets.map((pet) => (
          <Grid item xs={12} sm={6} md={4} key={pet.id || pet._id}>
            <Card className="glass-card" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="240"
                image={pet.image_url || pet.imageUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400'}
                alt={pet.name}
              />
              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography gutterBottom variant="h5" component="h2" sx={{ fontWeight: 600, m: 0 }}>
                    {pet.name}
                  </Typography>
                  <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
                    ${pet.price || 150}
                  </Typography>
                </Box>
                <Typography color="text.secondary" paragraph>
                  {pet.description || 'A lovely pet looking for a good home.'}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                  <Chip label={pet.pet_type_name || pet.species || 'Unknown'} size="small" variant="outlined" color="primary" />
                  <Chip label={pet.breed_name || 'Mixed'} size="small" variant="outlined" color="secondary" />
                  <Chip label={`Age: ${pet.age_months ? pet.age_months + ' mo' : pet.age}`} size="small" variant="outlined" />
                  {pet.gender && <Chip label={pet.gender} size="small" variant="outlined" />}
                </Box>
                <Box sx={{ mt: 'auto' }}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    disabled={pet.is_available === false || pet.stock === 0}
                    component={Link}
                    to={`/pets/${pet.id || pet._id}`}
                    sx={{ borderRadius: 2 }}
                  >
                    {pet.stock > 0 ? 'View Details' : 'Out of Stock'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          ))
        )}
      </Grid>
    </Box>
  );
};

export default Pets;
