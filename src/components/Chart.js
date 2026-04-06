import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell
} from "recharts";
const ChartSection = () => {
  const { transactions } = useContext(AppContext);
const COLORS = ["#61060b", "#834040", "#9b5050", "#83040d"];

  const lineData = transactions.map(t => ({ date: t.date, amount: t.amount }));

  const pieData = Object.values(
    transactions.reduce((acc, t) => {
      acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
      acc[t.category].value += t.amount;
      return acc;
    }, {})
  );

  return (
    <div className="row mt-4">
      <div className="col-md-6">
        
<LineChart width={350} height={250} data={lineData}>
  <XAxis dataKey="date" stroke="#ccc" />
  <YAxis stroke="#ccc" />
  <Tooltip />
  <Line
    type="monotone"
    dataKey="amount"
    stroke="#e50914"
    strokeWidth={3}
    dot={{ r: 4 }}
  />
</LineChart>

<PieChart width={350} height={250}>
  <Pie data={pieData} dataKey="value" nameKey="name">
    {pieData.map((entry, index) => (
      <Cell key={index} fill={COLORS[index % COLORS.length]} />
    ))}
  </Pie>
  <Tooltip />
</PieChart>
      </div>
    </div>
  );
};

export default ChartSection;
