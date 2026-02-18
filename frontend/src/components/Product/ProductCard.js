import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../../redux/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "../../redux/slices/wishlistSlice";
import { toast } from "react-toastify";
import "../../styles/product.css";

function StarRating({ rating }) {
  return (
    <span className="stars">
      {"★".repeat(Math.floor(rating))}
      {"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { userInfo } = useSelector((state) => state.auth);
  const { products: wishlistProducts } = useSelector((state) => state.wishlist);

  const isWishlisted = wishlistProducts.some((p) => p._id === product._id);
  const discount =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  function handleAddToCart(e) {
    e.stopPropagation();
    if (!userInfo) {
      navigate("/login");
      return;
    }
    dispatch(addToCart({ productId: product._id, quantity: 1 }));
    toast.success("Added to cart!");
  }

  function handleWishlist(e) {
    e.stopPropagation();
    if (!userInfo) {
      navigate("/login");
      return;
    }
    if (isWishlisted) {
      dispatch(removeFromWishlist(product._id));
      toast.info("Removed from wishlist");
    } else {
      dispatch(addToWishlist(product._id));
      toast.success("Added to wishlist!");
    }
  }

  return (
    <div className="product-card" onClick={() => navigate(`/products/${product._id}`)}>
      {product.stock === 0 && <span className="out-of-stock-badge">Out of Stock</span>}

      {product.images && product.images.length > 0 ? (
        <img
          className="product-card-image"
          src={product.images[0].url}
          alt={product.images[0].alt || product.name}
        />
      ) : (
        <div className="product-card-image-placeholder">&#128722;</div>
      )}

      <div className="product-card-body">
        <p className="product-card-category">{product.category}</p>
        <h3 className="product-card-name">{product.name}</h3>

        <div className="product-card-rating">
          <StarRating rating={product.rating} />
          <span className="count">({product.numReviews})</span>
        </div>

        <div className="product-card-price-row">
          <span className="product-card-price">${product.price.toFixed(2)}</span>
          {product.originalPrice > product.price && (
            <>
              <span className="product-card-original-price">
                ${product.originalPrice.toFixed(2)}
              </span>
              <span className="product-card-discount">{discount}% off</span>
            </>
          )}
        </div>

        <div className="product-card-actions">
          <button
            className="btn-add-cart"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
          <button
            className={`btn-wishlist ${isWishlisted ? "active" : ""}`}
            onClick={handleWishlist}
          >
            {isWishlisted ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
