import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchFeaturedProducts } from "../redux/slices/productSlice";
import { setFilters } from "../redux/slices/productSlice";
import ProductCard from "../components/Product/ProductCard";
import Loader from "../components/Shared/Loader";
import "../styles/home.css";

const CATEGORIES = [
  { name: "Electronics", icon: "💻" },
  { name: "Clothing", icon: "👗" },
  { name: "Books", icon: "📚" },
  { name: "Home", icon: "🏠" },
  { name: "Sports", icon: "⚽" },
  { name: "Beauty", icon: "💄" },
  { name: "Toys", icon: "🧸" },
  { name: "Food", icon: "🍕" },
];

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { featuredProducts, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchFeaturedProducts());
  }, [dispatch]);

  function handleCategoryClick(categoryName) {
    dispatch(setFilters({ category: categoryName }));
    navigate("/products");
  }

  return (
    <div>
      <section className="hero-section">
        <h1 className="hero-title">Shop the Best Deals</h1>
        <p className="hero-subtitle">
          Discover thousands of products at amazing prices. Fast delivery, easy returns.
        </p>
        <a href="/products" className="hero-btn">
          Shop Now
        </a>
      </section>

      <section className="categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              className="category-card"
              onClick={() => handleCategoryClick(cat.name)}
            >
              <div className="category-icon">{cat.icon}</div>
              <p className="category-name">{cat.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <div className="featured-inner">
          <h2 className="section-title">Featured Products</h2>
          {loading ? (
            <Loader />
          ) : (
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">Why Shop With Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3 className="feature-title">Free Shipping</h3>
            <p className="feature-desc">On all orders over $50</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3 className="feature-title">Secure Payment</h3>
            <p className="feature-desc">100% protected by Stripe</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">↩️</div>
            <h3 className="feature-title">Easy Returns</h3>
            <p className="feature-desc">30-day return policy</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3 className="feature-title">24/7 Support</h3>
            <p className="feature-desc">We're always here to help</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
