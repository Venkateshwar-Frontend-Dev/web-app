import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", sales: 400 },
  { name: "Feb", sales: 300 },
  { name: "Mar", sales: 500 },
  { name: "Apr", sales: 200 },
];

const BarChartComponent = () => {
  return (
    <div className="chart-card">
      <div className="chart-card-head">
        <h3>Monthly Sales</h3>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="var(--text-dark-light-color)" />
          <YAxis stroke="var(--text-dark-light-color)" />
          <Tooltip />
          <Bar dataKey="sales" fill="#1677ff" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartComponent;
