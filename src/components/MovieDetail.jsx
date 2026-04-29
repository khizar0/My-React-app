import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import { Container, Button } from '../styles/GlobalStyles';
import moviesData from '../data/movies.json';

/**
 * MovieDetail component
 * Displays full movie information with trailer player
 * Accessible via /movie/:id route
 */

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #e50914;
  text-decoration: none;
  font-weight: 600;
  margin-bottom: 2rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: #c40812;
  }
`;

const DetailContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 3rem;
  margin: 2rem 0;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const PosterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const MoviePoster = styled.img`
  width: 100%;
  max-width: 320px;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  object-fit: cover;
`;

const RatingBadge = styled.div`
  background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%);
  color: #333;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  font-weight: 700;
  font-size: 1.2rem;
  box-shadow: 0 4px 12px rgba(255, 193, 7, 0.3);
`;

const ContentSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #1a1a1a;
  margin: 0;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const MetaInfo = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  font-size: 1.1rem;
  color: #666;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const MetaItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  
  strong {
    color: #1a1a1a;
  }
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: #333;
  margin: 0;
`;

const GenreList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const GenreTag = styled.span`
  background-color: #f0f0f0;
  color: #333;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
`;

const TrailerSection = styled.div`
  margin-top: 2rem;
  background: #f5f5f5;
  padding: 2rem;
  border-radius: 12px;
`;

const TrailerTitle = styled.h2`
  font-size: 1.5rem;
  color: #1a1a1a;
  margin: 0 0 1.5rem 0;
`;

const TrailerPlayer = styled.div`
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  height: 0;
  overflow: hidden;
  border-radius: 8px;
  
  iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
    border-radius: 8px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const ErrorContainer = styled.div`
  background-color: #fee;
  border: 1px solid #fcc;
  color: #c00;
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

/**
 * MovieDetail component
 * Displays full movie information with trailer
 */
const MovieDetail = () => {
  // Extract movie ID from URL parameters
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * useEffect Hook
   * Fetches movie details based on ID parameter
   */
  useEffect(() => {
    const fetchMovieDetail = async () => {
      try {
        setLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Find movie by ID from data
        const foundMovie = moviesData.find(m => m.id === parseInt(id));
        
        if (foundMovie) {
          setMovie(foundMovie);
          setError(null);
        } else {
          setError('Movie not found');
        }
      } catch (err) {
        setError('Failed to load movie details');
        console.error('Error loading movie:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetail();
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <Container>
        <BackLink to="/"><span>← Back to Movies</span></BackLink>
        <p style={{ textAlign: 'center', padding: '2rem' }}>Loading...</p>
      </Container>
    );
  }

  // Error or not found state
  if (error || !movie) {
    return (
      <Container>
        <BackLink to="/"><span>← Back to Movies</span></BackLink>
        <ErrorContainer>
          <h2>⚠️ {error || 'Movie Not Found'}</h2>
          <p>Sorry, we couldn't find the movie you're looking for.</p>
          <Link to="/" style={{ marginTop: '1rem', textDecoration: 'none' }}>
            <Button $primary>Return to Home</Button>
          </Link>
        </ErrorContainer>
      </Container>
    );
  }

  // Success state - render movie details
  return (
    <Container>
      <BackLink to="/">← Back to Movies</BackLink>
      
      <DetailContainer>
        {/* Left Column - Poster and Rating */}
        <PosterSection>
          <MoviePoster 
            src={movie.posterUrl} 
            alt={movie.title}
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450"%3E%3Crect fill="%23ddd" width="300" height="450"/%3E%3Ctext x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%23999" font-size="18"%3EImage Not Available%3C/text%3E%3C/svg%3E';
            }}
          />
          <RatingBadge>
            <div>⭐ Rating</div>
            <div style={{ fontSize: '1.8rem', marginTop: '0.5rem' }}>{movie.rating}</div>
          </RatingBadge>
        </PosterSection>

        {/* Right Column - Movie Info */}
        <ContentSection>
          <Title>{movie.title}</Title>
          
          {/* Movie Metadata */}
          <MetaInfo>
            <MetaItem>
              <strong>Year</strong>
              <span>{movie.year}</span>
            </MetaItem>
            <MetaItem>
              <strong>Duration</strong>
              <span>{movie.duration}</span>
            </MetaItem>
            <MetaItem>
              <strong>Director</strong>
              <span>{movie.director}</span>
            </MetaItem>
          </MetaInfo>

          {/* Full Description */}
          <div>
            <strong style={{ color: '#1a1a1a', fontSize: '1.1rem' }}>Synopsis</strong>
            <Description>{movie.fullDescription}</Description>
          </div>

          {/* Cast Information */}
          <MetaItem>
            <strong style={{ color: '#1a1a1a', fontSize: '1.1rem' }}>Cast</strong>
            <span>{movie.cast.join(', ')}</span>
          </MetaItem>

          {/* Genres */}
          <div>
            <strong style={{ color: '#1a1a1a', fontSize: '1.1rem', display: 'block', marginBottom: '0.75rem' }}>
              Genres
            </strong>
            <GenreList>
              {movie.genre.map((g, idx) => (
                <GenreTag key={idx}>{g}</GenreTag>
              ))}
            </GenreList>
          </div>

          {/* Action Buttons */}
          <ButtonGroup>
            <Button $primary onClick={() => {
              const trailerSection = document.getElementById('trailer-section');
              trailerSection?.scrollIntoView({ behavior: 'smooth' });
            }}>
              ▶ Watch Trailer
            </Button>
            <Button>Add to Watchlist</Button>
          </ButtonGroup>
        </ContentSection>
      </DetailContainer>

      {/* Trailer Section */}
      <TrailerSection id="trailer-section">
        <TrailerTitle>Watch Trailer</TrailerTitle>
        <TrailerPlayer>
          <iframe
            src={movie.trailerUrl}
            title={`${movie.title} Trailer`}
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        </TrailerPlayer>
      </TrailerSection>
    </Container>
  );
};

export default MovieDetail;
