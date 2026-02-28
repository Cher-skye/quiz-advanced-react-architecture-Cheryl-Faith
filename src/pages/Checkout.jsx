import { useStore } from "../context/StoreContext";

export default function CheckoutPage({ navigate, onPlaceOrder }) {
    const { state, dispatch } = useStore();

    const handlePlaceOrder = () => {
        onPlaceOrder({
            user: state.user,
            totalItems: state.totalItems,
            totalPrice: state.totalPrice,
        });
        dispatch({ type: "CLEAR_CART" });
        navigate("/summary");
    };

    if (state.cart.length === 0) {
        return (
            <div className="page">
                <div className="page-eyebrow">Checkout</div>
                <div className="page-title">Your Cart</div>
                <div className="empty-cart">
                    <div className="empty-cart-icon">🛒</div>
                    <h3>Your cart is empty</h3>
                    <p>Add some products before checking out.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="page-eyebrow">Checkout</div>
            <div className="page-title">Your Cart</div>
            <div className="page-sub">
                {state.totalItems} item{state.totalItems !== 1 ? "s" : ""} ready for
                purchase
            </div>

            <div className="checkout-layout">
                {/* Items */}
                <div className="cart-list">
                    {state.cart.map((item) => (
                        <div className="cart-item" key={item.id}>
                            <div className="cart-item-icon">{item.icon}</div>
                            <div className="cart-item-info">
                                <div className="cart-item-name">{item.name}</div>
                                <div className="cart-item-qty">
                                    Qty: {item.qty} × ${item.price.toFixed(2)}
                                </div>
                            </div>
                            <div className="qty-controls">
                                <button
                                    className="qty-btn"
                                    onClick={() =>
                                        dispatch({ type: "DECREMENT_ITEM", payload: item.id })
                                    }
                                >
                                    −
                                </button>
                                <span className="qty-num">{item.qty}</span>
                                <button
                                    className="qty-btn"
                                    onClick={() =>
                                        dispatch({ type: "INCREMENT_ITEM", payload: item.id })
                                    }
                                >
                                    +
                                </button>
                            </div>
                            <div className="cart-item-price">
                                ${(item.price * item.qty).toFixed(2)}
                            </div>
                            <button
                                className="btn-remove"
                                onClick={() =>
                                    dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
                                }
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="order-summary">
                    <div className="order-summary-title">Order Summary</div>
                    {state.cart.map((item) => (
                        <div className="summary-line" key={item.id}>
                            <span>
                                {item.name.split(" ").slice(0, 2).join(" ")} ×{item.qty}
                            </span>
                            <span>${(item.price * item.qty).toFixed(2)}</span>
                        </div>
                    ))}
                    <div className="summary-line">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <hr className="summary-divider" />
                    <div className="summary-total">
                        <span className="summary-total-label">Total</span>
                        <span className="summary-total-price">
                            ${state.totalPrice.toFixed(2)}
                        </span>
                    </div>
                    <button className="btn-place-order" onClick={handlePlaceOrder}>
                        Place Order →
                    </button>
                </div>
            </div>
        </div>
    );
}
