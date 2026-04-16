import { useState } from "react";
import Login from "./Login";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

function AppWrapper() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  return (
    <Router>

      {!isLoggedIn ? (
        <Login setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <Routes>

          {/* Dashboard */}
          <Route
            path="/"
            element={<Dashboard setIsLoggedIn={setIsLoggedIn} />}
          />

          {/* Analytics */}
          <Route
            path="/analytics"
            element={<Analytics />}
          />

          {/* Redirect */}
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      )}

    </Router>
  );
}

export default AppWrapper;