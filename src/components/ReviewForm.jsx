
import { useState } from "react";

function ReviewForm({ booking, onSubmit, onCancel }) {

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  // Submit review
  function handleSubmit(event) {
    event.preventDefault();

    if (rating === 0) {
      return;
    }

    const newReview = {
      id: Date.now(),
      bookingId: booking.id,
      customerName: booking.customerName,
      serviceName: booking.service.name,
      rating: rating,
      comment: comment,
      date: new Date().toISOString().split("T")[0]
    };

    onSubmit(newReview);
  }

  return (
    <div className="review-form-container" id="reviews">

      <div className="review-heading">
        <h3>Share Your Experience</h3>
        <p>
          How was your {booking.service.name} experience?
        </p>
      </div>

      <form onSubmit={handleSubmit} className="review-form">

        {/* Customer Details */}

        <div className="form-group">
          <label>Customer Name</label>
          <input
            type="text"
            value={booking.customerName}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Service</label>
          <input
            type="text"
            value={booking.service.name}
            readOnly
          />
        </div>

        {/* Star Rating */}

        <div className="rating-group">

          <label>Rate Your Experience</label>

          <div className="star-rating">

            {[1, 2, 3, 4, 5].map((star) => (

              <button
                key={star}
                type="button"
                className={star <= rating ? "star active" : "star"}
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} out of 5 stars`}
                aria-pressed={rating === star}
              >
                ★
              </button>

            ))}

          </div>

          <p>
            {rating === 0
              ? "Select your rating"
              : `${rating} out of 5 stars`}
          </p>

        </div>

        {/* Feedback */}

        <div className="form-group">

          <label>Write Your Feedback</label>

          <textarea
            rows="4"
            placeholder="Tell us about your experience..."
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            required
          />

        </div>

        {/* Buttons */}

        <div className="review-buttons">

          <button
            type="submit"
            className="book-button"
            disabled={rating === 0}
          >
            Submit Review
          </button>

          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default ReviewForm;
