// One small helper that talks to our backend with fetch().
// Use it like:  const services = await api('/services');
//               await api('/bookings', { method: 'POST', body: { ... } });
// VITE_API_URL may be given with or without "/api" at the end (and with or
// without a trailing slash). All routes live under /api, so make sure it is there.
const RAW_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3002/api').trim().replace(/\/+$/, '');
const BASE = /\/api$/.test(RAW_BASE) ? RAW_BASE : `${RAW_BASE}/api`;

export async function api(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  // If the user is logged in, send the token so the server knows who we are
  let token = null;
  try {
    token = JSON.parse(localStorage.getItem('cleanease_user')).token;
  } catch (error) {
    token = null;
  }
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${BASE}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch (error) {
    throw new Error('Cannot reach the server. Is the backend running?');
  }

  let data = null;
  try {
    data = await response.json();
  } catch (error) {
    data = null;
  }

  if (!response.ok) {
    // The token is old or wrong: log the user out
    if (response.status === 401 && token) window.dispatchEvent(new Event('auth:logout'));
    const problem = new Error((data && data.message) || 'Something went wrong');
    problem.field = data && data.field; // which form field has the problem (if any)
    throw problem;
  }
  return data;
}
