const BASE_URL = 'http://localhost:8000/api';

export const fetchGames = async () => {
  const res = await fetch(`${BASE_URL}/games/`);
  return res.json();
};

export const fetchActivities = async () => {
  const res = await fetch(`${BASE_URL}/activities/`);
  return res.json();
};

export const fetchGameDetails = async (id) => {
  const res = await fetch(`${BASE_URL}/games/${id}/`);
  return res.json();
};
