import React, { useState, useEffect } from 'react';
import { 
  Typography, Button, Box, Grid, Card, CardContent, 
  CardMedia, Chip, useTheme, TextField, InputAdornment 
} from '@mui/material';
import { Link } from 'react-router-dom';
import PetsIcon from '@mui/icons-material/Pets';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SearchIcon from '@mui/icons-material/Search';
import { mockPets, mockProducts } from '../services/mockServices';

const Home = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState("");

  // --- Typing Effect Logic Start ---
  const [placeholder, setPlaceholder] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  const words = [
    "Search for 'Pets'...",
    "Search for 'Birds'...",
    "Search for 'Fish'...",
    "Search for 'Cats'...",
    "Search for 'Dogs'..."
  ];

  useEffect(() => {
    const currentWord = words[wordIndex];
    const typingSpeed = isDeleting ? 50 : 120;

    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < currentWord.length) {
        setPlaceholder(currentWord.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        setPlaceholder(currentWord.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      } else if (!isDeleting && charIndex === currentWord.length) {
        setTimeout(() => setIsDeleting(true), 2000); // Word type aana apparam 2 sec pause
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex]);
  // --- Typing Effect Logic End ---

  // Search filter logic: Name, Type, illana Breed-ah vechu filter pannum
  const filteredPets = mockPets.filter(pet => 
    pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pet.pet_type_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pet.breed_name.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 3);

  const trendingProducts = mockProducts.slice(0, 4);

  return (
    <Box sx={{ mt: { xs: 2, md: 4 } }}>
      {/* Premium Hero Banner Section */}
      <Box 
        sx={{ 
          p: { xs: 4, md: 10 }, 
          textAlign: 'center', 
          borderRadius: 6,
          position: 'relative',
          overflow: 'hidden',
          mb: 8,
          background: 'linear-gradient(135deg, rgba(255,236,224,1) 0%, rgba(255,255,255,1) 100%)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.04)',
          border: '1px solid rgba(255, 112, 67, 0.1)'
        }}
      >
        <Typography variant="h2" gutterBottom sx={{ fontWeight: 800, color: '#1A202C', letterSpacing: '-1px', fontSize: { xs: '2.5rem', md: '4rem' } }}>
          Where Pets Meet <span style={{ color: '#FF7043' }}>Perfection</span>
        </Typography>
        <Typography variant="h5" paragraph sx={{ mb: 4, maxWidth: '700px', mx: 'auto', color: '#64748B', lineHeight: 1.6, fontSize: { xs: '1.1rem', md: '1.3rem' } }}>
          Discover your next best friend or spoil your current one. We bring you premium companions, organic foods, and luxury habitats all in one place.
        </Typography>

        {/* --- Animated Search Box (Center Focus) --- */}
        <Box sx={{ mb: 5, display: 'flex', justifyContent: 'center' }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder={placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{
              maxWidth: '600px',
              '& .MuiOutlinedInput-root': {
                borderRadius: '50px', // Pill shape design
                bgcolor: 'white',
                height: '60px',
                fontSize: '1.1rem',
                boxShadow: '0 10px 30px rgba(255, 112, 67, 0.1)',
                '& fieldset': { borderColor: 'rgba(255, 112, 67, 0.2)' },
                '&:hover fieldset': { borderColor: '#FF7043' },
                '&.Mui-focused fieldset': { borderColor: '#FF7043' }
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#FF7043', ml: 1 }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Button 
            variant="contained" color="primary" size="large" component={Link} to="/pets"
            startIcon={<PetsIcon />}
            sx={{ px: 4, py: 1.8, fontSize: '1.1rem', borderRadius: 8, boxShadow: '0 8px 25px rgba(255, 112, 67, 0.4)', transition: '0.3s', '&:hover': { transform: 'translateY(-3px)' } }}
          >
            Meet the Pets
          </Button>
          <Button 
            variant="outlined" color="primary" size="large" component={Link} to="/products"
            startIcon={<ShoppingBagIcon />}
            sx={{ px: 4, py: 1.8, fontSize: '1.1rem', borderRadius: 8, borderWidth: 2, '&:hover': { borderWidth: 2, bgcolor: 'rgba(255,112,67,0.05)' } }}
          >
            Shop Products
          </Button>
        </Box>
      </Box>

      {/* Featured Pets Section */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#1A202C', fontSize: { xs: '1.8rem', md: '2.2rem' } }}>
          {searchQuery ? `Search Results for "${searchQuery}"` : "Ready for Adoption"}
        </Typography>
        {!searchQuery && (
          <Button component={Link} to="/pets" endIcon={<ArrowForwardIcon />} sx={{ fontWeight: 600 }}>
            View All
          </Button>
        )}
      </Box>
      
      <Grid container spacing={4} sx={{ mb: 10 }}>
        {filteredPets.length > 0 ? (
          filteredPets.map((pet) => (
            <Grid item xs={12} md={4} key={pet.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 4, boxShadow: '0 10px 30px rgba(0,0,0,0.05)', transition: '0.3s', '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 15px 35px rgba(0,0,0,0.1)' } }}>
                <CardMedia component="img" height="280" image={pet.image_url} alt={pet.name} sx={{ objectFit: 'cover' }} />
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>{pet.name}</Typography>
                    <Typography variant="h6" color="primary" sx={{ fontWeight: 800 }}>${pet.price}</Typography>
                  </Box>
                  <Typography color="text.secondary" paragraph sx={{ mb: 2, minHeight: '48px', lineHeight: 1.6 }}>
                    {pet.description.substring(0, 65)}...
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                    <Chip label={pet.pet_type_name} size="small" sx={{ bgcolor: 'rgba(255,112,67,0.1)', color: '#FF7043', fontWeight: 600 }} />
                    <Chip label={pet.breed_name} size="small" variant="outlined" />
                  </Box>
                  <Button fullWidth variant="outlined" component={Link} to={`/pets/${pet.id}`} sx={{ borderRadius: 2, py: 1, fontWeight: 600 }}>
                    Meet {pet.name}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Typography variant="h6" align="center" color="text.secondary" sx={{ py: 5 }}>
              No results found for "{searchQuery}". Try searching for something else!
            </Typography>
          </Grid>
        )}
      </Grid>

      {/* Trending Products Section */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#1A202C', fontSize: { xs: '1.8rem', md: '2.2rem' } }}>
          Trending Gear
        </Typography>
        <Button component={Link} to="/products" endIcon={<ArrowForwardIcon />} sx={{ fontWeight: 600, color: '#26a69a' }}>
          Shop All
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 6 }}>
        {trendingProducts.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product._id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 4, border: '1px solid #E2E8F0', transition: '0.2s', '&:hover': { borderColor: '#26a69a', boxShadow: '0 10px 25px rgba(38,166,154,0.15)' }, textDecoration: 'none' }} component={Link} to={`/products/${product._id}`}>
              <Box sx={{ p: 3, bgcolor: '#F8FAFC', borderRadius: '16px 16px 0 0', display: 'flex', justifyContent: 'center' }}>
                <CardMedia component="img" image={product.image} alt={product.name} sx={{ width: '100%', height: '160px', objectFit: 'contain', mixBlendMode: 'multiply' }} />
              </Box>
              <CardContent sx={{ p: 2.5, flexGrow: 1 }}>
                <Chip label={product.category} size="small" sx={{ alignSelf: 'flex-start', mb: 1.5, bgcolor: 'rgba(38,166,154,0.1)', color: '#26a69a', fontWeight: 600 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: '#1E293B' }}>{product.name}</Typography>
                <Typography variant="h6" sx={{ color: '#0F172A', fontWeight: 800 }}>${product.price.toFixed(2)}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;