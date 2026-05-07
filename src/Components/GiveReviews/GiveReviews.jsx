import React, { useState } from 'react';

// Task 11: GiveReviews.jsx that shows review form elements and post-submission disabling behaviour
function GiveReviews() {
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Review submitted:", review);
    setSubmitted(true);
  };

  return (
    <div className="give-reviews-container">
      <h2>Give Your Review</h2>
      <form onSubmit={handleSubmit}>
        <textarea 
          placeholder="Write your review here..." 
          value={review}
          onChange={(e) => setReview(e.target.value)}
          disabled={submitted}
          required
        ></textarea>
        <button type="submit" disabled={submitted}>
          {submitted ? 'Review Submitted' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
}

export default GiveReviews;
