import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchWishlist } from "../redux/slices/wishlistSlice";
import ProductCard from "../components/Product/ProductCard";
import Loader from "../components/Shared/Loader";

function WishlistPage() {
  const dispatch = useDispatch();

  const { products, loading } = useSelector((state) => state.wishlist);

  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  if (loading) return <Loader />;

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 16px" }}>
      <h1 className="section-title">My Wishlist</h1>

      {products.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", background: "#fff", borderRadius: "12px" }}>
          <div style={{ fontSize: "4rem", marginBottom: "16px" }}>❤️</div>
          <h2 style={{ marginBottom: "8px" }}>Your wishlist is empty</h2>
          <p style={{ color: "#777", marginBottom: "24px" }}>Save products you love!</p>
          <Link
            to="/products"
            style={{
              display: "inline-block", padding: "12px 28px",
              backgroundColor: "#1565c0", color: "#fff", borderRadius: "8px", fontWeight: "600"
            }}
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="products-grid" style={{ marginTop: "24px" }}>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default WishlistPage;
