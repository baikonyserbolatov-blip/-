import React from 'react';
import { useNavigate } from 'react-router-dom';

const GameCard = ({ game }) => {
  const navigate = useNavigate();
  const discountPercent = game.current_discount
    ? Math.round((1 - (game.current_discount / game.price)) * 100)
    : 0;

  return (
    <div
      onClick={() => navigate(`/game/${game.id}`)}
      className="group relative bg-surface rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer"
    >
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={game.cover_image}
          alt={game.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg truncate">{game.title}</h3>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            {discountPercent > 0 && (
              <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">
                -{discountPercent}%
              </span>
            )}
            <div className="flex flex-col">
              {discountPercent > 0 && (
                <span className="text-xs text-muted line-through">${game.price}</span>
              )}
              <span className="font-bold text-accent">
                ${game.current_discount || game.price}
              </span>
            </div>
          </div>
          <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-accent p-2 rounded-md">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 100-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
