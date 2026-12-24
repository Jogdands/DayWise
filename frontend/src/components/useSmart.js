import { useEffect, useState } from 'react';
import api, { errorText } from '../services/api';

export const today = () => new Date().toLocaleDateString('en-CA');

// Loads one GET endpoint; reload() fetches it again
export default function useSmart(url, date = today()) {
  const [state, setState] = useState({});
  const reload = () => api.get(url, { params: { date, tz: new Date().getTimezoneOffset() } })
    .then((r) => setState({ data: r.data.data }))
    .catch((e) => setState({ error: errorText(e) }));
  useEffect(() => { reload(); }, [url, date]);
  return { ...state, reload };
}
