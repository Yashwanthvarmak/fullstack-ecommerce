import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import API from "../utils/api";
import { createOrder } from "../redux/slices/orderSlice";
import { toast } from "react-toastify";
import "../styles/checkout.css";

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || "pk_test_placeholder");

function CheckoutForm({ cartItems, totalPrice, shippingPrice, taxPrice, grandTotal }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const { loading } = useSelector((state) => state.orders);

  const [processing, setProcessing] = useState(false);
  const [formData, setFormData] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  });

  function handleInputChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);

    try {
      const { data } = await API.post("/payment/create-intent", { amount: grandTotal });

      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        toast.error(result.error.message);
        setProcessing(false);
        return;
      }

      if (result.paymentIntent.status === "succeeded") {
        const orderItems = cartItems.map((item) => ({
          product: item.product._id,
          name: item.product.name,
          image: item.product.images?.[0]?.url || "",
          price: item.price,
          quantity: item.quantity,
        }));

        await dispatch(createOrder({
          orderItems,
          shippingAddress: formData,
          paymentMethod: "card",
          itemsPrice: totalPrice,
          shippingPrice,
          taxPrice,
          totalPrice: grandTotal,
          paymentResult: {
            id: result.paymentIntent.id,
            status: result.paymentIntent.status,
          },
        })).unwrap();

        toast.success("Order placed successfully!");
        navigate("/orders");
      }
    } catch (err) {
      toast.error(err || "Payment failed");
      setProcessing(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="checkout-form-section">
        <h3 className="checkout-section-title">Shipping Address</h3>

        <div className="form-group">
          <label>Street Address</label>
          <input
            type="text"
            name="street"
            className="form-input"
            placeholder="123 Main Street"
            value={formData.street}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              className="form-input"
              placeholder="New York"
              value={formData.city}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              name="state"
              className="form-input"
              placeholder="NY"
              value={formData.state}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>ZIP Code</label>
            <input
              type="text"
              name="zipCode"
              className="form-input"
              placeholder="10001"
              value={formData.zipCode}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input
              type="text"
              name="country"
              className="form-input"
              placeholder="United States"
              value={formData.country}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <h3 className="checkout-section-title" style={{ marginTop: "24px" }}>Payment Details</h3>

        <div className="form-group">
          <label>Card Information</label>
          <div className="stripe-element-wrapper">
            <CardElement options={{ style: { base: { fontSize: "16px", color: "#333" } } }} />
          </div>
        </div>

        <button
          type="submit"
          className="place-order-btn"
          disabled={!stripe || processing || loading}
        >
          {processing ? "Processing..." : `Place Order · $${grandTotal.toFixed(2)}`}
        </button>

        <div className="secure-badge">
          🔒 Secured by Stripe. We never store your card details.
        </div>
      </div>
    </form>
  );
}

function CheckoutPage() {
  const navigate = useNavigate();
  const { items, totalPrice } = useSelector((state) => state.cart);

  const shippingPrice = totalPrice > 50 ? 0 : 5.99;
  const taxPrice = +(totalPrice * 0.08).toFixed(2);
  const grandTotal = +(totalPrice + shippingPrice + taxPrice).toFixed(2);

  useEffect(() => {
    if (!items || items.length === 0) {
      navigate("/cart");
    }
  }, [items, navigate]);

  return (
    <div className="checkout-page">
      <h1 className="section-title">Checkout</h1>

      <div className="checkout-layout">
        <Elements stripe={stripePromise}>
          <CheckoutForm
            cartItems={items}
            totalPrice={totalPrice}
            shippingPrice={shippingPrice}
            taxPrice={taxPrice}
            grandTotal={grandTotal}
          />
        </Elements>

        <div className="order-summary-sidebar">
          <h3 className="checkout-section-title">Order Summary</h3>

          {items.map((item) => (
            <div key={item._id} className="order-item-row">
              {item.product?.images?.length > 0 ? (
                <img className="order-item-img" src={item.product.images[0].url} alt={item.product.name} />
              ) : (
                <div style={{ width: "52px", height: "52px", background: "#e3f2fd", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  🛍️
                </div>
              )}
              <div className="order-item-details">
                <p className="order-item-name">{item.product?.name}</p>
                <p className="order-item-qty-price">
                  {item.quantity} × ${item.price.toFixed(2)}
                </p>
              </div>
              <span style={{ fontSize: "0.88rem", fontWeight: "700" }}>
                ${(item.quantity * item.price).toFixed(2)}
              </span>
            </div>
          ))}

          <hr className="order-summary-divider" />

          <div className="summary-row">
            <span>Subtotal</span><span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span><span>{shippingPrice === 0 ? "Free" : `$${shippingPrice.toFixed(2)}`}</span>
          </div>
          <div className="summary-row">
            <span>Tax</span><span>${taxPrice.toFixed(2)}</span>
          </div>
          <hr className="order-summary-divider" />
          <div className="summary-row" style={{ fontWeight: "700", fontSize: "1rem" }}>
            <span>Total</span><span>${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
