import { Property } from '../App';
import { Bed, Bath, Maximize, Eye, Play, Pause, Phone } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

interface PropertyCardProps {
  property: Property;
  onClickThumbnail: () => void;
  onClickCard: () => void;
}

export default function PropertyCard({ property, onClickThumbnail, onClickCard }: PropertyCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering onClickThumbnail
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="w-full">
      {/* Thumbnail - 9:16 vertical ratio with cinematic border */}
      <div 
        className="relative w-full aspect-[9/16] bg-gray-100 overflow-hidden mb-4 cursor-pointer group"
        onClick={onClickThumbnail}
      >
        {/* Video Background */}
        {property.videoUrl ? (
          <video
            ref={videoRef}
            src={property.videoUrl}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loop
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <div className="absolute inset-0 bg-gray-100" />
        )}
        
        {/* Play Button Overlay - Editorial Style */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button 
            className="w-11 h-11 flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/30 rounded-full transition-all duration-300 group-hover:scale-110 group-hover:bg-white/20"
            onClick={togglePlayPause}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-white fill-white" />
            ) : (
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            )}
          </button>
        </div>

        {/* Top left tag - Emerald Accent */}
        {property.tag && (
          <div className="absolute top-3 left-3 bg-[#00A859] text-white px-2.5 py-1 text-[8px] font-bold tracking-[0.15em] uppercase">
            {property.tag}
          </div>
        )}

        {/* Bottom Info Bar - Minimalist */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-1.5 opacity-90">
              <Eye className="w-3 h-3" />
              <span className="text-[9px] font-medium tracking-wider">{property.views}</span>
            </div>
            <div className="flex items-center gap-1.5 opacity-90">
              <Phone className="w-2.5 h-2.5" />
              <span className="text-[9px] font-medium tracking-wider">ENQUIRE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Details - Quiet Luxury Typography */}
      <div onClick={onClickCard} className="cursor-pointer space-y-2 px-4 pt-1">
        <div className="text-[15px] font-normal text-gray-900 leading-tight" style={{ fontFamily: "'Libre Baskerville', serif" }}>
          {property.price}
        </div>
        
        <div className="flex items-center gap-3 text-gray-400">
          <div className="flex items-center gap-1">
            <Bed className="w-3 h-3 text-gray-300" strokeWidth={1.5} />
            <span className="text-[10px] tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>{property.beds}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-3 h-3 text-gray-300" strokeWidth={1.5} />
            <span className="text-[10px] tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>{property.baths}</span>
          </div>
          <div className="flex items-center gap-1">
            <Maximize className="w-3 h-3 text-gray-300" strokeWidth={1.5} />
            <span className="text-[10px] tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>{property.area}</span>
          </div>
        </div>

        <div className="pt-1">
          <div className="text-[11px] font-bold tracking-[0.05em] uppercase text-gray-900 mb-0.5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {property.title}
          </div>
          <div className="text-[10px] text-gray-400 font-light tracking-wide uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {property.location}
          </div>
        </div>
      </div>
    </div>
  );
}