import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const query = searchParams.get('q');

  useEffect(() => {
    if (query) {
      searchCharacters(query);
    }
  }, [query]);

  const searchCharacters = async (searchTerm) => {
    setLoading(true);
    try {
      const response = await fetch(`https://swapi.dev/api/people/?search=${encodeURIComponent(searchTerm)}`);
      const data = await response.json();
      setResults(data.results);
    } catch (error) {
      console.error('Error searching characters:', error);
    }
    setLoading(false);
  };

  const getCharacterId = (url) => {
    const match = url.match(/\/people\/(\d+)\//);
    return match ? match[1] : null;
  };

  if (loading) return <div className="loading">Searching...</div>;

  return (
    <div className="search-results">
      <h2>Search Results for "{query}"</h2>
      {results.length === 0 ? (
        <p>No characters found matching your search.</p>
      ) : (
        <div className="characters-grid">
          {results.map((character) => (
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
      )}
    </div>
  );
};

export default SearchResults;