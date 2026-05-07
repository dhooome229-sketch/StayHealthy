import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';

const Notification = ({ message }) => (
  <div className="notification-banner">
    <p>{message}</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        {/* Notification integrated for application-wide visibility outside of Routes */}
        <Notification message="Welcome to StayHealthy!" />
        <Navbar />
        <Routes>
          <Route path="/" element={<div>Home Page</div>} />
          <Route path="/appointments" element={<div>Appointments</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
