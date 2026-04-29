import React from 'react';
import styled from 'styled-components';

/**
 * Footer component
 * Displays footer information and links
 */

const FooterWrapper = styled.footer`
  background: #1a1a1a;
  color: #999;
  padding: 3rem 0 1rem;
  margin-top: 4rem;
  border-top: 1px solid #333;
`;

const FooterContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SectionTitle = styled.h4`
  color: white;
  font-size: 1rem;
  margin: 0;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const FooterLink = styled.a`
  color: #999;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: #e50914;
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid #333;
  padding-top: 2rem;
  text-align: center;
  font-size: 0.9rem;
  
  p {
    margin: 0.5rem 0;
  }
`;

/**
 * Footer component
 * Displays footer links and copyright information
 */
const Footer = () => {
  return (
    <FooterWrapper>
      <FooterContent>
        <FooterGrid>
          {/* About Section */}
          <FooterSection>
            <SectionTitle>About MovieHub</SectionTitle>
            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: '1.6' }}>
              Your premier destination for movies. Explore, discover, and watch your favorite films.
            </p>
          </FooterSection>

          {/* Explore Section */}
          <FooterSection>
            <SectionTitle>Explore</SectionTitle>
            <FooterLink href="#trending">Trending</FooterLink>
            <FooterLink href="#popular">Popular</FooterLink>
            <FooterLink href="#toprated">Top Rated</FooterLink>
          </FooterSection>

          {/* Support Section */}
          <FooterSection>
            <SectionTitle>Support</SectionTitle>
            <FooterLink href="#help">Help Center</FooterLink>
            <FooterLink href="#contact">Contact Us</FooterLink>
            <FooterLink href="#faq">FAQ</FooterLink>
          </FooterSection>

          {/* Legal Section */}
          <FooterSection>
            <SectionTitle>Legal</SectionTitle>
            <FooterLink href="#privacy">Privacy Policy</FooterLink>
            <FooterLink href="#terms">Terms of Service</FooterLink>
            <FooterLink href="#cookies">Cookies</FooterLink>
          </FooterSection>
        </FooterGrid>

        <FooterBottom>
          <p>&copy; 2024 MovieHub. All rights reserved.</p>
          <p>Built with React, styled-components, and ❤️</p>
        </FooterBottom>
      </FooterContent>
    </FooterWrapper>
  );
};

export default Footer;
