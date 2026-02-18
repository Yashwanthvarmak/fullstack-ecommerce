import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDashboardStats,
  fetchAllOrders,
  fetchAllUsers,
  adminCreateProduct,
  adminUpdateProduct,
  adminDeleteProduct,
  adminUpdateOrderStatus,
  clearAdminSuccess,
} from "../redux/slices/adminSlice";
import { fetchProducts } from "../redux/slices/productSlice";
import { toast } from "react-toastify";
import Loader from "../components/Shared/Loader";
import "../styles/admin.css";

const EMPTY_PRODUCT = {
  name: "", description: "", price: "", originalPrice: "",
  category: "Electronics", brand: "", stock: "",
  isFeatured: false, images: [{ url: "", alt: "" }],
};

const CATEGORIES = ["Electronics", "Clothing", "Books", "Home", "Sports", "Beauty", "Toys", "Food"];
const ORDER_STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];

function AdminPage() {
  const dispatch = useDispatch();

  const { stats, orders, users, loading, success } = useSelector((state) => state.admin);
  const { products } = useSelector((state) => state.products);

  const [activeTab, setActiveTab] = useState("dashboard");
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  useEffect(() => {
    if (activeTab === "products") dispatch(fetchProducts({ limit: 100 }));
    if (activeTab === "orders") dispatch(fetchAllOrders());
    if (activeTab === "users") dispatch(fetchAllUsers());
  }, [activeTab, dispatch]);

  useEffect(() => {
    if (success) {
      toast.success("Action completed successfully!");
      dispatch(clearAdminSuccess());
      if (activeTab === "products") dispatch(fetchProducts({ limit: 100 }));
    }
  }, [success, dispatch, activeTab]);

  function openAddModal() {
    setEditingProduct(null);
    setProductForm(EMPTY_PRODUCT);
    setShowProductModal(true);
  }

  function openEditModal(product) {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice || "",
      category: product.category,
      brand: product.brand,
      stock: product.stock,
      isFeatured: product.isFeatured,
      images: product.images.length > 0 ? product.images : [{ url: "", alt: "" }],
    });
    setShowProductModal(true);
  }

  function handleProductFormChange(e) {
    const { name, value, type, checked } = e.target;
    setProductForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function handleImageUrlChange(e) {
    const newImages = [{ url: e.target.value, alt: productForm.name }];
    setProductForm((prev) => ({ ...prev, images: newImages }));
  }

  function handleProductSubmit(e) {
    e.preventDefault();
    const data = {
      ...productForm,
      price: Number(productForm.price),
      originalPrice: Number(productForm.originalPrice) || 0,
      stock: Number(productForm.stock),
    };

    if (editingProduct) {
      dispatch(adminUpdateProduct({ id: editingProduct._id, productData: data }));
    } else {
      dispatch(adminCreateProduct(data));
    }

    setShowProductModal(false);
  }

  function handleDeleteProduct(id) {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(adminDeleteProduct(id));
    }
  }

  function handleOrderStatusChange(orderId, status) {
    dispatch(adminUpdateOrderStatus({ id: orderId, status }));
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <p className="admin-sidebar-title">Main</p>
        <button
          className={`admin-nav-item ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          📊 Dashboard
        </button>

        <p className="admin-sidebar-title">Catalog</p>
        <button
          className={`admin-nav-item ${activeTab === "products" ? "active" : ""}`}
          onClick={() => setActiveTab("products")}
        >
          📦 Products
        </button>

        <p className="admin-sidebar-title">Commerce</p>
        <button
          className={`admin-nav-item ${activeTab === "orders" ? "active" : ""}`}
          onClick={() => setActiveTab("orders")}
        >
          🛒 Orders
        </button>
        <button
          className={`admin-nav-item ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          👥 Users
        </button>
      </aside>

      <main className="admin-content">
        {loading && <Loader />}

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && stats && (
          <>
            <h1 className="admin-page-title">Dashboard</h1>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon blue">📦</div>
                <div className="stat-info">
                  <h3>{stats.totalProducts}</h3>
                  <p>Total Products</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon orange">🛒</div>
                <div className="stat-info">
                  <h3>{stats.totalOrders}</h3>
                  <p>Total Orders</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon purple">👥</div>
                <div className="stat-info">
                  <h3>{stats.totalUsers}</h3>
                  <p>Total Users</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon green">💰</div>
                <div className="stat-info">
                  <h3>${stats.totalRevenue?.toFixed(2)}</h3>
                  <p>Total Revenue</p>
                </div>
              </div>
            </div>

            <div className="admin-table-card">
              <h3 className="admin-table-title">Recent Orders</h3>
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders?.map((order) => (
                    <tr key={order._id}>
                      <td>#{order._id.slice(-6).toUpperCase()}</td>
                      <td>{order.user?.name}</td>
                      <td>${order.totalPrice?.toFixed(2)}</td>
                      <td>
                        <span style={{ fontWeight: "600", textTransform: "capitalize" }}>
                          {order.status}
                        </span>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Products Tab */}
        {activeTab === "products" && (
          <>
            <div className="admin-table-card">
              <div className="admin-table-header">
                <h3 className="admin-table-title">Products ({products.length})</h3>
                <button className="admin-add-btn" onClick={openAddModal}>+ Add Product</button>
              </div>
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Featured</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td style={{ maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {product.name}
                      </td>
                      <td>{product.category}</td>
                      <td>${product.price.toFixed(2)}</td>
                      <td>
                        <span style={{ color: product.stock === 0 ? "#d32f2f" : "#2e7d32", fontWeight: "600" }}>
                          {product.stock}
                        </span>
                      </td>
                      <td>{product.isFeatured ? "✅" : "—"}</td>
                      <td>
                        <button className="table-action-btn edit" onClick={() => openEditModal(product)}>Edit</button>
                        <button className="table-action-btn delete" onClick={() => handleDeleteProduct(product._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="admin-table-card">
            <div className="admin-table-header">
              <h3 className="admin-table-title">All Orders ({orders.length})</h3>
            </div>
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Paid</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-6).toUpperCase()}</td>
                    <td>{order.user?.name}</td>
                    <td>${order.totalPrice.toFixed(2)}</td>
                    <td>{order.isPaid ? "✅" : "❌"}</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) => handleOrderStatusChange(order._id, e.target.value)}
                        style={{ padding: "4px 8px", borderRadius: "4px", border: "1px solid #ddd", fontSize: "0.82rem" }}
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="admin-table-card">
            <div className="admin-table-header">
              <h3 className="admin-table-title">All Users ({users.length})</h3>
            </div>
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span style={{
                        padding: "3px 10px", borderRadius: "12px", fontSize: "0.78rem", fontWeight: "700",
                        background: user.role === "admin" ? "#ede7f6" : "#e3f2fd",
                        color: user.role === "admin" ? "#6a1b9a" : "#1565c0"
                      }}>
                        {user.role}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Product Modal */}
      {showProductModal && (
        <div className="modal-overlay" onClick={() => setShowProductModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </h2>

            <form onSubmit={handleProductSubmit}>
              <div className="form-group">
                <label>Product Name</label>
                <input type="text" name="name" className="form-input" value={productForm.name} onChange={handleProductFormChange} required />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea name="description" rows={3} style={{ width: "100%", padding: "10px", border: "1.5px solid #ddd", borderRadius: "8px", fontFamily: "inherit" }}
                  value={productForm.description} onChange={handleProductFormChange} required />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div className="form-group">
                  <label>Price ($)</label>
                  <input type="number" name="price" className="form-input" min="0" step="0.01" value={productForm.price} onChange={handleProductFormChange} required />
                </div>
                <div className="form-group">
                  <label>Original Price ($)</label>
                  <input type="number" name="originalPrice" className="form-input" min="0" step="0.01" value={productForm.originalPrice} onChange={handleProductFormChange} />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" className="form-input" value={productForm.category} onChange={handleProductFormChange}>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Brand</label>
                  <input type="text" name="brand" className="form-input" value={productForm.brand} onChange={handleProductFormChange} required />
                </div>
              </div>

              <div className="form-group">
                <label>Stock Quantity</label>
                <input type="number" name="stock" className="form-input" min="0" value={productForm.stock} onChange={handleProductFormChange} required />
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <input type="url" className="form-input" value={productForm.images[0]?.url || ""} onChange={handleImageUrlChange} placeholder="https://..." />
              </div>

              <div className="form-group" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <input type="checkbox" name="isFeatured" id="isFeatured" checked={productForm.isFeatured} onChange={handleProductFormChange} />
                <label htmlFor="isFeatured" style={{ marginBottom: 0 }}>Featured Product</label>
              </div>

              <div className="modal-footer">
                <button type="button" className="modal-cancel-btn" onClick={() => setShowProductModal(false)}>Cancel</button>
                <button type="submit" className="modal-save-btn">
                  {editingProduct ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPage;
