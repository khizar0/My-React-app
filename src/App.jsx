import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';

// Import components
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import MovieDetail from './components/MovieDetail';

/**
 * Global Styles using styled-components
 * Reset browser defaults and set up base styling
 */
const GlobalStyle = styled.div`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f8f8f8;
    color: #333;
    line-height: 1.6;
  }

  html, body, #root {
    height: 100%;
  }
`;

const AppWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const MainContent = styled.main`
  flex: 1;
`;

/**
 * App Component
 * Main application component with routing setup
 * 
 * Routes:
 * - / : Home page with movie grid
 * - /movie/:id : Detailed movie page
 * 
 * Features:
 * - React Router DOM for client-side navigation
 * - Functional components with hooks
 * - Responsive design with styled-components
 * - Clean code with comments
 */
function App() {
  return (
    <Router>
      <GlobalStyle>
        <AppWrapper>
          {/* Header Navigation */}
          <Header />
          
          {/* Main Content Area - Routes */}
          <MainContent>
            <Routes>
              {/* Home Route - Display all movies in grid */}
              <Route path="/" element={<Home />} />
              
              {/* Movie Detail Route - Display full movie information and trailer */}
              <Route path="/movie/:id" element={<MovieDetail />} />
              
              {/* Fallback Route for 404 */}
              <Route path="*" element={
                <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                  <h1>404 - Page Not Found</h1>
                  <p>Sorry, the page you're looking for doesn't exist.</p>
                  <a href="/" style={{ 
                    color: '#e50914', 
                    textDecoration: 'none',
                    fontWeight: 'bold'
                  }}>
                    Return to Home
                  </a>
                </div>
              } />
            </Routes>
          </MainContent>
          
          {/* Footer */}
          <Footer />
        </AppWrapper>
      </GlobalStyle>
    </Router>
  );
}

export default App;
