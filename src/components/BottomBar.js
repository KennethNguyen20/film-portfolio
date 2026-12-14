import React from 'react';

function BottomNavbar({ theme, onToggleTheme }) {
  return (
    <footer className="site-footer">
      <span>&copy; 2027 Kenneth Nguyen. All Rights Reserved.</span>
      <button
        className="theme-toggle"
        type="button"
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        aria-pressed={theme === 'dark'}
        onClick={onToggleTheme}
      >
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </button>
    </footer>
  );
}

export default BottomNavbar;
