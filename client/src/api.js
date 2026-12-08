// Small fetch wrapper that adds the JWT and throws readable errors.
export const getToken = () => {
  try {
    return JSON.parse(localStorage.getItem('user'))?.token || null;
  } catch {
    return null;
  }
};

export async function api(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

const baseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const res = await fetch(`${baseUrl}/api${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }
  if (!res.ok) throw new Error(data?.message || `Request failed (${res.status})`);
  return data;
}

export const money = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
