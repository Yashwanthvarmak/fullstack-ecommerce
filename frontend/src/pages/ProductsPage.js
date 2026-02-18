import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, setFilters, clearFilters } from "../redux/slices/productSlice";
import ProductCard from "../components/Product/ProductCard";
import Loader from "../components/Shared/Loader";
import "../styles/product.css";

const CATEGORIES = ["Electronics", "Clothing", "Books", "Home", "Sports", "Beauty", "Toys", "Food"];
const RATINGS = [4, 3, 2, 1];

function ProductsPage() {
  const dispatch = useDispatch();

  const { products, loading, error, page, pages, total, filters } = useSelector(
    (state) => state.products
  );

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const params = {};
    if (filters.keyword) params.keyword = filters.keyword;
    if (filters.category) params.category = filters.category;
    if (filters.minPrice) params.minPrice = filters.minPrice;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters.rating) params.rating = filters.rating;
    if (filters.sort) params.sort = filters.sort;
    params.page = currentPage;
    params.limit = 12;

    dispatch(fetchProducts(params));
  }, [dispatch, filters, currentPage]);

  function handleFilterChange(key, value) {
    dispatch(setFilters({ [key]: value }));
    setCurrentPage(1);
  }

  function handleClearFilters() {
    dispatch(clearFilters());
    setCurrentPage(1);
  }

  function renderPagination() {
    const pageNumbers = [];
    for (let i = 1; i <= pages; i++) {
      pageNumbers.push(i);
    }
    return pageNumbers.map((num) => (
      <button
        key={num}
        className={`page-btn ${num === currentPage ? "active" : ""}`}
        onClick={() => setCurrentPage(num)}
      >
        {num}
      </button>
    ));
  }

  return (
    <div className="products-page">
      <h1 className="section-title">All Products</h1>

      <div className="products-layout">
        <aside className="filter-sidebar">
          <h3 style={{ marginBottom: "20px", fontSize: "1rem", fontWeight: "700" }}>Filters</h3>

          <div className="filter-group">
            <p className="filter-group-title">Category</p>
            <select
              className="filter-select"
              value={filters.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <p className="filter-group-title">Price Range</p>
            <div className="price-inputs">
              <input
                type="number"
                className="price-input"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange("minPrice", e.target.value)}
              />
              <span style={{ color: "#aaa" }}>–</span>
              <input
                type="number"
                className="price-input"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
              />
            </div>
          </div>

          <div className="filter-group">
            <p className="filter-group-title">Min Rating</p>
            <select
              className="filter-select"
              value={filters.rating}
              onChange={(e) => handleFilterChange("rating", e.target.value)}
            >
              <option value="">Any Rating</option>
              {RATINGS.map((r) => (
                <option key={r} value={r}>{r}+ Stars</option>
              ))}
            </select>
          </div>

          <button className="filter-clear-btn" onClick={handleClearFilters}>
            Clear All Filters
          </button>
        </aside>

        <main>
          <div className="products-main-header">
            <p className="products-count">
              Showing {products.length} of {total} products
            </p>
            <select
              className="sort-select"
              value={filters.sort}
              onChange={(e) => handleFilterChange("sort", e.target.value)}
            >
              <option value="">Sort: Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {loading ? (
            <Loader />
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#777" }}>
              <p style={{ fontSize: "3rem" }}>🔍</p>
              <p style={{ fontSize: "1.1rem", marginTop: "12px" }}>No products found</p>
            </div>
          ) : (
            <div className="products-grid">{products.map((p) => <ProductCard key={p._id} product={p} />)}</div>
          )}

          {pages > 1 && (
            <div className="pagination-row">{renderPagination()}</div>
          )}
        </main>
      </div>
    </div>
  );
}

export default ProductsPage;
