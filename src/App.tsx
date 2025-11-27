import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

export interface OCRResult {
  id: string;
  fileName: string;
  imageUrl: string;
  uploadDate: string;
  uploadedBy: string;
  status: 'processing' | 'completed' | 'failed' | 'pending';
  data: {
    idNumber: string;
    fullName: string;
    dateOfBirth: string;
    gender: string;
    nationality: string;
    placeOfOrigin: string;
    placeOfResidence: string;
    expiryDate: string;
  };
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);

  const handleLogin = (email: string, password: string) => {
    // Mock login - no validation
    setUser({
      email,
      name: email.split('@')[0]
    });
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return <Dashboard user={user!} onLogout={handleLogout} />;
}