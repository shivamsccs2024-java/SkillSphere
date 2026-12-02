
import { useEffect, useState } from "react";
import { Star, Trash2, Pencil, MessageSquare } from "lucide-react";
import api from "../services/api";
import { useAppContext } from "../context/AppContext";

function CourseReviews({ courseId }) {
  const { user, isAuthenticated } = useAppContext();

  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState({
    average_rating: 0,
    total_reviews: 0
  });
  const [distribution, setDistribution] = useState([]);

  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch all review information
  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const [reviewsResponse, summaryResponse, distributionResponse] =
        await Promise.all([
          api.get(`/courses/${courseId}/reviews`),
          api.get(`/courses/${courseId}/rating-summary`),
          api.get(`/courses/${courseId}/rating-distribution`)
        ]);

      setReviews(reviewsResponse.data.data || []);
      setSummary(summaryResponse.data.data || {
        average_rating: 0,
        total_reviews: 0
      });
      setDistribution(
        distributionResponse.data.data?.ratings || []
      );

    } catch (err) {
      console.error("Failed to load reviews:", err);
      setError("Unable to load course reviews.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [courseId]);

  // Find current user's review
  const myReview = reviews.find(
    (item) => Number(item.user_id) === Number(user?.id)
  );

  // Submit or update review
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      setError("Please login to submit a review.");
      return;
    }

    if (!reviewText.trim()) {
      setError("Please enter your review.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const payload = {
        rating,
        review: reviewText.trim()
      };

      if (editingId) {
        await api.put(`/reviews/${editingId}`, payload);
        setSuccess("Review updated successfully!");
      } else {
        await api.post(`/courses/${courseId}/reviews`, payload);
        setSuccess("Review submitted successfully!");
      }

      setReviewText("");
      setRating(5);
      setEditingId(null);

      await fetchReviews();

    } catch (err) {
      console.error("Review submission error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to submit review. Make sure you are enrolled in this course."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Edit own review
  const handleEdit = (review) => {
    setEditingId(review.id);
    setRating(review.rating);
    setReviewText(review.review);
    setError("");
    setSuccess("");
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setRating(5);
    setReviewText("");
    setError("");
  };

  // Delete own review
  const handleDelete = async (reviewId) => {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      await api.delete(`/reviews/${reviewId}`);

      setSuccess("Review deleted successfully!");
      cancelEdit();
      await fetchReviews();

    } catch (err) {
      console.error("Delete review error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to delete review."
      );
    }
  };

  const renderStars = (value, interactive = false) => {
    return (
      <div className="d-flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={interactive ? 27 : 17}
            role={interactive ? "button" : undefined}
            onClick={
              interactive ? () => setRating(star) : undefined
            }
            fill={star <= value ? "#F59E0B" : "none"}
            color="#F59E0B"
            style={{ cursor: interactive ? "pointer" : "default" }}
          />
        ))}
      </div>
    );
  };

  const isOwnReview = (review) =>
    Number(review.user_id) === Number(user?.id);

  return (
    <section className="course-reviews-section py-5">
      <div className="container">

        <h2 className="mb-4">Student Reviews & Ratings</h2>

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {success && (
          <div className="alert alert-success">{success}</div>
        )}

        {loading ? (
          <p>Loading reviews...</p>
        ) : (
          <>
            {/* Rating Summary */}
            <div className="row g-4 mb-5">

              <div className="col-md-4">
                <div className="p-4 border rounded-3 h-100 text-center">
                  <h1 className="display-4 fw-bold">
                    {Number(summary.average_rating || 0).toFixed(1)}
                  </h1>

                  <div className="d-flex justify-content-center mb-2">
                    {renderStars(Math.round(summary.average_rating || 0))}
                  </div>

                  <p className="text-muted mb-0">
                    {summary.total_reviews} Reviews
                  </p>
                </div>
              </div>

              <div className="col-md-8">
                <div className="p-4 border rounded-3 h-100">

                  <h5 className="mb-3">Rating Distribution</h5>

                  {[5, 4, 3, 2, 1].map((star) => {
                    const item = distribution.find(
                      (ratingItem) =>
                        Number(ratingItem.rating) === star
                    );

                    const count = Number(item?.count || 0);

                    const percentage = summary.total_reviews
                      ? (count / summary.total_reviews) * 100
                      : 0;

                    return (
                      <div
                        key={star}
                        className="d-flex align-items-center gap-3 mb-2"
                      >
                        <span>{star} ★</span>

                        <div
                          className="progress flex-grow-1"
                          style={{ height: "9px" }}
                        >
                          <div
                            className="progress-bar"
                            role="progressbar"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>

                        <small>{count}</small>
                      </div>
                    );
                  })}

                </div>
              </div>
            </div>

            {/* Review Form */}
            <div className="border rounded-3 p-4 mb-5">

              <h4 className="mb-3">
                {editingId ? "Edit Your Review" : "Write a Review"}
              </h4>

              {isAuthenticated ? (
                <>
                  {myReview && !editingId ? (
                    <div className="alert alert-info mb-0">
                      You have already reviewed this course.
                      You can edit or delete your review below.
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>

                      <label className="form-label fw-semibold">
                        Select Your Rating
                      </label>

                      <div className="mb-3">
                        {renderStars(rating, true)}
                      </div>

                      <label className="form-label fw-semibold">
                        Your Review
                      </label>

                      <textarea
                        className="form-control mb-3"
                        rows="4"
                        placeholder="Share your learning experience..."
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        required
                      />

                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={submitting}
                      >
                        {submitting
                          ? "Saving..."
                          : editingId
                            ? "Update Review"
                            : "Submit Review"}
                      </button>

                      {editingId && (
                        <button
                          type="button"
                          className="btn btn-outline-secondary ms-2"
                          onClick={cancelEdit}
                        >
                          Cancel
                        </button>
                      )}

                    </form>
                  )}
                </>
              ) : (
                <p className="text-muted mb-0">
                  Please login to write a review.
                </p>
              )}

            </div>

            {/* Review List */}
            <div>
              <h4 className="mb-4">
                All Reviews ({reviews.length})
              </h4>

              {reviews.length === 0 ? (
                <div className="text-center py-4">
                  <MessageSquare size={35} className="text-muted mb-2" />
                  <h5>No reviews yet</h5>
                  <p className="text-muted">
                    Be the first student to review this course.
                  </p>
                </div>
              ) : (
                reviews.map((review) => (
                  <div
                    key={review.id}
                    className="border rounded-3 p-4 mb-3"
                  >

                    <div className="d-flex justify-content-between flex-wrap gap-3">

                      <div>
                        <h6 className="fw-bold mb-1">
                          {review.user?.name || "Student"}
                        </h6>

                        {renderStars(review.rating)}

                        <small className="text-muted">
                          {new Date(review.created_at).toLocaleDateString()}
                        </small>
                      </div>

                      {isAuthenticated && isOwnReview(review) && (
                        <div className="d-flex gap-2">

                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(review)}
                          >
                            <Pencil size={15} /> Edit
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(review.id)}
                          >
                            <Trash2 size={15} /> Delete
                          </button>

                        </div>
                      )}

                    </div>

                    <p className="mt-3 mb-0">
                      {review.review}
                    </p>

                  </div>
                ))
              )}
            </div>
          </>
        )}

      </div>
    </section>
  );
}

export default CourseReviews;
