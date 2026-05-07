import React, { useState } from 'react';

// Task 18: AppointmentForm.jsx which must include fields for Name, Phone Number, Date and Time
function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Appointment Form Submitted", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="appointment-form">
      <h3>Book an Appointment</h3>
      <input type="text" placeholder="Name" onChange={(e) => setFormData({...formData, name: e.target.value})} required />
      <input type="tel" placeholder="Phone Number" onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
      <input type="date" onChange={(e) => setFormData({...formData, date: e.target.value})} required />
      <input type="time" onChange={(e) => setFormData({...formData, time: e.target.value})} required />
      <button type="submit">Book Appointment</button>
    </form>
  );
}

export default AppointmentForm;
