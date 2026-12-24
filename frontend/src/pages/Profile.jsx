import { useState } from 'react';
import api, { errorText } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState(user.name);
  const [hours, setHours] = useState(user.availableHoursPerDay);
  const [message, setMessage] = useState('');
  const save = async (e) => {
    e.preventDefault();
    try {
      await api.put('/auth/profile', { name, availableHoursPerDay: Number(hours) });
      window.location.reload(); // reloads the saved user everywhere
    } catch (err) { setMessage(errorText(err)); }
  };
  return (
    <form className="card" onSubmit={save}>
      <h1>Profile</h1>
      <p>{user.email}</p>
      <label>Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
      <label>Available hours per day<input type="number" min="1" max="24" step="0.5" value={hours} onChange={(e) => setHours(e.target.value)} required /></label>
      {message && <p className="error">{message}</p>}
      <button>Save profile</button>
    </form>
  );
}
