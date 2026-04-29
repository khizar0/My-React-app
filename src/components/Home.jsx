import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import MovieCard from './MovieCard';
import { Container, PageTitle, MovieGrid, LoadingSpinner } from '../styles/GlobalStyles';
import moviesData from '../data/movies.json';

/**
 * Home component
 * Displays all movies in a responsive grid layout
 * Fetches movie data from JSON file and renders MovieCard components
 */

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
`;

const ErrorMessage = styled.div`
  background-color: #fee;
  border: 1px solid #fcc;
  color: #c00;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  margin: 2rem 0;
`;

const Home = () => {
  // State management for movies and loading status
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * useEffect Hook
   * Simulates fetching movie data from an API or JSON file
   * In production, you would replace this with an actual API call
   */
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        // Simulate network delay for demonstration
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Load movies from JSON data
        setMovies(moviesData);
        setError(null);
      } catch (err) {
        setError('Failed to load movies. Please try again later.');
        console.error('Error loading movies:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Render loading state
  if (loading) {
    return (
      <Container>
        <PageTitle>Movies</PageTitle>
        <LoadingContainer>
          <LoadingSpinner />
        </LoadingContainer>
      </Container>
    );
  }

  // Render error state
  if (error) {
    return (
      <Container>
        <PageTitle>Movies</PageTitle>
        <ErrorMessage>{error}</ErrorMessage>
      </Container>
    );
  }

  // Render movies grid
  return (
    <Container>
      <PageTitle>Popular Movies</PageTitle>
      {movies.length > 0 ? (
        <MovieGrid>
          {/* Map through movies array and render MovieCard for each */}
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </MovieGrid>
      ) : (
        <ErrorMessage>No movies found. Please try again later.</ErrorMessage>
      )}
    </Container>
  );
};

export default Home;
