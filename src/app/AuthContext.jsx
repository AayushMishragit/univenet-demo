import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated on mount
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('currentUser');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check for default admin
    if (email === 'admin@unievent.com' && password === 'admin123') {
      let adminUser = users.find(u => u.email === 'admin@unievent.com');
      
      if (!adminUser) {
        // Create admin user if doesn't exist
        adminUser = {
          id: 'admin-' + Date.now().toString(),
          name: 'Admin User',
          email: 'admin@unievent.com',
          password: 'admin123',
          phone: '0000000000',
          college: 'UniEvent Admin',
          role: 'admin',
          createdAt: new Date().toISOString()
        };
        users.push(adminUser);
        localStorage.setItem('users', JSON.stringify(users));
      }
      
      const token = btoa(`${email}:${Date.now()}`);
      localStorage.setItem('authToken', token);
      localStorage.setItem('currentUser', JSON.stringify(adminUser));
      setUser(adminUser);
      setIsAuthenticated(true);
      return { success: true };
    }
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      const token = btoa(`${email}:${Date.now()}`);
      localStorage.setItem('authToken', token);
      localStorage.setItem('currentUser', JSON.stringify(user));
      setUser(user);
      setIsAuthenticated(true);
      return { success: true };
    }
    
    return { success: false, error: 'Invalid email or password' };
  };

  const register = (userData) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email already exists
    if (users.find(u => u.email === userData.email)) {
      return { success: false, error: 'Email already registered' };
    }
    
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      role: 'user', // Default role
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    setUser(null);
    setIsAuthenticated(false);
  };

  const isAdmin = () => {
    return user?.role === 'admin' || user?.email === 'admin@unievent.com';
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, register, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};