import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById, createReview } from "../redux/slices/productSlice";
import { addToCart } from "../redux/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "../redux/slices/wishlistSlice";
import { toast } from "react-toastify";
import Loader from "../components/Shared/Loader";
import "../styles/product.css";
import "../styles/review.css";

function StarRating({ rating }) {
  return (
    <span style={{ color: "#f59e0b" }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedProduct, loading, error } = useSelector((state) => state.products);
  const { userInfo } = useSelector((state) => state.auth);
  const { products: wishlistProducts } = useSelector((state) => state.wishlist);

  const [quantity, setQuantity] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);

  const isWishlisted = wishlistProducts.some((p) => p._id === id);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  function handleAddToCart() {
    if (!userInfo) { navigate("/login"); return; }
    dispatch(addToCart({ productId: id, quantity }));
    toast.success(`${quantity} item(s) added to cart!`);
  }

  function handleWishlist() {
    if (!userInfo) { navigate("/login"); return; }
    if (isWishlisted) {
      dispatch(removeFromWishlist(id));
      toast.info("Removed from wishlist");
    } else {
      dispatch(addToWishlist(id));
      toast.success("Added to wishlist!");
    }
  }

  function handleReviewSubmit(e) {
    e.preventDefault();
    dispatch(createReview({ id, review: { rating: reviewRating, comment: reviewComment } }))
      .unwrap()
      .then(() => {
        toast.success("Review submitted!");
        setReviewComment("");
        setReviewRating(5);
        setShowReviewForm(false);
        dispatch(fetchProductById(id));
      })
      .catch((err) => toast.error(err));
  }

  if (loading) return <Loader />;
  if (error) return <div className="error-message" style={{ margin: "40px" }}>{error}</div>;
  if (!selectedProduct) return null;

  const product = selectedProduct;
  const discount =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <div className="product-detail-page">
      <button
        style={{ marginBottom: "16px", background: "none", border: "none", cursor: "pointer", color: "#1565c0", fontSize: "0.9rem" }}
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="product-detail-grid">
        <div>
          {product.images && product.images.length > 0 ? (
            <img
              className="product-detail-image-main"
              src={product.images[0].url}
              alt={product.name}
            />
          ) : (
            <div
              style={{
                width: "100%", height: "420px", background: "linear-gradient(135deg, #e3f2fd, #bbdefb)",
                borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "5rem"
              }}
            >
              🛍️
            </div>
          )}
        </div>

        <div className="product-detail-info">
          <p style={{ fontSize: "0.8rem", color: "#1565c0", fontWeight: "600", textTransform: "uppercase", marginBottom: "6px" }}>
            {product.category} · {product.brand}
          </p>

          <h1>{product.name}</h1>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "10px 0" }}>
            <StarRating rating={product.rating} />
            <span style={{ color: "#777", fontSize: "0.85rem" }}>({product.numReviews} reviews)</span>
          </div>

          <div className="product-detail-price">
            ${product.price.toFixed(2)}
            {product.originalPrice > product.price && (
              <span style={{ fontSize: "1rem", color: "#aaa", textDecoration: "line-through", marginLeft: "10px" }}>
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            {discount > 0 && (
              <span style={{ fontSize: "0.85rem", background: "#e8f5e9", color: "#2e7d32", padding: "3px 8px", borderRadius: "4px", marginLeft: "8px" }}>
                {discount}% off
              </span>
            )}
          </div>

          <span className={`product-detail-stock ${product.stock > 0 ? "in-stock" : "out-stock"}`}>
            {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
          </span>

          <p className="product-detail-description">{product.description}</p>

          {product.stock > 0 && (
            <div className="quantity-selector">
              <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <span className="qty-value">{quantity}</span>
              <button className="qty-btn" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
            </div>
          )}

          <div className="product-action-btns">
            <button className="btn-primary-lg" onClick={handleAddToCart} disabled={product.stock === 0}>
              🛒 Add to Cart
            </button>
            <button className="btn-secondary-lg" onClick={handleWishlist}>
              {isWishlisted ? "❤️ Wishlisted" : "🤍 Wishlist"}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <div className="reviews-header">
          <h2>Customer Reviews</h2>
          {userInfo && (
            <button className="write-review-btn" onClick={() => setShowReviewForm(!showReviewForm)}>
              {showReviewForm ? "Cancel" : "Write a Review"}
            </button>
          )}
        </div>

        {showReviewForm && (
          <form className="review-form" onSubmit={handleReviewSubmit}>
            <div className="form-group">
              <label>Rating</label>
              <select value={reviewRating} onChange={(e) => setReviewRating(Number(e.target.value))}>
                <option value={5}>5 - Excellent</option>
                <option value={4}>4 - Good</option>
                <option value={3}>3 - Average</option>
                <option value={2}>2 - Poor</option>
                <option value={1}>1 - Terrible</option>
              </select>
            </div>
            <div className="form-group">
              <label>Comment</label>
              <textarea
                rows={4}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your experience..."
                required
              />
            </div>
            <button type="submit" className="btn-primary-lg" style={{ maxWidth: "200px" }}>
              Submit Review
            </button>
          </form>
        )}

        {product.reviews.length === 0 ? (
          <p style={{ color: "#777", padding: "24px 0" }}>No reviews yet. Be the first to review!</p>
        ) : (
          <div className="reviews-list">
            {product.reviews.map((review) => (
              <div key={review._id} className="review-card">
                <div className="review-header">
                  <span className="reviewer-name">{review.name}</span>
                  <StarRating rating={review.rating} />
                  <span className="review-date">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetailPage;
