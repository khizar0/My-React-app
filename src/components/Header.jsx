import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

/**
 * Header component
 * Main navigation bar for the application
 * Displays logo and navigation links
 */

const HeaderWrapper = styled.header`
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  padding: 1.5rem 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const HeaderContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const LogoLink = styled(Link)`
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const LogoText = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  text-transform: uppercase;
  letter-spacing: 1px;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const LogoIcon = styled.span`
  font-size: 1.8rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;
  
  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: color 0.3s ease;
  position: relative;
  
  &:hover {
    color: #e50914;
  }
  
  &::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -5px;
    left: 0;
    background-color: #e50914;
    transition: width 0.3s ease;
  }
  
  &:hover::after {
    width: 100%;
  }
  
  @media (max-width: 768px) {
    font-size: 0.9rem;
    gap: 1rem;
  }
`;

/**
 * Header component
 * Provides navigation and branding
 */
const Header = () => {
  return (
    <HeaderWrapper>
      <HeaderContent>
        {/* Logo Section */}
        <LogoLink to="/">
          <LogoIcon>🎬</LogoIcon>
          <LogoText>MovieHub</LogoText>
        </LogoLink>
        
        {/* Navigation Links */}
        <Nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/">Popular</NavLink>
          <NavLink to="/">Browse</NavLink>
        </Nav>
      </HeaderContent>
    </HeaderWrapper>
  );
};

export default Header;
