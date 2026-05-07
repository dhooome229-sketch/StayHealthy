import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function FindDoctorSearch() {
  const [specialty, setSpecialty] = useState('');
  const navigate = useNavigate();
  
  const handleSearch = () => {
    if (specialty) {
      navigate(`/search?specialty=${specialty}`);
    }
  };

  return (
    <div className="find-doctor-search">
      <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
        <option value="">Select Specialty</option>
        <option value="Dentist">Dentist</option>
        <option value="Cardiologist">Cardiologist</option>
        <option value="Dermatologist">Dermatologist</option>
      </select>
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default FindDoctorSearch;
