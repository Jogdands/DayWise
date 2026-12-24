import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import useSmart from '../components/useSmart';

function Chart({ title, data, x, y }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {data.some((d) => d[y] > 0) ? (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data}><XAxis dataKey={x} /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey={y} fill="#4046c7" /></BarChart>
        </ResponsiveContainer>
      ) : <p>No data yet.</p>}
    </section>
  );
}

export default function Analytics({ weeklyOnly }) {
  const { data, error } = useSmart('/smart/analytics');
  if (error) return <p className="error">{error}</p>;
  if (!data) return <p>Loading…</p>;
  const weekly = <Chart title="Completed in the last 7 days" data={data.weekly} x="date" y="completed" />;
  if (weeklyOnly) return weekly;
  return (
    <>
      <h1>Analytics</h1>
      <p>Productivity: {data.productivity}% of all tasks completed.</p>
      {weekly}
      <Chart title="Completed and not completed" data={data.status} x="name" y="count" />
      <Chart title="Tasks by category" data={data.categories} x="name" y="count" />
    </>
  );
}
