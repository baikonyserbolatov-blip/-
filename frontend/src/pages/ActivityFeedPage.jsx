import React from 'react';

const ActivityFeedPage = ({ activities }) => {
  return (
    <div className="pt-24 pb-20 max-w-3xl mx-auto px-6">
      <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-12">Friend <span className="text-accent">Activity</span></h1>

      <div className="space-y-6">
        {activities.map((activity, index) => (
          <div key={index} className="glass p-6 rounded-xl flex gap-6 items-center group hover:bg-white/10 transition-colors">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-purple-600 flex-shrink-0 flex items-center justify-center text-2xl font-bold">
              {activity.user.username[0].toUpperCase()}
            </div>
            <div className="flex-grow">
              <p className="text-lg">
                <span className="font-bold text-accent">{activity.user.username}</span>
                {' '}
                <span className="text-muted">{activity.action}</span>
                {' '}
                {activity.game && <span className="font-bold italic text-white">{activity.game.title}</span>}
              </p>
              <p className="text-xs text-muted uppercase tracking-widest mt-1">
                {new Date(activity.timestamp).toLocaleDateString()}
              </p>
            </div>
            {activity.game && (
              <div className="hidden sm:block w-32 aspect-video rounded-md overflow-hidden opacity-50 group-hover:opacity-100 transition-opacity">
                <img src={activity.game.cover_image} alt="Game" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeedPage;
