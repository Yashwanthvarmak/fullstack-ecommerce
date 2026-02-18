import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchOrderById } from "../redux/slices/orderSlice";
import Loader from "../components/Shared/Loader";
import "../styles/orders.css";

function getStatusClass(status) {
  const map = {
    pending: "status-pending",
    processing: "status-processing",
    shipped: "status-shipped",
    delivered: "status-delivered",
    cancelled: "status-cancelled",
  };
  return map[status] || "status-pending";
}

function OrderDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentOrder, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrderById(id));
  }, [dispatch, id]);

  if (loading) return <Loader />;
  if (!currentOrder) return null;

  const order = currentOrder;

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "24px 16px" }}>
      <button
        style={{ background: "none", border: "none", cursor: "pointer", color: "#1565c0", marginBottom: "16px" }}
        onClick={() => navigate("/orders")}
      >
        ← Back to Orders
      </button>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <h1 className="section-title" style={{ marginBottom: 0 }}>
          Order #{order._id.slice(-8).toUpperCase()}
        </h1>
        <span className={`order-status-badge ${getStatusClass(order.status)}`}>
          {order.status}
        </span>
      </div>

      <div style={{ background: "#fff", borderRadius: "12px", padding: "24px", marginBottom: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <h3 style={{ marginBottom: "16px", fontSize: "1rem", fontWeight: "700" }}>Order Items</h3>
        {order.orderItems.map((item, idx) => (
          <div key={idx} className="order-item-row" style={{ borderBottom: idx < order.orderItems.length - 1 ? "1px solid #f0f0f0" : "none", paddingBottom: "12px", marginBottom: "12px" }}>
            {item.image ? (
              <img className="order-item-img" src={item.image} alt={item.name} />
            ) : (
              <div style={{ width: "52px", height: "52px", background: "#e3f2fd", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>📦</div>
            )}
            <div className="order-item-details">
              <p className="order-item-name">{item.name}</p>
              <p className="order-item-qty-price">{item.quantity} × ${item.price.toFixed(2)}</p>
            </div>
            <span style={{ fontWeight: "700" }}>${(item.quantity * item.price).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div style={{ background: "#fff", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "14px", fontSize: "1rem", fontWeight: "700" }}>Shipping Address</h3>
          <p style={{ fontSize: "0.9rem", color: "#555", lineHeight: "1.8" }}>
            {order.shippingAddress.street}<br />
            {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
            {order.shippingAddress.country}
          </p>
        </div>

        <div style={{ background: "#fff", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ marginBottom: "14px", fontSize: "1rem", fontWeight: "700" }}>Price Summary</h3>
          <div className="summary-row"><span>Items</span><span>${order.itemsPrice.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>${order.shippingPrice.toFixed(2)}</span></div>
          <div className="summary-row"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
          <div className="summary-row" style={{ fontWeight: "700", borderTop: "1px solid #eee", paddingTop: "10px", marginTop: "4px" }}>
            <span>Total</span><span>${order.totalPrice.toFixed(2)}</span>
          </div>
          <p style={{ marginTop: "12px", fontSize: "0.82rem" }}>
            Payment:{" "}
            <span style={{ color: order.isPaid ? "#2e7d32" : "#d32f2f", fontWeight: "600" }}>
              {order.isPaid ? `Paid on ${new Date(order.paidAt).toLocaleDateString()}` : "Not Paid"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default OrderDetailPage;
