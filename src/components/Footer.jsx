import React from 'react';
import { Box, Container, Grid, Typography, Link, IconButton, Divider, TextField, Button, Stack, useTheme } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import PetsIcon from '@mui/icons-material/Pets';
import SendIcon from '@mui/icons-material/Send';

const Footer = () => {
  const theme = useTheme();

  return (
    <Box sx={{ 
      background: 'linear-gradient(to right bottom, #0F172A, #1E293B)', 
      color: '#F8FAFC', 
      pt: { xs: 8, md: 10 }, 
      pb: 4, 
      mt: 'auto',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Brand Accent Blob */}
      <Box sx={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(255,112,67,0.12) 0%, rgba(255,112,67,0) 70%)',
        borderRadius: '50%',
        zIndex: 0
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={6}>
          {/* Brand & Newsletter Section */}
          <Grid item xs={12} md={4}>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <PetsIcon sx={{ color: '#FF7043', fontSize: 32 }} />
              <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
                Paws<span style={{ color: '#FF7043' }}>&</span>Cart
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#94A3B8', mb: 4, lineHeight: 1.8, fontSize: '1rem' }}>
              Your ultimate premium pet shop experience. Connecting animal lovers with beautiful companions and top-tier pet care products globally.
            </Typography>
            
            <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600, color: '#E2E8F0', letterSpacing: 0.5, textTransform: 'uppercase' }}>
              Subscribe to our Newsletter
            </Typography>
            <Box component="form" sx={{ display: 'flex', gap: 1, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
              <TextField 
                placeholder="Enter your email address" 
                size="small" 
                fullWidth 
                variant="outlined"
                sx={{ 
                  bgcolor: 'rgba(255,255,255,0.03)', 
                  input: { color: '#fff' },
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' },
                  '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3) !important' },
                  '&.Mui-focused fieldset': { borderColor: '#FF7043 !important' }
                }}
              />
              <Button variant="contained" color="primary" sx={{ minWidth: '48px', px: 2, boxShadow: '0 4px 14px 0 rgba(255, 112, 67, 0.4)' }}>
                <SendIcon fontSize="small" />
              </Button>
            </Box>
          </Grid>

          {/* Intentional Desktop Spacing */}
          <Grid item xs={0} md={1}></Grid>

          {/* Links Section 1 */}
          <Grid item xs={12} sm={4} md={2}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3, color: '#F1F5F9', letterSpacing: 0.5 }}>
              Explore
            </Typography>
            <Stack spacing={2.5}>
              {['Adopt a Pet', 'Premium Pet Food', 'Toys & Accessories', 'Habitats & Tanks'].map((item) => (
                <Link key={item} href="#" underline="none" sx={{ 
                  color: '#94A3B8', 
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  transition: 'all 0.2s ease-in-out',
                  display: 'inline-block',
                  width: 'fit-content',
                  '&:hover': { color: '#FF7043', transform: 'translateX(6px)' }
                }}>
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Links Section 2 */}
          <Grid item xs={12} sm={4} md={2}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3, color: '#F1F5F9', letterSpacing: 0.5 }}>
              My Account
            </Typography>
            <Stack spacing={2.5}>
              {['Profile Dashboard', 'Shopping Cart', 'Order History', 'Saved Addresses'].map((item) => (
                <Link key={item} href="#" underline="none" sx={{ 
                  color: '#94A3B8', 
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  transition: 'all 0.2s ease-in-out',
                  display: 'inline-block',
                  width: 'fit-content',
                  '&:hover': { color: '#FF7043', transform: 'translateX(6px)' }
                }}>
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Links Section 3 */}
          <Grid item xs={12} sm={4} md={3}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3, color: '#F1F5F9', letterSpacing: 0.5 }}>
              Customer Service
            </Typography>
            <Stack spacing={2.5}>
              {['Track Shipment', 'Shipping Policy', 'Returns & Refunds', '24/7 Support'].map((item) => (
                <Link key={item} href="#" underline="none" sx={{ 
                  color: '#94A3B8', 
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  transition: 'all 0.2s ease-in-out',
                  display: 'inline-block',
                  width: 'fit-content',
                  '&:hover': { color: '#FF7043', transform: 'translateX(6px)' }
                }}>
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 5, borderColor: 'rgba(255,255,255,0.06)' }} />
        
        {/* Bottom Footer Area */}
        <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'center', md: 'center' }} gap={3}>
          <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 500 }}>
            &copy; {new Date().getFullYear()} Paws&Cart Inc. All right reserved.
          </Typography>
          
          <Stack direction="row" spacing={2} alignItems="center">
            <IconButton size="small" sx={{ color: '#94A3B8', transition: '0.2s', '&:hover': { color: '#FF7043', bgcolor: 'rgba(255,112,67,0.15)', transform: 'scale(1.1)' } }}>
              <FacebookIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: '#94A3B8', transition: '0.2s', '&:hover': { color: '#FF7043', bgcolor: 'rgba(255,112,67,0.15)', transform: 'scale(1.1)' } }}>
              <TwitterIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: '#94A3B8', transition: '0.2s', '&:hover': { color: '#FF7043', bgcolor: 'rgba(255,112,67,0.15)', transform: 'scale(1.1)' } }}>
              <InstagramIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: '#94A3B8', transition: '0.2s', '&:hover': { color: '#FF7043', bgcolor: 'rgba(255,112,67,0.15)', transform: 'scale(1.1)' } }}>
              <YouTubeIcon fontSize="small" />
            </IconButton>
          </Stack>

          <Stack direction="row" spacing={4} sx={{ mt: { xs: 2, md: 0 } }}>
            <Link href="#" color="inherit" underline="none" sx={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600, transition: '0.2s', '&:hover': { color: '#F1F5F9' } }}>Privacy Policy</Link>
            <Link href="#" color="inherit" underline="none" sx={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600, transition: '0.2s', '&:hover': { color: '#F1F5F9' } }}>Terms of Service</Link>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
