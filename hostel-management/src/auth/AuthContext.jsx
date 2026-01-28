import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for existing session
    const storedUser = localStorage.getItem('hostel_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    console.log('AuthContext.login called with:', userData);
    // userData structure: { token, user: { id, name, email, role } }
    const userToStore = {
      token: userData.token,
      id: userData.user.id,
      name: userData.user.name,
      email: userData.user.email,
      role: userData.user.role
    };
    setUser(userToStore);
    localStorage.setItem('hostel_user', JSON.stringify(userToStore));
    console.log('User stored in localStorage:', userToStore);
    console.log('User state updated:', userToStore);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hostel_user');
  };

  const isAdmin = user?.role === 'admin';
  const isStudent = user?.role === 'student';

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin, isStudent, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
