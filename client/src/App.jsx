import { Routes, Route, Navigate } from "react-router-dom";
import Income from "./pages/Income";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import Budget from "./pages/Budget";
import Goals from "./pages/Goals";
function App() {
  return (
    <Routes>

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/expenses"
        element={
          <ProtectedRoute>
            <Expenses />
          </ProtectedRoute>
        }
      />

      <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>

<Route
  path="/income"
  element={
    <ProtectedRoute>
  <Income />
  </ProtectedRoute>
  }
/>

<Route
  path="/budgets"
  element={
    <ProtectedRoute>
      <Budget />
    </ProtectedRoute>
  }
/>

<Route
  path="/goals"
  element={
    <ProtectedRoute>
      <Goals />
    </ProtectedRoute>
  }
/>

      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

export default App;