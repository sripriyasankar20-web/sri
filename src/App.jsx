import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Container, Box } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './components/ProtectedRoute';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Pets from './pages/Pets';
import PetDetail from './pages/PetDetail';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import ShipmentTracking from './pages/ShipmentTracking';

import AdminLayout from './pages/Admin/AdminLayout';
import ManagePets from './pages/Admin/ManagePets';
import ManageProducts from './pages/Admin/ManageProducts';
import ManageOrders from './pages/Admin/ManageOrders';
import ManageUsers from './pages/Admin/ManageUsers';
import EditPet from './pages/EditPet'; // Keeping for backwards compatibility right now
import AddPet from './pages/AddPet';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#ff7043', // Vibrant Orange
    },
    secondary: {
      main: '#26a69a', // Playful Teal
    },
    background: {
      default: '#fdfbfb',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Outfit", sans-serif',
    button: {
      textTransform: 'none',
      fontWeight: 500,
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        }
      }
    }
  },
});

// Layouts to control which pages get the Footer
const MainLayout = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Navbar />
    <Container maxWidth="lg" sx={{ mb: 8, flexGrow: 1 }}>
      <Outlet />
    </Container>
    <Footer />
  </Box>
);

const NoFooterLayout = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Navbar />
    <Container maxWidth="lg" sx={{ mb: 8, flexGrow: 1 }}>
      <Outlet />
    </Container>
  </Box>
);

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <CartProvider>
          <Router>
            <Routes>
              
              {/* Core Application Pages (With Footer) */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/pets" element={<Pets />} />
                <Route path="/pets/:id" element={<PetDetail />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                
                {/* Protected standard views */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/payment" element={<Payment />} />
                  <Route path="/tracking" element={<ShipmentTracking />} />
                </Route>
              </Route>

              {/* Utility & Auth Pages (No Footer) */}
              <Route element={<NoFooterLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Admin Interface */}
                <Route path="/admin" element={<ProtectedRoute adminOnly={true} />}>
                  <Route element={<AdminLayout />}>
                    <Route index element={<ManagePets />} />
                    <Route path="pets" element={<ManagePets />} />
                    <Route path="pets/add" element={<AddPet />} />
                    <Route path="pets/edit/:id" element={<EditPet />} />
                    <Route path="products" element={<ManageProducts />} />
                    <Route path="orders" element={<ManageOrders />} />
                    <Route path="users" element={<ManageUsers />} />
                  </Route>
                </Route>
              </Route>

            </Routes>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
