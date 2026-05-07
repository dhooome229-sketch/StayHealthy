import React, { useState } from 'react';

function GiveReviews() {
  const [name, setName] = useState('');
  const [review, setReview] = useState('');
  const [rating, setRating] = useState('5');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save/update behavior
    localStorage.setItem('reviewData', JSON.stringify({ name, review, rating }));
    setSubmitted(true);
  };

  return (
    <div className="give-reviews-container">
      <h2>Give Your Review</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Name" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={submitted}
          required 
        />
        <select value={rating} onChange={(e) => setRating(e.target.value)} disabled={submitted}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
        <textarea 
          placeholder="Write your review here..." 
          value={review}
          onChange={(e) => setReview(e.target.value)}
          disabled={submitted}
          required
        ></textarea>
        <button type="submit" disabled={submitted}>
          {submitted ? 'Review Saved' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
}

export default GiveReviews;
