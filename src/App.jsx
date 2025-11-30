import AppRoutes from "./AppRoutes";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/auth/AuthContext";

export default function App() {
  return (
    <div className="flex flex-col" data-theme="dim">
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}
