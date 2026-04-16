import { useState } from "react";
import axios from "axios";
const API = process.env.REACT_APP_API_URL;

function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    try {
      setLoading(true);

      const res = await axios.post(`${API}/auth/login`, {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      setIsLoggedIn(true);
    } catch {
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  const register = async () => {
    try {
      setLoading(true);

      await axios.post(`${API}/auth/register`, {
        email,
        password
      });

      alert("Registered successfully! Now login.");
    } catch {
      alert("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>

      {/* LEFT SIDE */}
      <div style={left}>
        <h1 style={{ fontSize: "40px" }}>💼 Expense Manager</h1>
        <p style={{ marginTop: "10px", color: "#9ca3af" }}>
          Track your spending smartly 💡
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div style={right}>
        <div style={card}>
          <h2 style={{ marginBottom: "20px" }}>🔐 Welcome Back</h2>

          <input
            placeholder="📧 Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={input}
          />

          <input
            type="password"
            placeholder="🔑 Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={input}
          />

          {/* LOGIN BUTTON */}
          <button onClick={login} style={loginBtn} disabled={loading}>
            {loading ? <div style={spinner}></div> : "🚀 Login"}
          </button>

          {/* REGISTER BUTTON */}
          <button onClick={register} style={registerBtn} disabled={loading}>
            🆕 Create Account
          </button>
        </div>
      </div>
    </div>
  );
}

/* 🎨 STYLES */

const container = {
  display: "flex",
  height: "100vh",
  background: "#0f172a",
  color: "#fff"
};

const left = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #4f46e5, #7c3aed)"
};

const right = {
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const card = {
  background: "rgba(255,255,255,0.05)",
  padding: "30px",
  borderRadius: "12px",
  width: "300px",
  backdropFilter: "blur(10px)",
  boxShadow: "0 8px 25px rgba(0,0,0,0.3)"
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "none",
  outline: "none",
  background: "#1e293b",
  color: "#fff"
};

const loginBtn = {
  width: "100%",
  padding: "10px",
  background: "#4f46e5",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  marginBottom: "10px",
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const registerBtn = {
  width: "100%",
  padding: "10px",
  background: "#334155",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

/* 🔥 SPINNER */
const spinner = {
  width: "20px",
  height: "20px",
  border: "3px solid #fff",
  borderTop: "3px solid transparent",
  borderRadius: "50%",
  animation: "spin 1s linear infinite"
};

export default Login;