import React, { useState } from 'react';
import { AppGrid } from '../components/AppGrid';
import { Auth } from '../components/Auth';

export const Home = () => {
  const [showAuth, setShowAuth] = useState(false);

  return (
    <>
      <AppGrid onAuthRequired={() => setShowAuth(true)} />
      
      {showAuth && (
        <Auth onClose={() => setShowAuth(false)} />
      )}
    </>
  );
};