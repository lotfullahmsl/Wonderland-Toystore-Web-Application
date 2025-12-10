import { Link } from 'react-router-dom';
import './Dashboard.css'; // Optional, but added for styling

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="container">
        <h1>Welcome to Your Dashboard</h1>
        <p>Your Toyland account is active! Explore our toys and start shopping.</p>
        <div className="dashboard-actions">
          <Link to="/" className="dashboard-link">Back to Home</Link>
          <Link to="/products" className="dashboard-link">Browse Products</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;