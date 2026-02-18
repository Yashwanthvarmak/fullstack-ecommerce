import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { fetchMyOrders } from "../redux/slices/orderSlice";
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

function OrdersPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { orders, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  if (loading) return <Loader />;

  return (
    <div className="orders-page">
      <h1 className="section-title">My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <div className="empty-orders-icon">📦</div>
          <h2>No orders yet</h2>
          <p style={{ color: "#777", marginBottom: "24px" }}>
            You haven't placed any orders. Start shopping!
          </p>
          <Link
            to="/products"
            style={{
              display: "inline-block", padding: "12px 28px",
              backgroundColor: "#1565c0", color: "#fff", borderRadius: "8px", fontWeight: "600"
            }}
          >
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-card-header">
                <div>
                  <p className="order-id">Order #{order._id.slice(-8).toUpperCase()}</p>
                  <p className="order-date">
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric", month: "long", day: "numeric"
                    })}
                  </p>
                </div>
                <span className={`order-status-badge ${getStatusClass(order.status)}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-items-preview">
                {order.orderItems.slice(0, 4).map((item, idx) => (
                  item.image ? (
                    <img
                      key={idx}
                      className="order-item-preview-img"
                      src={item.image}
                      alt={item.name}
                      title={item.name}
                    />
                  ) : (
                    <div
                      key={idx}
                      style={{
                        width: "56px", height: "56px", background: "#e3f2fd",
                        borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center"
                      }}
                    >
                      📦
                    </div>
                  )
                ))}
                {order.orderItems.length > 4 && (
                  <div
                    style={{
                      width: "56px", height: "56px", background: "#f0f0f0",
                      borderRadius: "8px", display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: "0.82rem", color: "#777", fontWeight: "700"
                    }}
                  >
                    +{order.orderItems.length - 4}
                  </div>
                )}
              </div>

              <div className="order-card-footer">
                <span className="order-total">
                  Total: ${order.totalPrice.toFixed(2)}
                </span>
                <button
                  className="view-order-btn"
                  onClick={() => navigate(`/orders/${order._id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
