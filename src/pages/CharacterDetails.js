import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';

const CharacterDetails = () => {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    fetchCharacter();
  }, [id]);

  const fetchCharacter = async () => {
    setLoading(true);
    try {
      const response = await fetch(`https://swapi.dev/api/people/${id}/`);
      const characterData = await response.json();
      setCharacter(characterData);

      const filmPromises = characterData.films.map(filmUrl => fetch(filmUrl).then(res => res.json()));
      const filmsData = await Promise.all(filmPromises);
      setFilms(filmsData);
    } catch (error) {
      console.error('Error fetching character:', error);
    }
    setLoading(false);
  };

  const handleFavoriteToggle = () => {
    if (isFavorite(character.url)) {
      removeFavorite(character.url);
    } else {
      addFavorite(character);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!character) return <div>Character not found</div>;

  return (
    <div className="character-details">
      <div className="character-header">
        <h2>{character.name}</h2>
        <button
          onClick={handleFavoriteToggle}
          className={`favorite-btn ${isFavorite(character.url) ? 'favorited' : ''}`}
        >
          {isFavorite(character.url) ? '★' : '☆'}
        </button>
      </div>
      
      <div className="character-info">
        <p><strong>Birth Year:</strong> {character.birth_year}</p>
        <p><strong>Gender:</strong> {character.gender}</p>
        <p><strong>Height:</strong> {character.height} cm</p>
        <p><strong>Mass:</strong> {character.mass} kg</p>
        <p><strong>Hair Color:</strong> {character.hair_color}</p>
        <p><strong>Skin Color:</strong> {character.skin_color}</p>
        <p><strong>Eye Color:</strong> {character.eye_color}</p>
      </div>

      <div className="films-section">
        <h3>Films</h3>
        <ul className="films-list">
          {films.map((film) => (
            <li key={film.url}>
              <strong>{film.title}</strong> - Episode {film.episode_id} ({film.release_date})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CharacterDetails;