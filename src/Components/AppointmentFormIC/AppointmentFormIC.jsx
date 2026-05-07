import React, { useState } from 'react';

// Task 10: AppointmentFormIC.jsx which must include only the Name and Phone Number fields
function AppointmentFormIC() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`Appointment booked for ${name} (${phone})`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Instant Consultation</h3>
      <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
      <button type="submit">Book Now</button>
    </form>
  );
}

export default AppointmentFormIC;
