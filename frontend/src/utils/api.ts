
export const fetchClaimedItems = async () => {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const res = await fetch(`${ITEMS_API_BASE}/claimed`, { headers });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const claimItem = async (id: string) => {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const res = await fetch(`${ITEMS_API_BASE}/${id}/claim`, {
    method: 'POST',
    headers,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

const AUTH_API_BASE = 'http://localhost:5000/api/auth';
const ITEMS_API_BASE = 'http://localhost:5000/api/items';


export const fetchAuth = async (url: string, options: RequestInit = {}, token?: string) => {
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  const res = await fetch(`${AUTH_API_BASE}${url}`, { ...options, headers });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const fetchItems = async (url: string) => {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const res = await fetch(`${ITEMS_API_BASE}${url}`, { headers });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};


export const uploadItemImage = async (url: string, formData: FormData, token?: string) => {
  const headers = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const res = await fetch(`${ITEMS_API_BASE}${url}`, {
    method: 'POST',
    body: formData,
    headers,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};
