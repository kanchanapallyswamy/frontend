const BASE_URL = "http://127.0.0.1:8000";

export const fetchGenders = async () => {
  const res = await fetch(`${BASE_URL}/genders`);
  if (!res.ok) throw new Error("Failed to fetch genders");
  return res.json();
};

export const fetchClients = async (gender, min, max) => {
  const res = await fetch(`${BASE_URL}/clients/${gender}/${min}/${max}`);
  if (!res.ok) throw new Error("Failed to fetch clients");
  return res.json();
};
