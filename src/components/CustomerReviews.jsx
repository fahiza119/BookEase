
import { useEffect, useState } from "react";

function CustomerReviews() {
  const [reviews, setReviews] = useState([]);

 useEffect(() => {

  function loadReviews() {
    const savedReviews = JSON.parse(
      localStorage.getItem("bookease-reviews") || "[]"
    );

    setReviews(savedReviews);
  }

  // Load reviews when component mounts
  loadReviews();

  // Listen for new reviews
  window.addEventListener("reviewsUpdated", loadReviews);

  // Cleanup event listener
  return () => {
    window.removeEventListener("reviewsUpdated", loadReviews);
  };

}, []);

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + Number(review.rating), 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  return (
    <section className="customer-reviews" id="reviews">
      <h2>Customer Reviews</h2>

      <div className="review-summary">
        <h3>{averageRating} / 5</h3>
        <p>Based on {reviews.length} reviews</p>
      </div>

      {reviews.length === 0 ? (
        <p>No customer reviews yet.</p>
      ) : (
        <div className="reviews-container">
          {reviews.map((review) => (
            <div className="review-card" key={review.id}>
              <h4>{review.customerName}</h4>

              <p>{review.serviceName}</p>

              <p>{"⭐".repeat(Number(review.rating))}</p>

              <p>{review.comment}</p>

              <small>
                {new Date(review.date).toLocaleDateString()}
              </small>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default CustomerReviews;
