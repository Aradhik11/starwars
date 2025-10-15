import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Homepage = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);

  useEffect(() => {
    fetchCharacters(`https://swapi.dev/api/people/?page=${currentPage}`);
  }, [currentPage]);

  const fetchCharacters = async (url) => {
    setLoading(true);
    try {
      const response = await fetch(url);
      const data = await response.json();
      setCharacters(data.results);
      setNextPage(data.next);
      setPrevPage(data.previous);
    } catch (error) {
      console.error('Error fetching characters:', error);
    }
    setLoading(false);
  };

  const getCharacterId = (url) => {
    const match = url.match(/\/people\/(\d+)\//);
    return match ? match[1] : null;
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="homepage">
      <h2>Star Wars Characters</h2>
      <div className="characters-grid">
        {characters.map((character) => (
          <Link
            key={character.url}
            to={`/character/${getCharacterId(character.url)}`}
            className="character-card"
          >
            <h3>{character.name}</h3>
            <p>Birth Year: {character.birth_year}</p>
            <p>Gender: {character.gender}</p>
          </Link>
        ))}
      </div>
      <div className="pagination">
        <button
          onClick={() => setCurrentPage(prev => prev - 1)}
          disabled={!prevPage}
          className="pagination-btn"
        >
          Previous
        </button>
        <span>Page {currentPage}</span>
        <button
          onClick={() => setCurrentPage(prev => prev + 1)}
          disabled={!nextPage}
          className="pagination-btn"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Homepage;