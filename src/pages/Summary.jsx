export default function SummaryPage({ navigate, summary }) {
    const { user, totalItems, totalPrice } = summary;

    return (
        <div className="summary-page">
            <div className="summary-card">
                <div className="summary-check">✓</div>

                <div className="summary-title">Order Confirmed!</div>
                <div className="summary-user">Thank you, {user}</div>
                <div className="summary-sub">
                    Your order has been placed successfully.
                </div>

                <div className="summary-stats">
                    <div className="stat-box">
                        <div className="stat-label">Items</div>
                        <div className="stat-value">{totalItems}</div>
                    </div>
                    <div className="stat-box">
                        <div className="stat-label">Total Paid</div>
                        <div className="stat-value">${totalPrice?.toFixed(2)}</div>
                    </div>
                    <div className="stat-box">
                        <div className="stat-label">Status</div>
                        <div className="stat-value status">Processing</div>
                    </div>
                </div>

                <button className="btn-continue" onClick={() => navigate("/products")}>
                    Continue Shopping →
                </button>
            </div>
        </div>
    );
}
