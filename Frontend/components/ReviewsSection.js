"use client";

import { useEffect, useState } from "react";

const starterReviews = [
  { name: "Shantanu Nandre", branch: "TE Computer", text: "A genuinely useful place for notes and previous-year papers. It makes exam preparation much easier.", rating: 5 },
  { name: "Sudhansh Patil", branch: "SE Computer", text: "OneNightRush keeps the study material organized and easy to find across subjects.", rating: 5 },
  { name: "Shravani Mishra", branch: "TE IT", text: "The subject-wise papers and notes save a lot of time before exams.", rating: 5 },
  { name: "Aditya Nikam", branch: "BE Computer", text: "Clean, simple and very helpful when I need important study material quickly.", rating: 5 },
];

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState(starterReviews);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [form, setForm] = useState({ name: "", branch: "", college: "", text: "" });

  useEffect(() => {
    const saved = window.localStorage.getItem("onenightrush-reviews");
    if (saved) {
      try {
        setReviews([...JSON.parse(saved), ...starterReviews]);
      } catch {
        window.localStorage.removeItem("onenightrush-reviews");
      }
    }
  }, []);

  useEffect(() => {
    if (!isFormOpen) return;

    function closeWithEscape(event) {
      if (event.key === "Escape") setIsFormOpen(false);
    }

    document.addEventListener("keydown", closeWithEscape);
    document.body.classList.add("review-modal-open");
    return () => {
      document.removeEventListener("keydown", closeWithEscape);
      document.body.classList.remove("review-modal-open");
    };
  }, [isFormOpen]);

  function updateForm(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submitReview(event) {
    event.preventDefault();
    const review = {
      name: form.name.trim(),
      branch: form.branch.trim(),
      college: form.college.trim(),
      text: form.text.trim(),
      rating,
    };

    if (!review.name || !review.text) return;

    setReviews((current) => [review, ...current]);

    const existing = window.localStorage.getItem("onenightrush-reviews");
    let savedReviews = [];
    try {
      savedReviews = existing ? JSON.parse(existing) : [];
    } catch {
      savedReviews = [];
    }
    window.localStorage.setItem("onenightrush-reviews", JSON.stringify([review, ...savedReviews]));

    setForm({ name: "", branch: "", college: "", text: "" });
    setRating(5);
    setIsFormOpen(false);
  }

  const average = reviews.length
    ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  return (
    <section className="reviews-section-wrapper" id="reviews">
      <div className="reviews-section">
        <div>
          <small>LEAVE A QUICK REVIEW.</small>
          <h2>Students Reviews.</h2>
          <div className="review-demo">
            <strong>{average}</strong>
            <span aria-label={`${average} out of 5 stars`}>{"★".repeat(5)}</span>
          </div>
        </div>

        <div className="review-actions">
          <button type="button" className="review-button" onClick={() => setIsFormOpen(true)}>
            Write a review
          </button>
          <button type="button" className="review-button secondary" onClick={() => setShowAll((value) => !value)}>
            {showAll ? "Hide reviews" : "Read all the reviews"}
          </button>
        </div>
      </div>

      {showAll ? (
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <ReviewCard key={`${review.name}-${index}`} review={review} />
          ))}
        </div>
      ) : (
        <div className="reviews-marquee">
          <div className="reviews-track">
            <div className="reviews-group">
              {reviews.map((review, index) => (
                <ReviewCard key={`group-a-${review.name}-${index}`} review={review} />
              ))}
            </div>
            <div className="reviews-group" aria-hidden="true">
              {reviews.map((review, index) => (
                <ReviewCard key={`group-b-${review.name}-${index}`} review={review} />
              ))}
            </div>
          </div>
        </div>
      )}

      {isFormOpen && (
        <div className="review-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsFormOpen(false);
        }}>
          <div className="review-modal" role="dialog" aria-modal="true" aria-labelledby="review-modal-title">
            <div className="review-modal-header">
              <div>
                <span className="section-kicker">Tell us your experience</span>
                <h2 id="review-modal-title">Write a review</h2>
              </div>
              <button type="button" className="review-modal-close" onClick={() => setIsFormOpen(false)} aria-label="Close review form">
                ×
              </button>
            </div>

            <form className="review-form" onSubmit={submitReview}>
              <fieldset className="review-rating-field">
                <legend>Your rating</legend>
                <div className="review-rating-input" onMouseLeave={() => setHoveredRating(0)}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      className={star <= (hoveredRating || rating) ? "active" : ""}
                      onMouseEnter={() => setHoveredRating(star)}
                      onClick={() => setRating(star)}
                      aria-label={`${star} star${star === 1 ? "" : "s"}`}
                      aria-pressed={rating === star}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </fieldset>

              <label>
                Name
                <input name="name" value={form.name} onChange={updateForm} required maxLength={60} placeholder="Your name" />
              </label>

              <div className="review-form-grid">
                <label>
                  Branch
                  <input name="branch" value={form.branch} onChange={updateForm} maxLength={50} placeholder="Computer Engineering" />
                </label>
                <label>
                  College
                  <input name="college" value={form.college} onChange={updateForm} maxLength={80} placeholder="Your college" />
                </label>
              </div>

              <label>
                Review
                <textarea name="text" value={form.text} onChange={updateForm} required maxLength={300} rows={4} placeholder="Share your experience..." />
              </label>

              <div className="review-form-actions">
                <button type="button" className="review-button cancel" onClick={() => setIsFormOpen(false)}>Cancel</button>
                <button type="submit" className="review-button">Publish review</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

function ReviewCard({ review }) {
  return (
    <article className="review-card">
      <div className="review-profile">
        <span className="review-avatar" aria-hidden="true">{initials(review.name)}</span>
        <div>
          <strong>{review.name}</strong>
          <small>{review.college || review.branch || "OneNightRush student"}</small>
          <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
            {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
          </div>
        </div>
      </div>
      <p>{review.text}</p>
    </article>
  );
}
