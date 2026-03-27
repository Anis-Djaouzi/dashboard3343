import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./notifications.scss";
import SideBar from "../../compenents/sidebar/Sidebar";

// ثابت خارج component لتقليل dependencies
const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    title: "🚚 Order #1234 Out for Delivery",
    message: "Your iPhone 15 Pro is on its way. ETA: 18 min",
    time: "2 min ago",
    type: "delivery",
    read: false,
    icon: "🚚"
  },
  {
    id: 2,
    title: "✅ Order #1234 Delivered",
    message: "Package delivered to John Doe successfully",
    time: "1 hour ago",
    type: "delivery",
    read: true,
    icon: "✅"
  },
  {
    id: 3,
    title: "🆕 New Order Received",
    message: "Order #5678 from Sarah Wilson - Wireless Charger x2",
    time: "3 hours ago",
    type: "orders",
    read: false,
    icon: "🆕"
  },
  {
    id: 4,
    title: "⚠️ Delivery Delay",
    message: "Order #9012 delayed due to traffic. New ETA: 8:00 PM",
    time: "5 hours ago",
    type: "delivery",
    read: true,
    icon: "⚠️"
  },
  {
    id: 5,
    title: "💳 Payment Received",
    message: "Payment of $1,299.99 confirmed for order #1234",
    time: "6 hours ago",
    type: "orders",
    read: false,
    icon: "💳"
  }
];

const Notifications = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, unread, delivery, orders

  useEffect(() => {
    const fetchNotifications = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));

      // لا تغير state مباشرة في sort لتجنب تحذيرات ESLint
      const sortedNotifications = [...MOCK_NOTIFICATIONS].sort((a, b) => {
        // بما أن الوقت على شكل string غير تاريخ، نتركه كما هو للعرض التجريبي
        return b.id - a.id; // ترتيب تنازلي حسب id
      });

      setNotifications(sortedNotifications);
      setLoading(false);
    };

    fetchNotifications();
  }, []);

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const clearAll = () => setNotifications([]);

  const filteredNotifications = notifications.filter(notif =>
    filter === "all" || (filter === "unread" && !notif.read) || filter === notif.type
  );

  if (loading) {
    return (
      <div className="notifications-loading">
        <div className="loading-spinner"></div>
        <p>Loading notifications...</p>
      </div>
    );
  }

  return (
    <div className="notifications-page">
      <SideBar />
      <div className="notifications-content">
        <header className="notifications-header">
          <div className="header-left">
            <button onClick={() => navigate("/dashboard")} className="back-button">
              <svg viewBox="0 0 24 24">
                <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </button>
            <div>
              <h1>Notifications</h1>
              <span className="notifications-count">
                {notifications.length} New Notifications
              </span>
            </div>
          </div>
          <div className="header-right">
            <button className="clear-all" onClick={clearAll}>Clear All</button>
          </div>
        </header>

        <div className="filters">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
          <button className={`filter-btn ${filter === 'unread' ? 'active' : ''}`} onClick={() => setFilter('unread')}>
            Unread <span>({notifications.filter(n => !n.read).length})</span>
          </button>
          <button className={`filter-btn ${filter === 'delivery' ? 'active' : ''}`} onClick={() => setFilter('delivery')}>Delivery</button>
          <button className={`filter-btn ${filter === 'orders' ? 'active' : ''}`} onClick={() => setFilter('orders')}>Orders</button>
        </div>

        <main className="notifications-list">
          {filteredNotifications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔔</div>
              <h3>No Notifications</h3>
              <p>New notifications will appear here</p>
            </div>
          ) : (
            filteredNotifications.map(notification => (
              <div
                key={notification.id}
                className={`notification-item ${!notification.read ? 'unread' : ''}`}
                onClick={() => markAsRead(notification.id)}
              >
                <div className="notification-icon">{notification.icon}</div>
                <div className="notification-content">
                  <div className="notification-header">
                    <h3>{notification.title}</h3>
                    <span className="notification-time">{notification.time}</span>
                  </div>
                  <p>{notification.message}</p>
                  <div className={`notification-type type-${notification.type}`}>
                    {notification.type === 'delivery' ? 'Delivery' : 'Orders'}
                  </div>
                </div>
                {!notification.read && <div className="unread-dot"></div>}
              </div>
            ))
          )}
        </main>
      </div>
    </div>
  );
};

export default Notifications;