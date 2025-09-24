import { createContext, useContext, useState } from "react";
import type { task } from "../types";

type FavoritesContextType = {
  favorites: task[];
  toggleFavorite: (task: task) => void;
  isFavorite: (task: task) => boolean;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider(props: { children: any }) {
  const [favorites, setFavorites] = useState<task[]>([]);

  const toggleFavorite = (task: task) => {
    const alreadyFavorite = favorites.some(fav => fav.id === task.id);
    if (alreadyFavorite) {
      setFavorites(favorites.filter(fav => fav.id !== task.id));
    } else {
      setFavorites([...favorites, task]);
    }
  };

  const isFavorite = (task: task) => {
    return favorites.some(fav => fav.id === task.id);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {props.children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites must be used within a FavoritesProvider");
  return context;
}
