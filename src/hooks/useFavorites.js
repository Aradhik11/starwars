import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('starwars-favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  const addFavorite = (character) => {
    const updated = [...favorites, character];
    setFavorites(updated);
    localStorage.setItem('starwars-favorites', JSON.stringify(updated));
  };

  const removeFavorite = (characterUrl) => {
    const updated = favorites.filter(fav => fav.url !== characterUrl);
    setFavorites(updated);
    localStorage.setItem('starwars-favorites', JSON.stringify(updated));
  };

  const isFavorite = (characterUrl) => {
    return favorites.some(fav => fav.url === characterUrl);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};