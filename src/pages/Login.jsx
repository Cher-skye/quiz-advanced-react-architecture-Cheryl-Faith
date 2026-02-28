import { useState } from "react";
import { useStore } from "../context/StoreContext";
import USERS from "../data/users";

export default function LoginPage({ navigate }) {
    const { dispatch } = useStore();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [emailError, setEmailError] = useState("");
    const [authError, setAuthError] = useState("");

    const handleEmailChange = (val) => {
        setEmail(val);
        setAuthError("");
        setEmailError(
            val && !val.includes("@") ? "Enter a valid email address." : ""
        );
    };

    const handleSubmit = () => {
        setAuthError("");
        if (!email.includes("@")) {
            setEmailError("Enter a valid email address.");
            return;
        }
        const user = USERS.find(
            (u) => u.email === email && u.password === password
        );
        if (!user) {
            setAuthError("Invalid email or password.");
            return;
        }
        dispatch({ type: "LOGIN", payload: email });
        navigate("/products");
    };

    const error = emailError || authError;

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-eyebrow">Welcome Back</div>
                <div className="login-title">
                    Sign in to
                    <br />
                    your
                    <br />
                    account
                </div>
                <div className="login-subtitle">
                    Access your cart and continue shopping.
                </div>

                {error && <div className="error-box">{error}</div>}

                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                        className="form-input"
                        type="text"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => handleEmailChange(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input
                        className="form-input"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    />
                </div>

                <button className="btn-signin" onClick={handleSubmit}>
                    Sign In →
                </button>

                <div className="login-hint">
                    Use any email + password (4+ chars) to sign in.
                </div>
            </div>
        </div>
    );
}
