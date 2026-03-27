import React, { useState } from "react";
import "./orders.scss"; // CSS file below
import {
  FaShoppingCart,
  FaEye,
  FaTrash,
  FaSearch,
  FaDownload,
  FaList,
} from "react-icons/fa";
import SideBar from "../../compenents/sidebar/Sidebar";

const Order = () => {
  const [orders, setOrders] = useState([
    {
      id: "1143155",
      customer: "John Smith",
      product: "Acer Nitro 5",
      date: "March 1, 2024",
      amount: 785,
      payment: "Cash on Delivery",
      status: "approved",
    },
    {
      id: "2235235",
      customer: "Michael Doe",
      product: "Playstation 5",
      date: "March 1, 2024",
      amount: 900,
      payment: "Online Payment",
      status: "pending",
    },
    {
      id: "2342353",
      customer: "John Smith",
      product: "Redragon S101",
      date: "March 1, 2024",
      amount: 35,
      payment: "Cash on Delivery",
      status: "pending",
    },
    {
      id: "2357741",
      customer: "Jane Smith",
      product: "Razer Blade 15",
      date: "March 1, 2024",
      amount: 920,
      payment: "Online Payment",
      status: "approved",
    },
  ]);

  const [filters, setFilters] = useState({
    status: "all",
    date: "",
    search: "",
  });

  const [stats] = useState({
    today: 127,
    total: 892,
    completion: 94,
  });

  const statusColors = {
    approved: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    cancelled: "bg-red-100 text-red-800",
  };

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      filters.status === "all" || order.status === filters.status;
    const matchesSearch =
      order.customer.toLowerCase().includes(filters.search.toLowerCase()) ||
      order.id.includes(filters.search);
    const matchesDate =
      !filters.date ||
      order.date.includes(filters.date.split("-").reverse().join("/"));

    return matchesStatus && matchesSearch && matchesDate;
  });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const viewOrder = (id) => {
    alert(`View order details #ORD-${id}`);
  };

  const deleteOrder = (id) => {
    if (window.confirm(`Delete order #ORD-${id}?`)) {
      setOrders((prev) => prev.filter((order) => order.id !== id));
    }
  };

  return (
    <div className="orders">
      <SideBar />
      <div className="orders-section">
        {/* Header */}
        <div className="section-header">
          <h1 className="section-title">
            <FaShoppingCart className="inline-block mr-2" />
            Orders
          </h1>

          <div className="stats-grid">
            <div className="stats-card">
              <div className="stats-number">{stats.today}</div>
              <div className="stats-label">Today's Orders</div>
              <span className="stats-change positive">+24%</span>
            </div>
            <div className="stats-card">
              <div className="stats-number">{stats.total}</div>
              <div className="stats-label">Total Orders</div>
              <span className="stats-change positive">+18%</span>
            </div>
            <div className="stats-card">
              <div className="stats-number">{stats.completion}%</div>
              <div className="stats-label">Completion Rate</div>
              <span className="stats-change positive">+5%</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="filters">
          <div className="filters-row">
            <div className="filter-group">
              <label>Status:</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange("status", e.target.value)}
                className="filter-input"
              >
                <option value="all">All</option>
                <option value="approved">Approved</option>
                <option value="pending">Pending</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Date:</label>
              <input
                type="date"
                value={filters.date}
                onChange={(e) => handleFilterChange("date", e.target.value)}
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>Search:</label>
              <input
                type="text"
                placeholder="Order ID or customer name"
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="filter-input"
              />
            </div>

            <button className="btn btn-primary" onClick={() => {}}>
              <FaSearch className="inline-block mr-1" />
              Filter
            </button>

            <button
              className="btn btn-success"
              onClick={() => alert("Export to Excel...")}
            >
              <FaDownload className="inline-block mr-1" />
              Export
            </button>
          </div>
        </div>

        {/* Orders Table */}
        <div className="orders-table">
          <div className="table-header">
            <h3 className="table-title">
              <FaList className="inline-block mr-2" />
              Recent Orders ({filteredOrders.length} orders)
            </h3>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">#ORD-{order.id}</td>
                    <td className="customer-name">{order.customer}</td>
                    <td>{order.product}</td>
                    <td>{order.date}</td>
                    <td className="amount">${order.amount}</td>
                    <td>{order.payment}</td>
                    <td>
                      <span
                        className={`status ${order.status} ${statusColors[order.status]}`}
                      >
                        {order.status.charAt(0).toUpperCase() +
                          order.status.slice(1)}
                      </span>
                    </td>
                    <td className="actions">
                      <button
                        className="action-btn view-btn"
                        onClick={() => viewOrder(order.id)}
                        title="View"
                      >
                        <FaEye />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => deleteOrder(order.id)}
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredOrders.length === 0 && (
              <div className="no-data">
                <FaSearch className="no-data-icon" />
                <p>No orders found matching your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;
