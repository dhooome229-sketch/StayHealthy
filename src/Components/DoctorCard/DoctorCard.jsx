import React, { useState } from 'react';

// Task 19: DoctorCard.jsx which must include cancel appointment logic
function DoctorCard({ doctorName, specialty }) {
  const [appointmentBooked, setAppointmentBooked] = useState(true);

  const handleCancelAppointment = () => {
    setAppointmentBooked(false);
    console.log(`Appointment with ${doctorName} cancelled.`);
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
