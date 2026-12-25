import useSmart from './useSmart';

export default function Recommendation({ date }) {
  const { data, error } = useSmart('/smart/priority', date);
  if (error) return <p className="error">{error}</p>;
  if (!data?.length) return null;
  const { task, suggestedPriority, explanation } = data[0];
  return (
    <section className="card hero">
      <h2>Do this first: {task.title}</h2>
      <p>Suggested priority: {suggestedPriority}. {explanation}</p>
      <small>Rule-based recommendation</small>
    </section>
  );
}
