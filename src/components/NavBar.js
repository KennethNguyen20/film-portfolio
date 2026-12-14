import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function NavBar() {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';

  return (
    <header className={`site-header${isHomePage ? ' site-header-home' : ''}`}>
      <Link to="/" className="site-heading" aria-label="Kenneth Nguyen, home">
        <span className="site-name">KENNETH NGUYEN</span>
      </Link>
      <nav className="site-navigation" aria-label="Main navigation">
        <a
          href="/"
          onClick={() => window.sessionStorage.setItem('scrollToWork', 'true')}
        >
          Work
        </a>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default NavBar;

