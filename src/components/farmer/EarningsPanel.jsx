import { IndianRupee, TrendingUp } from 'lucide-react';

function EarningsPanel({ totalEarnings, orders }) {
  const deliveredOrders = orders.filter((o) => o.status === 'Delivered');

  return (
    <div className="ks-fd-stack">
      <div className="ks-fd-stats-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        <div className="ks-fd-stat-card">
          <div className="ks-fd-stat-card__top">
            <span className="ks-fd-stat-card__title">Total Demo Earnings</span>
            <span className="ks-fd-stat-card__icon">
              <IndianRupee size={18} />
            </span>
          </div>
          <div className="ks-fd-stat-card__value">
            ₹{totalEarnings.toLocaleString('en-IN')}
          </div>
          <div className="ks-fd-stat-card__sub">Demonstration data only</div>
        </div>

        <div className="ks-fd-stat-card">
          <div className="ks-fd-stat-card__top">
            <span className="ks-fd-stat-card__title">Monthly Demo Earnings</span>
            <span className="ks-fd-stat-card__icon ks-fd-stat-card__icon--accent">
              <TrendingUp size={18} />
            </span>
          </div>
          <div className="ks-fd-stat-card__value">₹32,400</div>
          <div className="ks-fd-stat-card__sub">Sample November summary</div>
        </div>
      </div>

      <div className="ks-fd-panel">
        <div className="ks-fd-panel__header">
          <div>
            <h3>Recent Demo Transactions</h3>
            <p className="ks-fd-muted">
              Illustrative payout records based on delivered demo orders.
            </p>
          </div>
        </div>

        {deliveredOrders.length === 0 ? (
          <p className="ks-fd-muted">No delivered orders yet. Mark an order as Delivered to see it here.</p>
        ) : (
          <div className="ks-fd-table-wrap">
            <table className="ks-fd-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Buyer</th>
                  <th>Product</th>
                  <th>Date</th>
                  <th>Demo Amount</th>
                </tr>
              </thead>
              <tbody>
                {deliveredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customerName}</td>
                    <td>{order.productName}</td>
                    <td>{order.date}</td>
                    <td>
                      <strong>₹{order.amount.toLocaleString('en-IN')}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default EarningsPanel;
