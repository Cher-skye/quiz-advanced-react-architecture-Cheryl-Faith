import { createContext, useContext, useReducer, useEffect } from "react";

function calcTotals(cart) {
    return {
        totalItems: cart.reduce((s, i) => s + i.qty, 0),
        totalPrice: cart.reduce((s, i) => s + i.price * i.qty, 0),
    };
}

function getInitialState() {
    try {
        const savedCart = localStorage.getItem("obsidian_cart");
        const savedUser = localStorage.getItem("obsidian_user");
        const cart = savedCart ? JSON.parse(savedCart) : [];
        const user = savedUser ? JSON.parse(savedUser) : null;
        return {
            user,
            isAuthenticated: !!user,
            cart,
            ...calcTotals(cart),
        };
    } catch {
        return {
            user: null,
            isAuthenticated: false,
            cart: [],
            totalItems: 0,
            totalPrice: 0,
        };
    }
}

function reducer(state, action) {
    switch (action.type) {
        case "LOGIN":
            return { ...state, user: action.payload, isAuthenticated: true };

        case "LOGOUT":
            return {
                user: null,
                isAuthenticated: false,
                cart: [],
                totalItems: 0,
                totalPrice: 0,
            };

        case "ADD_TO_CART": {
            const exists = state.cart.find((i) => i.id === action.payload.id);
            const cart = exists
                ? state.cart.map((i) =>
                    i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
                )
                : [...state.cart, { ...action.payload, qty: 1 }];
            return { ...state, cart, ...calcTotals(cart) };
        }

        case "REMOVE_FROM_CART": {
            const cart = state.cart.filter((i) => i.id !== action.payload);
            return { ...state, cart, ...calcTotals(cart) };
        }

        case "INCREMENT_ITEM": {
            const cart = state.cart.map((i) =>
                i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
            );
            return { ...state, cart, ...calcTotals(cart) };
        }

        case "DECREMENT_ITEM": {
            const cart = state.cart
                .map((i) => (i.id === action.payload ? { ...i, qty: i.qty - 1 } : i))
                .filter((i) => i.qty > 0);
            return { ...state, cart, ...calcTotals(cart) };
        }

        case "CLEAR_CART":
            return { ...state, cart: [], totalItems: 0, totalPrice: 0 };

        default:
            return state;
    }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, getInitialState());

    useEffect(() => {
        localStorage.setItem("obsidian_cart", JSON.stringify(state.cart));
    }, [state.cart]);

    useEffect(() => {
        if (state.user) {
            localStorage.setItem("obsidian_user", JSON.stringify(state.user));
        } else {
            localStorage.removeItem("obsidian_user");
        }
    }, [state.user]);

    return (
        <StoreContext.Provider value={{ state, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
}

export function useStore() {
    const ctx = useContext(StoreContext);
    if (!ctx) throw new Error("useStore must be used inside StoreProvider");
    return ctx;
}
