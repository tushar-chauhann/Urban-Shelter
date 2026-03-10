import { useState, useRef, useEffect } from 'react';
import { Property } from '../App';
import { Play, Pause, Heart, MessageCircle, Share2, Phone } from 'lucide-react';

interface VideoReelItemProps {
  property: Property;
  isActive: boolean;
  isPropertyLiked: boolean;
  index: number;
  totalItems: number;
  onToggleWishlist: () => void;
  onPropertyChange: () => void;
}

export default function VideoReelItem({
  property,
  isActive,
  isPropertyLiked,
  index,
  totalItems,
  onToggleWishlist,
  onPropertyChange,
}: VideoReelItemProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayIcon, setShowPlayIcon] = useState(false);
  const playIconTimeoutRef = useRef<NodeJS.Timeout>();

  // Auto-play when this reel becomes active
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      onPropertyChange();
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [isActive, onPropertyChange]);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }

    // Show play/pause icon briefly
    setShowPlayIcon(true);
    if (playIconTimeoutRef.current) {
      clearTimeout(playIconTimeoutRef.current);
    }
    playIconTimeoutRef.current = setTimeout(() => {
      setShowPlayIcon(false);
    }, 800);
  };

  useEffect(() => {
    return () => {
      if (playIconTimeoutRef.current) {
        clearTimeout(playIconTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div 
      className="h-full snap-start relative flex items-center justify-center"
      style={{ minHeight: '100vh' }}
    >
      {/* Video Background */}
      <div className="absolute inset-0 bg-black" onClick={togglePlayPause}>
        {property.videoUrl ? (
          <video
            ref={videoRef}
            src={property.videoUrl}
            className="w-full h-full object-cover"
            loop
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <img 
            src="https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjY1ODI0MDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Property"
            className="w-full h-full object-cover opacity-70"
          />
        )}
      </div>

      {/* Play/Pause Icon Overlay - Shows briefly when toggled */}
      {showPlayIcon && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-40">
          <div className="w-20 h-20 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center animate-pulse">
            {isPlaying ? (
              <Pause className="w-10 h-10 text-white fill-white" />
            ) : (
              <Play className="w-10 h-10 text-white fill-white ml-1" />
            )}
          </div>
        </div>
      )}

      {/* Video Counter */}
      <div className="absolute top-14 left-1/2 transform -translate-x-1/2 z-50 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs">
        {index + 1} / {totalItems}
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />

      {/* Property Info Overlay - Bottom Left */}
      <div className="absolute bottom-24 left-6 right-24 z-20 text-white">
        <div className="text-2xl mb-2">{property.price}</div>
        <div className="text-base mb-1">{property.title}</div>
        <div className="text-sm text-gray-300 mb-2">{property.location}</div>
        <div className="flex items-center gap-4 text-sm">
          <span>{property.beds} beds</span>
          <span>{property.baths} baths</span>
          <span>{property.area} sqft</span>
        </div>
      </div>

      {/* Minimal Action Buttons - Right Side (Instagram Reels Style) */}
      <div className="absolute right-6 bottom-32 z-30 flex flex-col gap-5">
        {/* Call Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            window.open(`tel:+919876543210`, '_self');
          }}
          className="w-10 h-10 flex items-center justify-center active:scale-90 transition-transform"
        >
          <Phone className="w-6 h-6 text-white" strokeWidth={1.2} />
        </button>

        {/* WhatsApp Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            window.open(`https://wa.me/919876543210?text=I am interested in ${property.title}. Please share more details.`, '_blank');
          }}
          className="w-10 h-10 flex items-center justify-center active:scale-90 transition-transform"
        >
          <MessageCircle className="w-6 h-6 text-white" strokeWidth={1.2} />
        </button>

        {/* Save/Wishlist Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist();
          }}
          className="w-10 h-10 flex items-center justify-center active:scale-90 transition-transform"
        >
          <Heart 
            className={`w-6 h-6 ${isPropertyLiked ? 'fill-white text-white' : 'text-white'}`} 
            strokeWidth={1.2} 
          />
        </button>

        {/* Share Button */}
        <button 
          onClick={(e) => e.stopPropagation()}
          className="w-10 h-10 flex items-center justify-center active:scale-90 transition-transform"
        >
          <Share2 className="w-6 h-6 text-white" strokeWidth={1.2} />
        </button>
      </div>
    </div>
  );
}
