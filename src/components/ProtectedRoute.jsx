import { useEffect } from "react";
import { useStore } from "../context/StoreContext";

export default function ProtectedRoute({ children, navigate }) {
    const { state } = useStore();

    useEffect(() => {
        if (!state.isAuthenticated) navigate("/login");
    }, [state.isAuthenticated]);

    if (!state.isAuthenticated) return null;

    return children;
}
