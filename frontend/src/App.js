import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

const getStoredUser = () => {
  const rawUser = localStorage.getItem("user");
  return rawUser ? JSON.parse(rawUser) : null;
};

const App = () => {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = getStoredUser();
    if (storedUser && localStorage.getItem("token")) {
      setUser(storedUser);
      setPage("dashboard");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setPage("login");
  };

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} onNavigate={setPage} />

      {page === "register" && (
        <RegisterPage onAuthSuccess={setUser} onNavigate={setPage} />
      )}

      {page === "login" && (
        <LoginPage onAuthSuccess={setUser} onNavigate={setPage} />
      )}

      {page === "dashboard" && (
        <ProtectedRoute user={user} onNavigate={setPage}>
          <Dashboard user={user} />
        </ProtectedRoute>
      )}
    </>
  );
};

export default App;
