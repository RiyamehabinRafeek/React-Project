import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API = process.env.REACT_APP_API_URL;

function Dashboard({ setIsLoggedIn }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [expenses, setExpenses] = useState([]);

  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const token = localStorage.getItem("token");

  // ✅ FIXED HERE
  const fetchExpenses = useCallback(async () => {
    const res = await axios.get(`${API}/expenses`, {
      headers: { Authorization: token }
    });
    setExpenses(res.data);
  }, [token]);

  // ✅ FIXED HERE
  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const handleSubmit = async () => {
    if (editId) {
      await axios.put(
        `${API}/expenses/${editId}`,
        { title, amount, category, date },
        { headers: { Authorization: token } }
      );
      setEditId(null);
    } else {
      await axios.post(
        `${API}/expenses`,
        { title, amount, category, date },
        { headers: { Authorization: token } }
      );
    }

    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");

    fetchExpenses();
  };

  const startEdit = (e) => {
    setTitle(e.title);
    setAmount(e.amount);
    setCategory(e.category);
    setDate(e.date?.substring(0, 10));
    setEditId(e._id);
  };

  const confirmDelete = async () => {
    await axios.delete(`${API}/expenses/${deleteId}`, {
      headers: { Authorization: token }
    });

    setDeleteId(null);
    fetchExpenses();
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  const total = expenses.reduce((a, b) => a + Number(b.amount), 0);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f3f4f6" }}>

      {/* SIDEBAR */}
      <div style={sidebar}>
        <h2>💼 Expense Manager</h2>

        <nav style={{ marginTop: "30px" }}>
          <Link to="/" style={linkStyle}>🏠 Dashboard</Link>
          <Link to="/analytics" style={linkStyle}>📊 Analytics</Link>
        </nav>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: "30px" }}>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h2>📋 My Expenses</h2>
          <button onClick={logout} style={logoutBtn}>🚪 Logout</button>
        </div>

        <div style={totalCard}>
          💵 Total Spending: ₹{total}
        </div>

        <div style={card}>
          <h3>{editId ? "✏️ Edit Expense" : "➕ Add New Expense"}</h3>

          <div style={{ display: "grid", gap: "10px" }}>
            <input value={title} placeholder="📝 Title" onChange={e=>setTitle(e.target.value)} />
            <input value={amount} placeholder="💰 Amount" onChange={e=>setAmount(e.target.value)} />
            <input value={category} placeholder="📂 Category" onChange={e=>setCategory(e.target.value)} />
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
          </div>

          <button onClick={handleSubmit} style={primaryBtn}>
            {editId ? "🔄 Update Expense" : "➕ Add Expense"}
          </button>
        </div>

        <h3 style={{ marginTop: "20px" }}>📌 Recent Transactions</h3>

        {expenses.length === 0 && (
          <p style={{ color: "#6b7280" }}>📭 No expenses added yet</p>
        )}

        {expenses.map(e => (
          <div key={e._id} style={expenseCard}>
            <div>
              <strong>🧾 {e.title}</strong><br/>
              💰 ₹{e.amount} • 📂 {e.category}
            </div>

            <div style={{ textAlign: "right" }}>
              <small>📅 {e.date?.substring(0,10)}</small><br/>
              <button onClick={() => startEdit(e)} style={editBtn}>✏️</button>
              <button onClick={() => setDeleteId(e._id)} style={deleteBtn}>🗑️</button>
            </div>
          </div>
        ))}

      </div>

      {deleteId && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3>⚠️ Delete Expense</h3>
            <p>This action cannot be undone.</p>

            <div style={{ marginTop: "15px" }}>
              <button onClick={() => setDeleteId(null)} style={cancelBtn}>
                Cancel
              </button>

              <button onClick={confirmDelete} style={deleteBtnModal}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

/* 🎨 Styles (UNCHANGED) */
const sidebar = { width: "220px", background: "#111827", color: "#fff", padding: "20px" };
const linkStyle = { display: "block", color: "#9ca3af", marginBottom: "15px", textDecoration: "none" };
const card = { background: "#fff", padding: "20px", borderRadius: "10px", marginTop: "20px", boxShadow: "0 4px 10px rgba(0,0,0,0.08)" };
const expenseCard = { background: "#fff", padding: "15px", marginTop: "10px", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" };
const primaryBtn = { marginTop: "10px", padding: "10px", background: "#4f46e5", color: "#fff", border: "none", borderRadius: "6px", fontWeight: "bold" };
const logoutBtn = { background: "#ef4444", color: "#fff", border: "none", padding: "8px 12px", borderRadius: "6px" };
const totalCard = { background: "#eef2ff", padding: "12px", borderRadius: "8px", marginTop: "15px", fontWeight: "bold" };
const editBtn = { marginRight: "5px", border: "none", background: "transparent", cursor: "pointer", fontSize: "16px" };
const deleteBtn = { border: "none", background: "transparent", cursor: "pointer", fontSize: "16px" };
const modalOverlay = { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center" };
const modalBox = { background: "#fff", padding: "25px", borderRadius: "10px", textAlign: "center", width: "300px" };
const cancelBtn = { marginRight: "10px", padding: "8px 15px", border: "none", borderRadius: "6px", background: "#e5e7eb" };
const deleteBtnModal = { padding: "8px 15px", border: "none", borderRadius: "6px", background: "#ef4444", color: "#fff" };

export default Dashboard;