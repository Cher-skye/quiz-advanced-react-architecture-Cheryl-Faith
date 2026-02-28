import { useState } from "react";
import { useStore } from "../context/StoreContext";
import PRODUCTS from "../data/products";

export default function ProductsPage() {
    const { state, dispatch } = useStore();
    const [toast, setToast] = useState(null);

    const handleAdd = (product) => {
        dispatch({ type: "ADD_TO_CART", payload: product });
        setToast(`${product.name} added!`);
        setTimeout(() => setToast(null), 2000);
    };

    return (
        <div className="page">
            <div className="page-eyebrow">Our Collection</div>
            <div className="page-title">Featured Products</div>
            <div className="page-sub">
                Handpicked tech essentials for the discerning professional.
            </div>

            <div className="products-grid">
                {PRODUCTS.map((p) => {
                    const inCart = state.cart.find((i) => i.id === p.id);
                    return (
                        <div className="product-card" key={p.id}>
                            {p.badge && <div className="product-badge">{p.badge}</div>}
                            <div className="product-img">{p.icon}</div>
                            <div className="product-body">
                                <div className="product-name">{p.name}</div>
                                <div className="product-price">
                                    ${p.price.toFixed(2)}
                                    <span className="price-currency">USD</span>
                                    {inCart && (
                                        <span className="original">qty: {inCart.qty}</span>
                                    )}
                                </div>
                                <button
                                    className={`btn-add ${inCart ? "in-cart" : ""}`}
                                    onClick={() => handleAdd(p)}
                                >
                                    {inCart ? `✓ In Cart (${inCart.qty})` : "+ Add to Cart"}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {toast && (
                <div
                    style={{
                        position: "fixed",
                        bottom: "1.5rem",
                        right: "1.5rem",
                        background: "#111",
                        color: "#fff",
                        padding: "0.7rem 1.2rem",
                        borderRadius: "4px",
                        fontSize: "0.85rem",
                        borderLeft: "3px solid var(--orange)",
                        zIndex: 999,
                    }}
                >
                    {toast}
                </div>
            )}
        </div>
    );
}
