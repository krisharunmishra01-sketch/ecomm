const API_URL = import.meta.env.VITE_API_URL || '';

export const api = async (path, options = {}) => {
  const token = JSON.parse(localStorage.getItem('user') || 'null')?.token;
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  const response = await fetch(`${API_URL}/api${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
};
