import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved user/token on mount
    const savedUser = localStorage.getItem('petShopUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock login logic
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@petshop.com' && password === 'admin') {
          const adminUser = { id: 1, name: 'Admin User', email, role: 'Admin', token: 'mock-jwt-admin-token' };
          setUser(adminUser);
          localStorage.setItem('petShopUser', JSON.stringify(adminUser));
          resolve(adminUser);
        } else if (email && password) {
          const normalUser = { id: 2, name: 'Regular User', email, role: 'User', token: 'mock-jwt-user-token' };
          setUser(normalUser);
          localStorage.setItem('petShopUser', JSON.stringify(normalUser));
          resolve(normalUser);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 800);
    });
  };

  const register = async (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = { id: Date.now(), ...userData, role: 'User', token: 'mock-jwt-new-token' };
        setUser(newUser);
        localStorage.setItem('petShopUser', JSON.stringify(newUser));
        resolve(newUser);
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('petShopUser');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
