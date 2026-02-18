import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice";
import { setFilters } from "../../redux/slices/productSlice";
import "../../styles/navbar.css";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { userInfo } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const { products: wishlistProducts } = useSelector((state) => state.wishlist);

  const [searchText, setSearchText] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const totalCartItems = items.reduce((acc, item) => acc + item.quantity, 0);

  function handleSearch(e) {
    e.preventDefault();
    dispatch(setFilters({ keyword: searchText }));
    navigate("/products");
  }

  function handleLogout() {
    dispatch(logout());
    setShowDropdown(false);
    navigate("/");
  }

  return (
    <nav className="navbar">
      <div className="navbar-top-bar">
        Complimentary shipping on orders over $150 &nbsp;&middot;&nbsp; Free returns within 30 days
      </div>

      <div className="navbar-container">

        {/* Left — category links */}
        <div className="navbar-links-left">
          <button className="navbar-link" onClick={() => { dispatch(setFilters({ category: "Clothing" })); navigate("/products"); }}>
            Clothing
          </button>
          <button className="navbar-link" onClick={() => { dispatch(setFilters({ category: "Electronics" })); navigate("/products"); }}>
            Electronics
          </button>
          <button className="navbar-link" onClick={() => { dispatch(setFilters({ category: "Beauty" })); navigate("/products"); }}>
            Beauty
          </button>
          <button className="navbar-link" onClick={() => navigate("/products")}>
            All
          </button>
        </div>

        {/* Center — brand wordmark */}
        <span className="navbar-brand" onClick={() => navigate("/")}>
          Alveo
        </span>

        {/* Right — search + icons */}
        <div className="navbar-actions-right">

          <form className="navbar-search-wrap" onSubmit={handleSearch}>
            <button type="submit">&#128269;</button>
            <input
              type="text"
              placeholder="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </form>

          {userInfo && (
            <>
              <button className="nav-icon-btn" title="Wishlist" onClick={() => navigate("/wishlist")}>
                &#9825;
                {wishlistProducts.length > 0 && (
                  <span className="nav-badge">{wishlistProducts.length}</span>
                )}
              </button>

              <button className="nav-icon-btn" title="Bag" onClick={() => navigate("/cart")}>
                &#128722;
                {totalCartItems > 0 && (
                  <span className="nav-badge">{totalCartItems}</span>
                )}
              </button>
            </>
          )}

          <div className="nav-user-wrap">
            {userInfo ? (
              <button className="nav-user-btn" onClick={() => setShowDropdown(!showDropdown)}>
                &#128100;&nbsp;{userInfo.name.split(" ")[0]}
              </button>
            ) : (
              <button className="nav-user-btn" onClick={() => navigate("/login")}>
                Sign In
              </button>
            )}

            {showDropdown && userInfo && (
              <div className="nav-dropdown">
                <button className="nav-dropdown-item" onClick={() => { navigate("/profile"); setShowDropdown(false); }}>
                  My Account
                </button>
                <button className="nav-dropdown-item" onClick={() => { navigate("/orders"); setShowDropdown(false); }}>
                  My Orders
                </button>
                {userInfo.role === "admin" && (
                  <button className="nav-dropdown-item" onClick={() => { navigate("/admin"); setShowDropdown(false); }}>
                    Admin Panel
                  </button>
                )}
                <button className="nav-dropdown-item danger" onClick={handleLogout}>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
