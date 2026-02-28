import { useState, useEffect } from "react";
import { StoreProvider, useStore } from "./context/StoreContext";
import { useHashRouter } from "./hooks/useHashRouter";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/Login";
import ProductsPage from "./pages/Products";
import CheckoutPage from "./pages/Checkout";
import SummaryPage from "./pages/Summary";

import "./App.css";

function AppRouter() {
  const { state } = useStore();
  const { path, navigate } = useHashRouter();
  const [summary, setSummary] = useState({
    user: "",
    totalItems: 0,
    totalPrice: 0,
  });
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("obsidian_dark") === "true"
  );

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    localStorage.setItem("obsidian_dark", darkMode);
  }, [darkMode]);

  // Redirect
  useEffect(() => {
    if (state.isAuthenticated && path === "/login") navigate("/products");
    if (!state.isAuthenticated && ["/checkout", "/summary"].includes(path))
      navigate("/login");
  }, [path, state.isAuthenticated]);

  const showNavbar = state.isAuthenticated && path !== "/login";

  return (
    <>
      {showNavbar && (
        <Navbar
          navigate={navigate}
          currentPath={path}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
        />
      )}

      {path === "/login" && <LoginPage navigate={navigate} />}

      {path === "/products" && (
        <ProtectedRoute navigate={navigate}>
          <ProductsPage />
        </ProtectedRoute>
      )}

      {path === "/checkout" && (
        <ProtectedRoute navigate={navigate}>
          <CheckoutPage navigate={navigate} onPlaceOrder={setSummary} />
        </ProtectedRoute>
      )}

      {path === "/summary" && (
        <ProtectedRoute navigate={navigate}>
          <SummaryPage navigate={navigate} summary={summary} />
        </ProtectedRoute>
      )}
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}
