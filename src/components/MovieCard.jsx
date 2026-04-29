import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

/**
 * MovieCard component
 * Displays a single movie card with poster, title, and description
 * Supports hover effects and navigation to detail page
 */

// Styled Components
const CardWrapper = styled(Link)`
  text-decoration: none;
  color: inherit;
  height: 100%;
`;

const CardContainer = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  }
`;

const PosterContainer = styled.div`
  position: relative;
  width: 100%;
  padding-top: 150%; /* 2:3 aspect ratio */
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const PosterImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
  
  ${CardContainer}:hover & {
    transform: scale(1.05);
  }
`;

const ContentWrapper = styled.div`
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const MovieTitle = styled.h3`
  font-size: 1.1rem;
  margin: 0 0 0.75rem 0;
  color: #1a1a1a;
  font-weight: 700;
  line-height: 1.3;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const MovieDescription = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin: 0;
  line-height: 1.5;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  flex-grow: 1;
`;

const MovieMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #f0f0f0;
  font-size: 0.85rem;
`;

const Rating = styled.span`
  background-color: #ffc107;
  color: #333;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;

const Year = styled.span`
  color: #999;
`;

/**
 * MovieCard component
 * @param {Object} movie - Movie object containing id, title, posterUrl, description, year, rating
 */
const MovieCard = ({ movie }) => {
  return (
    <CardWrapper to={`/movie/${movie.id}`}>
      <CardContainer>
        <PosterContainer>
          <PosterImage 
            src={movie.posterUrl} 
            alt={movie.title}
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450"%3E%3Crect fill="%23ddd" width="300" height="450"/%3E%3Ctext x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%23999" font-size="18"%3EImage Not Available%3C/text%3E%3C/svg%3E';
            }}
          />
        </PosterContainer>
        <ContentWrapper>
          <div>
            <MovieTitle>{movie.title}</MovieTitle>
            <MovieDescription>{movie.description}</MovieDescription>
          </div>
          <MovieMeta>
            <Year>{movie.year}</Year>
            <Rating>★ {movie.rating}</Rating>
          </MovieMeta>
        </ContentWrapper>
      </CardContainer>
    </CardWrapper>
  );
};

export default MovieCard;
