import React from 'react';

const Header = () => {
  const handleLogout = () => {
    // Example logout logic
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <div style={{
      backgroundColor: '#2d2b1f',
      padding: '10px',
      color: 'white',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <span>☰</span>
      <strong>LOGO</strong>
      <div style={{ display: 'flex', gap: '10px' }}>
        <span>🔔</span>
        <span
          style={{ cursor: 'pointer' }}
          onClick={handleLogout}
          title="End Session"
        >
          🔚
        </span>
      </div>
    </div>
  );
};

export default Header;
