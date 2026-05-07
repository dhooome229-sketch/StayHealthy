import React, { useState } from 'react';

// Task 12: ProfileCard.jsx that shows the profile card UI and edit form
function ProfileCard() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '123-456-7890'
  });

  const handleEdit = () => {
    setIsEditing(!isEditing);
  };

  return (
    <div className="profile-card">
      <h2>User Profile</h2>
      {isEditing ? (
        <form className="edit-form">
          <input type="text" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
          <input type="email" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} />
          <input type="tel" value={profile.phone} onChange={e => setProfile({...profile, phone: e.target.value})} />
          <button type="button" onClick={handleEdit}>Save Profile</button>
        </form>
      ) : (
        <div className="profile-details">
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Phone:</strong> {profile.phone}</p>
          <button type="button" onClick={handleEdit}>Edit Profile</button>
        </div>
      )}
    </div>
  );
}

export default ProfileCard;
