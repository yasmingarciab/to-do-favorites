interface FavoriteButtonProps {
    isFavorite: boolean;
    onClick: () => void;
  }
  
  export default function FavoriteButton({ isFavorite, onClick }: FavoriteButtonProps) {
    return (
      <button
        onClick={onClick}
        style={{
          background: "transparent",
          border: "none",
          cursor: "pointer",
          fontSize: "24px",
          color: isFavorite ? "yellow" : "gray",
          transition: "color 0.2s",
           outline: "none" 
        }}
        aria-label={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      >
        {isFavorite ? "★" : "☆"}
      </button>
    );
  }