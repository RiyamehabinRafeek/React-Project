import { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import { Link } from "react-router-dom";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale
} from "chart.js";

const API = process.env.REACT_APP_API_URL;

ChartJS.register(BarElement, CategoryScale, LinearScale);

function Analytics() {
  const [expenses, setExpenses] = useState([]);
  const [view, setView] = useState("monthly");
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get(`${API}/expenses`, {
      headers: { Authorization: token }
    }).then(res => setExpenses(res.data));
  }, [token]);

  // ✅ MONTH ORDER FIX
  const monthOrder = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const monthly = {};

  monthOrder.forEach(m => monthly[m] = 0);

  expenses.forEach(e => {
    const m = new Date(e.date).toLocaleString("default", { month: "short" });
    monthly[m] += Number(e.amount);
  });

  // ✅ YEARLY
  const yearly = {};
  expenses.forEach(e => {
    const y = new Date(e.date).getFullYear();
    yearly[y] = (yearly[y] || 0) + Number(e.amount);
  });

  // ✅ CATEGORY BASED
  const category = {};
  expenses.forEach(e => {
    const c = e.category || "Other";
    category[c] = (category[c] || 0) + Number(e.amount);
  });

  // 🔁 SWITCH DATA
  let chartData = {};
  let label = "";

  if (view === "monthly") {
    chartData = monthly;
    label = "Monthly Expenses";
  } else if (view === "yearly") {
    chartData = yearly;
    label = "Yearly Expenses";
  } else {
    chartData = category;
    label = "Category-wise Expenses";
  }

  const data = {
    labels: Object.keys(chartData),
    datasets: [{
      label: label,
      data: Object.values(chartData),
      backgroundColor: [
        "#4f46e5","#22c55e","#f59e0b",
        "#ef4444","#06b6d4","#a855f7",
        "#14b8a6","#f97316"
      ]
    }]
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* SIDEBAR */}
      <div style={sidebar}>
        <h2>💰 Expense</h2>
        <Link to="/" style={linkStyle}>🏠 Dashboard</Link>
        <Link to="/analytics" style={linkStyle}>📊 Analytics</Link>
      </div>

      {/* CONTENT */}
      <div style={{ flex: 1, padding: "30px", background:"#f3f4f6" }}>
        <h2>Analytics</h2>

        {/* 🔘 TOGGLES */}
        <div style={{ marginBottom: "20px" }}>
          <button onClick={()=>setView("monthly")} style={view==="monthly"?activeBtn:btn}>Monthly</button>
          <button onClick={()=>setView("yearly")} style={view==="yearly"?activeBtn:btn}>Yearly</button>
          <button onClick={()=>setView("category")} style={view==="category"?activeBtn:btn}>Category</button>
        </div>

        {/* 📊 CHART */}
        <div style={card}>
          <Bar data={data} />
        </div>
      </div>
    </div>
  );
}

// 🎨 Styles
const sidebar = {
  width: "220px",
  background: "#111827",
  color: "#fff",
  padding: "20px"
};

const linkStyle = {
  display: "block",
  color: "#9ca3af",
  marginBottom: "15px",
  textDecoration: "none"
};

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px"
};

const btn = {
  padding: "8px 15px",
  marginRight: "10px",
  border: "none",
  borderRadius: "6px",
  background: "#e5e7eb"
};

const activeBtn = {
  ...btn,
  background: "#4f46e5",
  color: "#fff"
};

export default Analytics;