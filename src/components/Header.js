import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  }, [searchTerm, navigate]);

  useEffect(() => {
    if (location.pathname !== '/search') {
      setSearchTerm('');
    }
  }, [location.pathname]);

  return (
    <header className="header">
      <h1>Star Wars Universe</h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search characters..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
    </header>
  );
};

export default Header;