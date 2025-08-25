import { Link } from "react-router-dom";
import './App.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h2>Welcome to Admin Dashboard</h2>
      <nav className="dashboard-nav">
        <Link to="/add-student">➕ Add Student</Link> |{" "}
        <Link to="/attendance">📅 Mark Attendance</Link> |{" "}
        <Link to="/view-student">📋 View Students</Link> |{" "}
        <Link to="/add-performance">📊 Add Marks</Link> |{" "}
        <Link to="/view-performance">📄 View Marks</Link>
      </nav>
    </div>
  );
};

export default Dashboard;
