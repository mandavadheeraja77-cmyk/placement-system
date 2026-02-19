import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

function Home() {
  return (
    <div style={styles.page}>
      <h1>Placement Interaction System 🚀</h1>

      <Link to="/student">
        <button style={styles.button}>Student Register</button>
      </Link>

      <Link to="/company">
        <button style={styles.button}>Company Post Job</button>
      </Link>

      <Link to="/login">
        <button style={styles.button}>Login</button>
      </Link>
    </div>
  );
}

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    if (email === "admin@gmail.com" && password === "1234") {
      navigate("/dashboard");
    } else {
      setMessage("Invalid Credentials ❌");
    }
  };

  return (
    <div style={styles.page}>
      <h2>Login Page 🔐</h2>

      <input
        placeholder="Email"
        style={styles.input}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /><br /><br />

      <input
        placeholder="Password"
        type="password"
        style={styles.input}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br /><br />

      <button style={styles.button} onClick={handleLogin}>
        Login
      </button>

      <p>{message}</p>
    </div>
  );
}

function Dashboard() {
  return (
    <div style={styles.page}>
      <h2>Admin Dashboard 📊</h2>
      <p>Welcome Admin! You are logged in successfully.</p>
      <Link to="/">
        <button style={styles.button}>Go Home</button>
      </Link>
    </div>
  );
}

function Student() {
  return (
    <div style={styles.page}>
      <h2>Student Registration 🎓</h2>
      <input placeholder="Name" style={styles.input} /><br /><br />
      <input placeholder="Branch" style={styles.input} /><br /><br />
      <button style={styles.button}>Submit</button>
    </div>
  );
}

function Company() {
  return (
    <div style={styles.page}>
      <h2>Company Job Posting 🏢</h2>
      <input placeholder="Company Name" style={styles.input} /><br /><br />
      <input placeholder="Job Role" style={styles.input} /><br /><br />
      <button style={styles.button}>Post Job</button>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/student" element={<Student />} />
        <Route path="/company" element={<Company />} />
      </Routes>
    </Router>
  );
}

const styles = {
  page: {
    textAlign: "center",
    padding: "60px",
    fontFamily: "Arial"
  },
  button: {
    margin: "10px",
    padding: "10px 20px",
    backgroundColor: "#1e3a8a",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  input: {
    padding: "8px",
    width: "250px"
  }
};

export default App;
