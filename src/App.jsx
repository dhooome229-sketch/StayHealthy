import React from 'react';
import Navbar from './Components/Navbar/Navbar';

// Task 9: Notification component integrated for application-wide visibility
const Notification = ({ message }) => (
  <div className="notification-banner">
    <p>{message}</p>
  </div>
);

function App() {
  return (
    <div className="App">
      <Notification message="Welcome to StayHealthy!" />
      <Navbar />
      {/* Other components would be routed here */}
    </div>
  );
}

export default App;
