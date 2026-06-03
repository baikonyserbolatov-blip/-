import React, { useState } from 'react';

const MediaGallery = ({ media }) => {
  const [activeMedia, setActiveMedia] = useState(media[0]);

  return (
    <div className="space-y-4">
      <div className="aspect-video w-full rounded-xl overflow-hidden bg-surface shadow-2xl">
        {activeMedia?.is_video ? (
          <video src={activeMedia.file} controls className="w-full h-full object-cover" />
        ) : (
          <img src={activeMedia?.file} alt="Preview" className="w-full h-full object-cover" />
        )}
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {media.map((item, index) => (
          <button
            key={index}
            onClick={() => setActiveMedia(item)}
            className={`flex-shrink-0 w-32 aspect-video rounded-md overflow-hidden border-2 transition-all ${activeMedia === item ? 'border-accent' : 'border-transparent opacity-50 hover:opacity-100'}`}
          >
            <img src={item.file} alt="Thumbnail" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default MediaGallery;
