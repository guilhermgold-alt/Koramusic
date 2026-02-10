
import React from 'react';

const artists = [
  "ARTIC MONKEYS STYLE", "HANS ZIMMER VIBE", "LO-FI BEATS", "TECHNO UNDERGROUND", 
  "CINEMATIC ORCHESTRA", "TRAP SOUL", "90'S BOOM BAP", "NEO-CLASSICAL", "AMBIENT VOIDS",
  "RETROWAVE", "CYBERPUNK SESSIONS", "DEEP HOUSE"
];

const ArtistCarousel: React.FC = () => {
  return (
    <section className="py-12 bg-brand-black border-y border-white/5 overflow-hidden">
      <div className="marquee-container">
        <div className="marquee-content">
          {[...artists, ...artists].map((artist, i) => (
            <div key={i} className="flex items-center gap-6">
              <span className="text-4xl md:text-6xl font-black text-white/10 hover:text-brand-gold transition-colors duration-500 cursor-default tracking-tighter">
                {artist}
              </span>
              <div className="w-3 h-3 bg-brand-gold rounded-full opacity-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArtistCarousel;
