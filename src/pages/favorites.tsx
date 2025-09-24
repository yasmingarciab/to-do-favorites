import { useFavorites } from "../context/FavoritesContext";
import TaskCard from "../components/TaskCard";

export default function Favoritos() {
  const { favorites } = useFavorites();

  return (
    <div>
      <h1 style={{ margin: "2.7rem", color: "rgb(58, 2, 41)" }} >Favoritos</h1>
      {favorites.length === 0 ? (
        <p>Nenhum item favoritado.</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", margin: "2rem" }}>
          {favorites.map((item) => (
            <TaskCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}