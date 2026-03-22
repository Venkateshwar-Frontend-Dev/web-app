import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", users: 200 },
  { name: "Feb", users: 400 },
  { name: "Mar", users: 350 },
  { name: "Apr", users: 600 },
];

const LineChartComponent = () => {
  return (
    <div className="chart-card">
      <div className="chart-card-head">
        <h3>User Growth</h3>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="var(--text-dark-light-color)" />
          <YAxis stroke="var(--text-dark-light-color)" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="users"
            stroke="#52c41a"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartComponent;
