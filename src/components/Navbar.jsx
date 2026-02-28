import { useState } from "react";
import { useStore } from "../context/StoreContext";

export default function Navbar({
    navigate,
    currentPath,
    darkMode,
    onToggleDark,
}) {
    const { state, dispatch } = useStore();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        dispatch({ type: "LOGOUT" });
        navigate("/login");
        setMenuOpen(false);
    };

    const handleNav = () => setMenuOpen(false);

    return (
        <>
            <nav className="navbar">
                <div className="navbar-brand">
                    OBS<span className="brand-accent">|</span>DIAN
                </div>

                {/* Desktop links */}
                <div className="navbar-right desktop-only">
                    <span className="navbar-email">{state.user}</span>
                    <a
                        href="#/products"
                        className={`nav-link ${currentPath === "/products" ? "active" : ""
                            }`}
                    >
                        Products
                    </a>
                    <a
                        href="#/checkout"
                        className={`nav-link ${currentPath === "/checkout" ? "active" : ""
                            }`}
                    >
                        Checkout 
                        {state.totalItems > 0 && (
                            <span className="badge">{state.totalItems}</span>
                        )}
                    </a>
                    <button className="btn-logout" onClick={handleLogout}>
                        Logout
                    </button>
                    <button
                        className="btn-darkmode"
                        onClick={onToggleDark}
                        title="Toggle dark mode"
                    >
                        {darkMode ? "☀️" : "🌙"}
                    </button>
                </div>

                {/* Mobile right: dark toggle + hamburger */}
                <div className="navbar-right mobile-only">
                    <button
                        className="btn-darkmode"
                        onClick={onToggleDark}
                        title="Toggle dark mode"
                    >
                        {darkMode ? "☀️" : "🌙"}
                    </button>
                    <button
                        className={`hamburger ${menuOpen ? "open" : ""}`}
                        onClick={() => setMenuOpen((o) => !o)}
                        aria-label="Toggle menu"
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </nav>

            {/* Mobile */}
            <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
                <div className="mobile-menu-user">👤 {state.user}</div>
                <a
                    href="#/products"
                    className={`mobile-nav-link ${currentPath === "/products" ? "active" : ""
                        }`}
                    onClick={handleNav}
                >
                    Products
                </a>
                <a
                    href="#/checkout"
                    className={`mobile-nav-link ${currentPath === "/checkout" ? "active" : ""
                        }`}
                    onClick={handleNav}
                >
                    Checkout
                    {state.totalItems > 0 && (
                        <span className="badge">{state.totalItems}</span>
                    )}
                </a>
                <button
                    className="mobile-nav-link mobile-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>

            {menuOpen && (
                <div className="menu-overlay" onClick={() => setMenuOpen(false)} />
            )}
        </>
    );
}
