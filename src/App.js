import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Homepage from './pages/Homepage';
import CharacterDetails from './pages/CharacterDetails';
import SearchResults from './pages/SearchResults';
import { FavoritesProvider } from './hooks/useFavorites';

function App() {
  return (
    <FavoritesProvider>
      <Router>
        <div className="app">
          <Header />
          <div className="app-content">
            <Sidebar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/character/:id" element={<CharacterDetails />} />
                <Route path="/search" element={<SearchResults />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </FavoritesProvider>
  );
}

export default App;