# Star Wars API Frontend

A React-based frontend application that displays Star Wars character information using the SWAPI (Star Wars API).

## Features

- **Homepage**: Paginated list of Star Wars characters
- **Character Details**: Detailed information about each character including films they appeared in
- **Search**: Real-time search functionality as you type
- **Favorites**: Add/remove characters to/from favorites with localStorage persistence
- **Responsive Design**: Clean, Star Wars-themed UI

## Technologies Used

- React 18 (Functional Components)
- React Router DOM for navigation
- SCSS for styling
- Local Storage for data persistence
- SWAPI (https://swapi.dev/) for data

## Installation and Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Aradhik11/starwars.git
   cd assessment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install SASS for SCSS support**
   ```bash
   npm install sass
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Search bar and navigation
│   └── Sidebar.js         # Favorites list
├── pages/
│   ├── Homepage.js        # Paginated character list
│   ├── CharacterDetails.js # Individual character details
│   └── SearchResults.js   # Search results display
├── hooks/
│   └── useFavorites.js    # Favorites management with localStorage
├── styles/
│   └── index.scss         # Main stylesheet
└── App.js                 # Main app component with routing
```

## Key Features Implementation

### Real-time Search
- Search automatically triggers as user types in the header
- Uses SWAPI search endpoint
- Navigates to search results page

### Favorites Management
- Add/remove characters from favorites
- Persisted in localStorage
- Accessible from sidebar on all pages
- Click to navigate to character details

### Pagination
- Homepage displays paginated character list
- Previous/Next navigation
- Handles API pagination seamlessly

### Character Details
- Displays comprehensive character information
- Shows all films the character appeared in
- Favorite/unfavorite toggle button

## API Integration

This app uses the Star Wars API (SWAPI) available at https://swapi.dev/

Main endpoints used:
- `GET /api/people/` - List characters with pagination
- `GET /api/people/{id}/` - Get character details
- `GET /api/people/?search={query}` - Search characters
- `GET /api/films/{id}/` - Get film details

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

