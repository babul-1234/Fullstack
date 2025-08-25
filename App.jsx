import { useState, } from "react";
import { Link, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import AddPerformance from "./AddPerformance";
import AddStudent from "./AddStudent";
import AdminLogin from "./AdminLogin";
import AdminRegister from "./AdminRegister";
import './App.css';

import MarkAttendance from "./MarkAttendance";
import ViewPerformance from "./ViewPerformance";
import ViewStudent from "./ViewStudent";

function App() {
 
  const [token, setToken] = useState(null);

  if (!token) {
    return <AdminLogin setToken={setToken} />;
  }
  


  return (
    <div>
      {/* <AdminRegister/> */}
     
      <Router>
         
      <div className="app">
        <h1>Student Performance & Attendance System</h1>
    
        <nav>
          <Link to="/">Add Student</Link> |{" "}
          <Link to="/attendance">Mark Attendance</Link> |{" "}
          <Link to="/view">View Student</Link> | {" "} 
          <Link to="/register">New User</Link> | {"  "}
          <Link to="/add-performance">Add Marks</Link> | {" "}
          <Link to="/view-performance">View Marks</Link>
          
     

        </nav>
        {/* <Link to="/register">Register here</Link> */}
        
        <Routes>
          <Route path="/" element={<AddStudent />} />
          <Route path="/attendance" element={<MarkAttendance />} />
          <Route path="/view" element={<ViewStudent />} />
          <Route path="/login" element={<AdminLogin />} /> 
          <Route path="/register" element={<AdminRegister />} />
          <Route path="/add-performance" element={<AddPerformance />} /> 
           <Route path="/view-performance" element={<ViewPerformance />} />
        </Routes>
      </div>
    </Router>
    </div>
    
  );
}

export default App;



