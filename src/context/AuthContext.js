import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Register with email and password
  const register = (name, email, password) => {
    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem('promptforge_users') || '[]');

    // Check if email already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      throw new Error('Email already registered. Please login.');
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In real app, hash this password
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem('promptforge_users', JSON.stringify(users));

    // Auto login after register
    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem('promptforge_current_user', JSON.stringify(userWithoutPassword));
    setCurrentUser(userWithoutPassword);

    return userWithoutPassword;
  };

  // Login with email and password
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('promptforge_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      throw new Error('Invalid email or password. Please try again.');
    }

    const { password: _, ...userWithoutPassword } = user;
    localStorage.setItem('promptforge_current_user', JSON.stringify(userWithoutPassword));
    setCurrentUser(userWithoutPassword);

    return userWithoutPassword;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('promptforge_current_user');
    setCurrentUser(null);
  };

  // Check if user is already logged in on page load
  useEffect(() => {
    const savedUser = localStorage.getItem('promptforge_current_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const value = {
    currentUser,
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};