import React from 'react';

const HeroSection = ({ game }) => {
  if (!game) return null;

  return (
    <div className="relative h-[70vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={game.cover_image}
          alt={game.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent"></div>
      </div>

      <div className="relative h-full container mx-auto px-6 flex flex-col justify-end pb-16">
        <span className="text-accent font-bold tracking-widest uppercase mb-2">Featured & Recommended</span>
        <h2 className="text-5xl md:text-7xl font-black mb-4 max-w-2xl leading-tight uppercase italic">{game.title}</h2>
        <p className="text-muted text-lg max-w-xl mb-8 line-clamp-3">
          {game.description}
        </p>
        <div className="flex items-center gap-4">
          <button className="btn-primary text-lg px-8 py-3">Buy Now</button>
          <button className="bg-white/10 hover:bg-white/20 px-8 py-3 rounded font-bold transition-all">Add to Wishlist</button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
