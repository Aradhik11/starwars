import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';

const Sidebar = () => {
  const { favorites, removeFavorite } = useFavorites();

  const getCharacterId = (url) => {
    const match = url.match(/\/people\/(\d+)\//);
    return match ? match[1] : null;
  };

  return (
    <aside className="sidebar">
      <h3>Favorites</h3>
      {favorites.length === 0 ? (
        <p>No favorites yet</p>
      ) : (
        <ul className="favorites-list">
          {favorites.map((character) => (
            <li key={character.url} className="favorite-item">
              <Link to={`/character/${getCharacterId(character.url)}`} className="favorite-link">
                {character.name}
              </Link>
              <button
                onClick={() => removeFavorite(character.url)}
                className="remove-favorite"
                title="Remove from favorites"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
};

export default Sidebar;