import { useEffect, useState } from 'react';
import { api } from '../api';

// Loads data from the backend when the page opens.
// Gives back: data, loading, error and reload()
export default function useFetch(path) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [count, setCount] = useState(0); // changing this number loads the data again

  useEffect(() => {
    let ignore = false; // if the user leaves the page, ignore the late answer
    setLoading(true);
    setError('');
    api(path)
      .then((result) => !ignore && setData(result))
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [path, count]);

  return { data, loading, error, reload: () => setCount((c) => c + 1) };
}
