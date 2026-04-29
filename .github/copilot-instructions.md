<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## MovieHub - React Movie Application

This is a complete React application displaying movies with a grid layout, detail pages, and trailer functionality.

### Project Overview
- **Framework**: React with Vite
- **Routing**: React Router DOM
- **Styling**: styled-components
- **State Management**: React Hooks (useState, useEffect)
- **Data Source**: Local JSON file (src/data/movies.json)

### Key Features Implemented
✅ Responsive movie grid with posters, titles, and descriptions
✅ Detailed movie pages with full information and trailers
✅ React Router for smooth navigation
✅ Functional components with hooks throughout
✅ Styled-components for responsive styling
✅ Error handling and loading states
✅ Clean, commented code

### Project Structure
```
src/
├── components/           # All React components
│   ├── Header.jsx       # Navigation
│   ├── Footer.jsx       # Footer
│   ├── Home.jsx         # Movie grid page
│   ├── MovieCard.jsx    # Movie card component
│   └── MovieDetail.jsx  # Movie details page
├── styles/
│   └── GlobalStyles.js  # Reusable styled components
├── data/
│   └── movies.json      # Movie data
├── App.jsx              # Main app with routes
└── main.jsx             # Entry point
```

### Quick Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Development Guidelines
- All components are functional components
- Use hooks (useState, useEffect, useParams) for state management
- styled-components handles all styling
- Components include detailed comments
- Responsive design with mobile-first approach
- Error boundaries and loading states included

### Styling Approach
- Uses styled-components for CSS-in-JS
- Colors defined in src/index.css CSS variables
- Primary color: #e50914 (Netflix red)
- Responsive breakpoints: 1400px, 1024px, 768px, 480px
- All components mobile-responsive

### To Add More Movies
Edit `src/data/movies.json` and follow the existing movie object structure:
```json
{
  "id": number,
  "title": "Movie Title",
  "posterUrl": "image_url",
  "description": "short description",
  "fullDescription": "longer description",
  "year": 2024,
  "genre": ["Genre1", "Genre2"],
  "rating": 8.5,
  "duration": "120 min",
  "director": "Director Name",
  "cast": ["Actor 1", "Actor 2"],
  "trailerUrl": "youtube_embed_url"
}
```

### Deployment Ready
- Production build tested and working
- All assets optimized
- Can be deployed to Vercel, Netlify, or GitHub Pages
- Run `npm run build` then deploy `dist/` folder
