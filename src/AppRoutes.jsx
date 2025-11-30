import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import TravelPlanView from "./pages/TravelPlanView";
import Profile from "./pages/UserProfile";
import ProtectedRoute from "./component/ProtectedRoutes";
import Header from "./pages/Header";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Header>
              <Dashboard />
            </Header>
          </ProtectedRoute>
        }
      />

      <Route
        path="/travel-plans/:planId"
        element={
          <ProtectedRoute>
            <Header>
              <TravelPlanView />
            </Header>
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Header>
              <Profile />
            </Header>
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={
          <ProtectedRoute>
            <Header>
              <div>404 Not Found</div>
            </Header>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
