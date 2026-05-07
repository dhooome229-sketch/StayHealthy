import React, { useState } from 'react';

// Task 7: Navbar implementing logout functionality
function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleLogout = () => {
    sessionStorage.removeItem('auth-token');
    sessionStorage.removeItem('name');
    sessionStorage.removeItem('email');
    sessionStorage.removeItem('phone');
    setIsLoggedIn(false);
    window.location.reload();
  };

  return (
    <nav>
      <div className="nav__logo">StayHealthy</div>
      <ul className="nav__links">
        <li className="link"><a href="/">Home</a></li>
        <li className="link"><a href="/appointments">Appointments</a></li>
      </ul>
      {isLoggedIn ? (
        <button onClick={handleLogout} className="btn">Logout</button>
      ) : (
        <div className="auth-links">
          <a href="/login"><button className="btn">Login</button></a>
          <a href="/signup"><button className="btn">Sign Up</button></a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
