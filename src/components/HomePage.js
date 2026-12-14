import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NarrativePage from './NarrativePage';
import CommercialPage from './CommercialPage';
import BuildingsImage from '../assets/images/Buildings.png';
import './HomePage.css';

function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return undefined;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  useEffect(() => {
    if (window.sessionStorage.getItem('scrollToWork') !== 'true') return;

    window.sessionStorage.removeItem('scrollToWork');
    const frame = window.requestAnimationFrame(() => {
      document.getElementById('films')?.scrollIntoView({ behavior: 'smooth' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-hero-title">
        <img
          className="home-hero-image"
          src={BuildingsImage}
          alt="Buildings"
        />
        <div className="home-hero-copy">
          <h1 id="home-hero-title">Kenneth Nguyen</h1>
          <p>Writer / Director / Cinematographer</p>
        </div>
      </section>
      <section className="home-section" id="films">
        <NarrativePage />
      </section>
      <section className="home-section" id="commercial">
        <CommercialPage />
      </section>
    </main>
  );
}

export default HomePage;
