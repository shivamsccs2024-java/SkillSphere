import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/wishlist.css";
import { useAppContext } from "../context/AppContext";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user, token } = useAppContext();

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/my-wishlist");

      setWishlist(response.data.data || []);
    } catch (err) {
      console.error("Wishlist error:", err);
      setError(
        err.response?.data?.message || "Unable to load wishlist."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && user?.id) {
      fetchWishlist();
    } else {
      setWishlist([]);
      setLoading(false);
    }
  }, [token, user?.id]);

  return (
    <div className="container py-5 wishlist-page">
      <div className="mb-4">
        <h2 className="wishlist-title">My Wishlist</h2>
        <p className="text-muted">
          Your favourite courses saved in one place.
        </p>
      </div>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" />
          <p className="mt-3">Loading wishlist...</p>
        </div>
      )}

      {!loading && error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {!loading && !error && wishlist.length === 0 && (
        <div className="wishlist-empty">
          <h5>Your wishlist is empty</h5>
          <p className="text-muted">
            Explore courses and save your favourites.
          </p>
        </div>
      )}

      {!loading && !error && wishlist.length > 0 && (
        <div className="row g-4">
          {wishlist.map((item) => {
            const course = item.course || item;

            return (
              <div className="col-md-6 col-lg-4" key={item.id}>
                <div className="card h-100 shadow-sm">
                  {course.image && (
                    <img
                      src={course.image}
                      className="card-img-top"
                      alt={course.title}
                      style={{
                        height: "180px",
                        objectFit: "cover",
                      }}
                    />
                  )}

                  <div className="card-body">
                    <h5 className="card-title">
                      {course.title}
                    </h5>

                    <p className="text-muted">
                      {course.category}
                    </p>

                    <strong>₹{course.price}</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Wishlist;