import React, { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

type FavoritesContextType = {
  favorites: string[]; // meal ID strings
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useLocalStorage<string[]>("favorites", []);

  const addFavorite = (id: string) => {
    if (!favorites.includes(id)) setFavorites([...favorites, id]);
  };

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter((f) => f !== id));
  };

  const isFavorite = (id: string) => favorites.includes(id);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
};
