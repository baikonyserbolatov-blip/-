import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import MediaGallery from '../components/MediaGallery';
import { fetchGameDetails } from '../services/api';

const GameDetailPage = () => {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGame = async () => {
      try {
        const data = await fetchGameDetails(id);
        setGame(data);
      } catch (error) {
        console.error("Failed to fetch game details", error);
      } finally {
        setLoading(false);
      }
    };
    loadGame();
  }, [id]);

  if (loading) return <div className="pt-24 text-center text-accent animate-pulse">Loading Game Details...</div>;
  if (!game) return <div className="pt-24 text-center">Game not found</div>;

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column - Media & Description */}
        <div className="lg:col-span-2 space-y-8">
          {game.media && game.media.length > 0 && <MediaGallery media={game.media} />}

          <div className="space-y-6">
            <h1 className="text-5xl font-black italic uppercase tracking-tighter">{game.title}</h1>
            <div className="flex flex-wrap gap-2">
              {game.categories?.map(cat => (
                <span key={cat.id} className="bg-white/5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-muted">
                  {cat.name}
                </span>
              ))}
            </div>
            <div className="prose prose-invert max-w-none">
              <p className="text-xl text-muted leading-relaxed">{game.description}</p>
            </div>
          </div>
        </div>

        {/* Right Column - Buy Box & Details */}
        <div className="space-y-8">
          <div className="glass p-8 rounded-2xl sticky top-24">
            <div className="mb-8">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl font-black">${game.current_discount || game.price}</span>
                {game.current_discount && (
                  <span className="text-xl text-muted line-through mb-1">${game.price}</span>
                )}
              </div>
              <p className="text-sm text-green-400 font-bold">Special Offer</p>
            </div>

            <div className="space-y-4">
              <button className="btn-primary w-full py-4 text-xl uppercase tracking-tighter italic">Buy Now</button>
              <button className="w-full bg-white/5 hover:bg-white/10 py-4 rounded-lg font-bold transition-all uppercase tracking-tighter italic">Add to cart</button>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Developer</span>
                <span className="font-bold">{game.developer}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Publisher</span>
                <span className="font-bold">{game.publisher}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Release Date</span>
                <span className="font-bold">{game.release_date}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameDetailPage;
