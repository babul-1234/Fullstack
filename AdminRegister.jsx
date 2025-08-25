// import axios from "axios";
// import { useState } from "react";

// const AdminRegister = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const handleRegister = async () => {
//     try {
//       const res = await axios.post("http://localhost:5000/admin/register", {
//         username,
//         password,
//       });
//       setMessage(res.data.message);
//       alert("Registration Successful!");
//     } catch (error) {
//       const errMsg = error.response?.data?.error || "Registration failed";
//       setMessage(errMsg);
//       alert(errMsg);
//     }
//   };

//   return (
//     <div>
//       <h2>Admin Register</h2>
//       <input
//         type="text"
//         placeholder="Username"
//         value={username}
//         onChange={(e) => setUsername(e.target.value)}
//       /><br />
//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       /><br />
//       <button onClick={handleRegister}>Register</button>
//       <p style={{ color: "red" }}>{message}</p>
//     </div>
//   );
// };

// export default AdminRegister;
import axios from "axios";
import { useState } from "react";
import "./AdminRegister.css";

const AdminRegister = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    try {
      const res = await axios.post("http://localhost:5000/admin/register", {
        username,
        password,
      });
      setMessage(res.data.message);
      alert("Registration Successful!");
    } catch (error) {
      const errMsg = error.response?.data?.error || "Registration failed";
      setMessage(errMsg);
      alert(errMsg);
    }
  };

  return (
    <div className="admin-register-container">
      <h2>Admin Register</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleRegister}>Register</button>
      <p>{message}</p>
    </div>
  );
};

export default AdminRegister;
