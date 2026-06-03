import React from 'react';
import HeroSection from '../components/HeroSection';
import GameCard from '../components/GameCard';

const HomePage = ({ games }) => {
  const featuredGame = games[0];
  const flashSales = games.filter(g => g.current_discount);
  const newReleases = games.slice(1, 5);

  return (
    <div className="pt-20">
      <HeroSection game={featuredGame} />

      <div className="container mx-auto px-6 py-12 space-y-16">
        {/* Flash Sales Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold italic uppercase tracking-tighter">
              <span className="text-accent">Special</span> Offers
            </h2>
            <button className="text-sm font-bold uppercase tracking-widest text-muted hover:text-white transition-colors">View All</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {flashSales.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>

        {/* New & Trending Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold italic uppercase tracking-tighter">
              New & <span className="text-accent">Trending</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {newReleases.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
