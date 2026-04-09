import React, { useEffect, useState } from 'react';
import { Typography, Grid, Card, CardContent, CardMedia, Button, Box, CircularProgress, Chip } from '@mui/material';
import { Link } from 'react-router-dom';
import { productApi } from '../services/mockServices';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productApi.getProducts().then((res) => {
      setProducts(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <Box display="flex" justifyContent="center" mt={8}><CircularProgress /></Box>;
  }

  return (
    <Box sx={{ mt: 4 }} className="animate-fade-in">
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }} className="gradient-text">
        Shop Products
      </Typography>
      <Grid container spacing={4}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product._id}>
            <Card className="glass-card" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="200"
                image={product.image}
                alt={product.name}
              />
              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography gutterBottom variant="h6" component="h2" sx={{ fontWeight: 600, m: 0 }}>
                  {product.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {product.brand}
                </Typography>
                <Typography variant="h6" color="secondary" sx={{ fontWeight: 700, mb: 2 }}>
                  ${product.price}
                </Typography>
                <Box sx={{ mt: 'auto' }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    color="primary"
                    component={Link}
                    to={`/products/${product._id}`}
                    sx={{ borderRadius: 2 }}
                  >
                    View Details
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Products;
