import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, CircularProgress, Grid, Paper, Chip } from '@mui/material';
import { productApi } from '../services/mockServices';
import { CartContext } from '../context/CartContext';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    productApi.getProduct(id).then((res) => {
      setProduct(res.data);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return <Box display="flex" justifyContent="center" mt={8}><CircularProgress /></Box>;
  }

  if (!product) return <Typography>Product not found</Typography>;

  return (
    <Box sx={{ mt: 4 }} className="animate-fade-in">
      <Button variant="text" onClick={() => navigate(-1)} sx={{ mb: 2 }}>&larr; Back</Button>
      <Paper className="glass-panel" sx={{ p: { xs: 2, md: 4 }, borderRadius: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box 
              component="img"
              src={product.image}
              alt={product.name}
              sx={{ width: '100%', borderRadius: 4, objectFit: 'cover', height: { xs: 300, md: 450 } }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }} className="gradient-text">
              {product.name}
            </Typography>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Brand: {product.brand}
            </Typography>
            <Typography variant="h4" color="secondary" gutterBottom sx={{ fontWeight: 600 }}>
              ${product.price}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
              <Chip label={product.category} color="primary" />
              <Chip label={product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'} variant="outlined" color={product.stock > 0 ? "success" : "error"} />
            </Box>
            <Typography variant="body1" paragraph color="text.secondary" sx={{ fontSize: '1.1rem', flexGrow: 1 }}>
              {product.description}
            </Typography>
            
            {product.variants && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Variants:</Typography>
                <Box display="flex" gap={1}>
                  {product.variants.map((v) => (
                    <Chip key={v} label={v} variant="outlined" clickable />
                  ))}
                </Box>
              </Box>
            )}

            <Button
              variant="contained"
              color="secondary"
              size="large"
              startIcon={<ShoppingCartIcon />}
              onClick={() => addToCart(product, 'product')}
              disabled={product.stock === 0}
              sx={{ py: 2, fontSize: '1.1rem', borderRadius: 2 }}
            >
              Add to Cart
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default ProductDetail;
