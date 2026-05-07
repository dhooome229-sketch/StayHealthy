import React, { useState } from 'react';

function DoctorCard({ doctorName, specialty }) {
  const [appointmentBooked, setAppointmentBooked] = useState(true);

  const handleCancelAppointment = () => {
    setAppointmentBooked(false);
    // interact with localStorage to remove stored appointment data
    localStorage.removeItem('appointmentData');
  };

  return (
    <div className="doctor-card">
      <h3>{doctorName}</h3>
      <p>Specialty: {specialty}</p>
      {appointmentBooked ? (
        <div>
          <p className="status">Appointment Confirmed</p>
          <button onClick={handleCancelAppointment} className="cancel-btn">Cancel Appointment</button>
        </div>
      ) : (
        <button className="book-btn">Book Appointment</button>
      )}
    </div>
  );
}

export default DoctorCard;
