import React, { createContext, useState } from 'react';
import { getRoleRedirectPath } from '../utils/roleRedirect';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext({});

export function AuthProvider({ children }) {
  
  const [currentUser, setCurrentUser] = useState(() => {
    const storedUser = localStorage.getItem('@MeuSaaS:user');
    const storedToken = localStorage.getItem('@MeuSaaS:token');
    
    if (storedUser && storedToken) {
      try {
        return JSON.parse(storedUser);
      } catch (e) {
        return null; 
      }
    }
    return null;
  });

  const navigate = useNavigate();

  const login = (userData, token) => {
    localStorage.setItem('@MeuSaaS:token', token);
    localStorage.setItem('@MeuSaaS:user', JSON.stringify(userData));
    
    // Atualiza o estado com o seu nome original
    setCurrentUser(userData);
    
    navigate(getRoleRedirectPath(userData.role));
  };

  const logout = () => {
    localStorage.removeItem('@MeuSaaS:token');
    localStorage.removeItem('@MeuSaaS:user');
    setCurrentUser(null);
    navigate('/');
  };

  return (
    // Exportando apenas o currentUser original e limpo
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}