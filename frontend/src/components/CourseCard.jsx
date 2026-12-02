
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Star,
  Clock,
  Users,
  ArrowRight,
  Heart
} from "lucide-react";

import api from "../services/api";
import { useAppContext } from "../context/AppContext";

function CourseCard({
  course,
  isWishlisted = false,
  onWishlistChange = () => {}
}) {
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const { isAuthenticated, user } = useAppContext();
  const navigate = useNavigate();

  const isAdmin = user?.role === "admin";

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (isAdmin || wishlistLoading) return;

    const nextStatus = !isWishlisted;

    // Immediate UI update
    onWishlistChange(course.id, nextStatus);

    try {
      setWishlistLoading(true);

      if (nextStatus) {
        await api.post(`/courses/${course.id}/wishlist`, {});
      } else {
        await api.delete(`/courses/${course.id}/wishlist`);
      }
    } catch (error) {
      console.error("Wishlist update error:", error);

      // Restore previous state if API fails
      onWishlistChange(course.id, !nextStatus);

      alert(
        error.response?.data?.message ||
        "Unable to update wishlist."
      );
    } finally {
      setWishlistLoading(false);
    }
  };

  return (
    <div className="course-card">

      <div className="course-image">
        <img src={course.image} alt={course.title} />

        <span className="course-level">
          {course.level}
        </span>

        {isAuthenticated && !isAdmin && (
          <button
            type="button"
            className="course-wishlist-btn"
            onClick={handleWishlist}
            disabled={wishlistLoading}
            title={
              isWishlisted
                ? "Remove from Wishlist"
                : "Add to Wishlist"
            }
            aria-label={
              isWishlisted
                ? "Remove from Wishlist"
                : "Add to Wishlist"
            }
          >
            <Heart
              size={20}
              fill={isWishlisted ? "#E11D48" : "none"}
              color={isWishlisted ? "#E11D48" : "#64748B"}
            />
          </button>
        )}
      </div>

      <div className="course-content">

        <span className="course-category">
          {course.category}
        </span>

        <h4>{course.title}</h4>

        <p className="course-instructor">
          By {course.instructor}
        </p>

        <div className="course-info">
          <span>
            <Star size={15} fill="#F59E0B" color="#F59E0B" />
            {course.rating}
          </span>

          <span>
            <Users size={15} />
            {Number(
              course.students_count ?? course.students ?? 0
            ).toLocaleString()}
          </span>

          <span>
            <Clock size={15} />
            {course.duration}
          </span>
        </div>

        <div className="course-bottom">

          <div className="course-price">
            <strong>₹{course.price}</strong>
            {course.oldPrice && <del>₹{course.oldPrice}</del>}
          </div>

          <Link
            to={`/courses/${course.id}`}
            className="course-link"
          >
            <ArrowRight size={20} />
          </Link>

        </div>

      </div>
    </div>
  );
}

export default CourseCard;
