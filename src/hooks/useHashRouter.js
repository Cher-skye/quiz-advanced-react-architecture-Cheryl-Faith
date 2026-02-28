import { useState, useEffect } from "react";

export function useHashRouter() {
    const [path, setPath] = useState(
        () => window.location.hash.replace("#", "") || "/login"
    );

    useEffect(() => {
        const handler = () =>
            setPath(window.location.hash.replace("#", "") || "/login");
        window.addEventListener("hashchange", handler);
        return () => window.removeEventListener("hashchange", handler);
    }, []);

    const navigate = (to) => {
        window.location.hash = to;
    };

    return { path, navigate };
}
