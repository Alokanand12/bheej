const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

function OrdersTable({ orders, onUpdateStatus }) {
  return (
    <div className="ks-fd-panel">
      <div className="ks-fd-panel__header">
        <div>
          <h3>Orders Management ({orders.length})</h3>
          <p className="ks-fd-muted">
            Demo orders from customers and bulk buyers. Update status to test workflow.
          </p>
        </div>
      </div>

      <div className="ks-fd-table-wrap">
        <table className="ks-fd-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>
                  <strong>{order.id}</strong>
                </td>
                <td>{order.customerName}</td>
                <td>{order.productName}</td>
                <td>{order.quantity} kg</td>
                <td>₹{order.amount.toLocaleString('en-IN')}</td>
                <td>{order.date}</td>
                <td>
                  <select
                    className="ks-fd-select ks-fd-select--sm"
                    value={order.status}
                    onChange={(e) => onUpdateStatus(order.id, e.target.value)}
                    aria-label={`Status for order ${order.id}`}
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrdersTable;
