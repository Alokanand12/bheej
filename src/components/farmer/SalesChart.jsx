import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const MONTHLY_SALES = [
  { month: 'Jun', sales: 14500 },
  { month: 'Jul', sales: 19200 },
  { month: 'Aug', sales: 17800 },
  { month: 'Sep', sales: 24600 },
  { month: 'Oct', sales: 28900 },
  { month: 'Nov', sales: 32400 },
];

const PRODUCT_PERFORMANCE = [
  { name: 'Tomatoes', kg: 340 },
  { name: 'Onions', kg: 290 },
  { name: 'Potatoes', kg: 410 },
  { name: 'Wheat', kg: 520 },
  { name: 'Rice', kg: 260 },
];

function SalesChart() {
  return (
    <div className="ks-fd-charts-grid">
      <div className="ks-fd-panel">
        <div className="ks-fd-panel__header">
          <h3>Monthly Sales (Demo)</h3>
          <span className="ks-fd-tag">INR</span>
        </div>
        <div style={{ width: '100%', height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MONTHLY_SALES}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E4E8E1" />
              <XAxis dataKey="month" stroke="#6B756D" fontSize={12} />
              <YAxis stroke="#6B756D" fontSize={12} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#174D32"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#E9A23B' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="ks-fd-panel">
        <div className="ks-fd-panel__header">
          <h3>Product Performance (Demo)</h3>
          <span className="ks-fd-tag">kg sold</span>
        </div>
        <div style={{ width: '100%', height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PRODUCT_PERFORMANCE}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E4E8E1" />
              <XAxis dataKey="name" stroke="#6B756D" fontSize={12} />
              <YAxis stroke="#6B756D" fontSize={12} />
              <Tooltip />
              <Bar dataKey="kg" fill="#2E7D50" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default SalesChart;
