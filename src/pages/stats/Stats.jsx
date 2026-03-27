import React, { useState, useEffect } from "react";
import "./stats.scss";
import { FaDollarSign, FaShoppingCart, FaUsers, FaChartLine } from "react-icons/fa";
import SideBar from "../../compenents/sidebar/Sidebar";

const Stats = () => {
  const [stats, setStats] = useState({
    revenue: 12400, orders: 892, customers: 1567, avgOrder: 139
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        revenue: prev.revenue + Math.floor(Math.random() * 100),
        orders: prev.orders + Math.floor(Math.random() * 5),
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const StatCard = ({ icon: Icon, value, label, change }) => (
    <div className="stat-card">
      <Icon className="stat-icon" />
      <div className="stat-content">
        <div className="stat-number">{value}</div>
        <div className="stat-label">{label}</div>
        <div className={`stat-change ${change > 0 ? 'positive' : 'negative'}`}>
          {change > 0 ? `+${change}%` : `${change}%`}
        </div>
      </div>
    </div>
  );

  return (
    <div className="stats">
      <SideBar />
      <div className="stats-page">
        {/* Header */}
        <header className="hero-header">
          <h1><FaChartLine /> Dashboard Overview</h1>
          <div className="hero-controls">
            <button>Export</button>
            <button>Filters</button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="stats-grid">
          <StatCard 
            icon={FaDollarSign} 
            value={`$${stats.revenue.toLocaleString()}`}
            label="Revenue" 
            change={24.5} 
          />
          <StatCard 
            icon={FaShoppingCart} 
            value={stats.orders} 
            label="Orders" 
            change={18.2} 
          />
          <StatCard 
            icon={FaUsers} 
            value={stats.customers.toLocaleString()} 
            label="Customers" 
            change={12.8} 
          />
          <StatCard 
            icon={FaDollarSign} 
            value={`$${stats.avgOrder}`} 
            label="Avg Order" 
            change={8.3} 
          />
        </div>

        {/* Charts & Activity - Simplified */}
        <div className="charts-row">
          <div className="chart-card">📈 Revenue Chart</div>
          <div className="chart-card">📊 Orders Chart</div>
        </div>

        <div className="activity-row">
          <div className="activity-card">
            <h3>Recent Activity</h3>
            <div>New Order #ORD-1143155 • 2 min ago</div>
          </div>
          <div className="activity-card">
            <h3>Top Products</h3>
            <div>Acer Nitro 5 • $12.4K</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;