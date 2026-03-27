import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./delivery.scss";
import SideBar from "../../compenents/sidebar/Sidebar";

// ثابت خارج component لتقليل dependencies
const MOCK_TRACKING_UPDATES = [
  {
    time: "2 hours ago",
    status: "Left warehouse",
    location: "Main Distribution Center",
  },
  {
    time: "4 hours ago",
    status: "Order packed",
    location: "Packing Station #3",
  },
  {
    time: "6 hours ago",
    status: "Order confirmed",
    location: "Order Processing",
  },
];

const Delivery = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [delivery, setDelivery] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("pending");
  const [trackingUpdates, setTrackingUpdates] = useState([]);

  // fetchDelivery باستخدام useCallback مع dependencies صحيحة
  const fetchDelivery = useCallback(async () => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setDelivery({
        id: orderId,
        customer: "John Doe",
        phone: "+1 (555) 123-4567",
        address: "123 Main St, Apt 4B, New York, NY 10001",
        items: [
          { name: "iPhone 15 Pro", qty: 1, image: "/api/placeholder/80/80" },
          { name: "Wireless Charger", qty: 2, image: "/api/placeholder/80/80" },
        ],
        total: "$1,299.99",
        estimatedDelivery: "Today, 3:00 PM - 5:00 PM",
        driver: "Sarah Wilson",
        driverPhone: "+1 (555) 987-6543",
        currentStatus: "out_for_delivery",
      });

      setTrackingUpdates(MOCK_TRACKING_UPDATES);
      setStatus("out_for_delivery");
    } catch (error) {
      console.error("Error fetching delivery:", error);
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  // useEffect يعتمد فقط على fetchDelivery
  useEffect(() => {
    fetchDelivery();
  }, [fetchDelivery]);

  const handleCallDriver = () => window.open(`tel:${delivery?.driverPhone}`);
  const handleCallCustomer = () => window.open(`tel:${delivery?.phone}`);
  const handleNavigateToOrders = () => navigate("/orders");

  if (loading) {
    return (
      <div className="delivery-loading">
        <div className="loading-content">
          <div className="loading-icon"></div>
          <div className="loading-text">
            <div className="line"></div>
            <div className="line short"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!delivery) {
    return (
      <div className="delivery-not-found">
        <div className="not-found-content">
          <h2>Delivery Not Found</h2>
          <button onClick={handleNavigateToOrders}>Back to Orders</button>
        </div>
      </div>
    );
  }

  return (
    <div className="delivery">
      <SideBar />
      <div className="delivery-page">
        <header className="delivery-header">
          <div className="header-content">
            <div className="header-left">
              <button
                onClick={handleNavigateToOrders}
                className="back-button"
                aria-label="Back to orders"
              >
                <svg viewBox="0 0 24 24" className="back-icon">
                  <path
                    d="M15 19l-7-7 7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </button>
              <div className="header-title">
                <h1>Delivery #{orderId}</h1>
                <p>Real-time tracking</p>
              </div>
            </div>
            <div className="header-right">
              <span className={`status-badge status-${status}`}>
                {status.replace("_", " ").toUpperCase()}
              </span>
            </div>
          </div>
        </header>

        <main className="delivery-main">
          <div className="main-container">
            <div className="main-grid">
              <div className="main-content">
                <section className="delivery-card">
                  <div className="card-header">
                    <div>
                      <h2>{delivery.customer}</h2>
                      <p>{delivery.address}</p>
                    </div>
                    <div className={`status-indicator status-${status}`}>
                      {status.replace("_", " ").toUpperCase()}
                    </div>
                  </div>

                  <div className="contact-grid">
                    <div className="contact-item">
                      <label>📞 Customer</label>
                      <button
                        onClick={handleCallCustomer}
                        className="contact-button customer"
                      >
                        <span className="delivery-phone">{delivery.phone}</span>
                      </button>
                    </div>
                    <div className="contact-item">
                      <label>🚚 Driver</label>
                      <button
                        onClick={handleCallDriver}
                        className="contact-button driver"
                      >
                        <span>{delivery.driver}</span>
                        <span className="driver-phone">{delivery.driverPhone}</span>
                      </button>
                    </div>
                  </div>

                  <div className="items-section">
                    <h3>Package Contents</h3>
                    <div className="items-list">
                      {delivery.items.map((item, index) => (
                        <div key={index} className="item-row">
                          <img src={item.image} alt={item.name} />
                          <div className="item-details">
                            <h4>{item.name}</h4>
                            <p>Qty: {item.qty}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="total-section">
                      <div className="total-row">
                        <span className="total-amount">{delivery.total}</span>
                        <span className="eta">ETA: {delivery.estimatedDelivery}</span>
                      </div>
                    </div>
                  </div>
                </section>

                <div className="action-buttons">
                  <button className="action-button primary">✅ Mark as Delivered</button>
                  <button className="action-button secondary">📱 Navigate</button>
                  <button className="action-button warning">⚠️ Issue Report</button>
                </div>
              </div>

              <aside className="sidebar">
                <div className="live-map">
                  <div className="map-header">
                    <div className="live-indicator"></div>
                    <h3>Live Location</h3>
                  </div>
                  <div className="map-placeholder">
                    <div className="truck-icon">🚚</div>
                    <p className="distance">3.2 mi away</p>
                    <p className="eta-text">ETA: 18 min</p>
                  </div>
                </div>

                <div className="tracking-panel">
                  <h3>📊 Recent Updates</h3>
                  <div className="tracking-list">
                    {trackingUpdates.map((update, index) => (
                      <div key={index} className="tracking-item">
                        <div className="timeline-dot"></div>
                        <div className="tracking-content">
                          <div className="tracking-header">
                            <span>{update.status}</span>
                            <span>{update.time}</span>
                          </div>
                          <p>{update.location}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Delivery;