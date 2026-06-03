import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ActivityFeedPage from './pages/ActivityFeedPage';
import GameDetailPage from './pages/GameDetailPage';
import { fetchGames, fetchActivities } from './services/api';

function App() {
  const [games, setGames] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const gamesData = await fetchGames();
        const activitiesData = await fetchActivities();
        setGames(gamesData);
        setActivities(activitiesData);
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center text-accent text-2xl font-bold animate-pulse uppercase tracking-tighter">Loading Xenon...</div>;

  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage games={games} />} />
          <Route path="/activity" element={<ActivityFeedPage activities={activities} />} />
          <Route path="/game/:id" element={<GameDetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
