import React, { useState } from 'react';

// Task 5: Sign_Up.jsx that invokes the registration API
function Sign_Up() {
  const [formData, setFormData] = useState({
    role: '',
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const register = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('https://api.example.com/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if(data.authtoken) {
        sessionStorage.setItem('auth-token', data.authtoken);
        sessionStorage.setItem('name', formData.name);
        sessionStorage.setItem('email', formData.email);
        sessionStorage.setItem('phone', formData.phone);
        window.location.reload();
      }
    } catch (error) {
      console.error('Error during registration:', error);
    }
  };

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>
      <form onSubmit={register}>
        <input type="text" placeholder="Role" onChange={(e) => setFormData({...formData, role: e.target.value})} />
        <input type="text" placeholder="Name" onChange={(e) => setFormData({...formData, name: e.target.value})} />
        <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} />
        <input type="tel" placeholder="Phone" onChange={(e) => setFormData({...formData, phone: e.target.value})} />
        <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Sign_Up;
