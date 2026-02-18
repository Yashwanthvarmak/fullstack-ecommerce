import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { fetchCart, updateCartItem, removeFromCart } from "../redux/slices/cartSlice";
import Loader from "../components/Shared/Loader";
import "../styles/cart.css";

function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items, totalPrice, loading } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo) {
      dispatch(fetchCart());
    }
  }, [dispatch, userInfo]);

  function handleQuantityChange(productId, newQty) {
    if (newQty < 1) return;
    dispatch(updateCartItem({ productId, quantity: newQty }));
  }

  function handleRemove(productId) {
    dispatch(removeFromCart(productId));
  }

  const shippingPrice = totalPrice > 50 ? 0 : 5.99;
  const taxPrice = +(totalPrice * 0.08).toFixed(2);
  const grandTotal = +(totalPrice + shippingPrice + taxPrice).toFixed(2);

  if (loading) return <Loader />;

  if (!items || items.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/products" className="shop-now-btn">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="section-title">Shopping Cart ({items.length} items)</h1>

      <div className="cart-layout">
        <div className="cart-items-list">
          {items.map((item) => (
            <div key={item._id} className="cart-item-card">
              {item.product?.images?.length > 0 ? (
                <img
                  className="cart-item-image"
                  src={item.product.images[0].url}
                  alt={item.product.name}
                />
              ) : (
                <div className="cart-item-image-placeholder">🛍️</div>
              )}

              <div className="cart-item-info">
                <p className="cart-item-name">
                  {item.product?.name || "Product"}
                </p>
                <p className="cart-item-price">${item.price.toFixed(2)} each</p>

                <div className="cart-item-controls">
                  <button
                    className="cart-qty-btn"
                    onClick={() => handleQuantityChange(item.product._id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="cart-qty-value">{item.quantity}</span>
                  <button
                    className="cart-qty-btn"
                    onClick={() => handleQuantityChange(item.product._id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <span className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </span>

              <button
                className="cart-item-remove"
                onClick={() => handleRemove(item.product._id)}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary-card">
          <h3 className="cart-summary-title">Order Summary</h3>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shippingPrice === 0 ? "Free" : `$${shippingPrice.toFixed(2)}`}</span>
          </div>
          <div className="summary-row">
            <span>Tax (8%)</span>
            <span>${taxPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>

          {shippingPrice > 0 && (
            <p style={{ fontSize: "0.78rem", color: "#777", marginTop: "8px" }}>
              Add ${(50 - totalPrice).toFixed(2)} more for free shipping
            </p>
          )}

          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>

          <Link
            to="/products"
            style={{ display: "block", textAlign: "center", marginTop: "12px", fontSize: "0.85rem", color: "#1565c0" }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
