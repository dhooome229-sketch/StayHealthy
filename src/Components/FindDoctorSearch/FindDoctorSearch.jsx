import React, { useState } from 'react';

// Task 8: FindDoctorSearch.jsx that implements doctor search functionality
function FindDoctorSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const handleSearch = () => {
    console.log(`Searching for doctor: ${searchQuery}`);
    // Doctor search logic
  };

  return (
    <div className="find-doctor-search">
      <input 
        type="text" 
        placeholder="Search doctors, clinics, hospitals, etc." 
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default FindDoctorSearch;
