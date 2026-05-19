import { useState, useEffect } from 'react';
import { PLACEHOLDER_IMAGE } from "@/lib/media";

interface AvatarCarouselProps {
  className?: string;
}

export default function AnimatedAvatarCarousel({ className = "" }: AvatarCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const avatars = [
    PLACEHOLDER_IMAGE,
    PLACEHOLDER_IMAGE, 
    PLACEHOLDER_IMAGE,
    PLACEHOLDER_IMAGE,
    PLACEHOLDER_IMAGE
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      // Start fade out animation
      setIsVisible(false);
      
      // After fade out completes, change image and fade in
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % avatars.length);
        setIsVisible(true);
      }, 500); // Half second for fade out
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [avatars.length]);

  return (
    <div className={`relative ${className}`}>
      {/* Main animated avatar */}
      <div className="relative w-32 h-32 mx-auto">
        {/* Sliding animation container */}
        <div className="absolute inset-0 overflow-hidden rounded-full">
          <img
            src={avatars[currentIndex]}
            alt={`Alex Avatar ${currentIndex + 1}`}
            className={`absolute inset-0 w-full h-full object-contain rounded-full border-4 border-pink-200 shadow-lg bg-gradient-to-br from-pink-50 to-purple-50 transition-all duration-500 transform ${
              isVisible 
                ? 'translate-x-0 opacity-100 scale-100' 
                : 'translate-x-full opacity-0 scale-95'
            }`}
            style={{
              filter: 'drop-shadow(0 10px 20px rgba(255, 192, 203, 0.3))'
            }}
          />
          
          {/* Next image sliding in from left */}
          <img
            src={avatars[(currentIndex + 1) % avatars.length]}
            alt={`Next Alex Avatar`}
            className={`absolute inset-0 w-full h-full object-contain rounded-full border-4 border-pink-200 shadow-lg bg-gradient-to-br from-pink-50 to-purple-50 transition-all duration-500 transform ${
              isVisible 
                ? '-translate-x-full opacity-0 scale-95' 
                : 'translate-x-0 opacity-100 scale-100'
            }`}
            style={{
              filter: 'drop-shadow(0 10px 20px rgba(255, 192, 203, 0.3))'
            }}
          />
        </div>

        {/* Sparkle effects around the avatar */}
        <div className="absolute -inset-4 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-pink-400 rounded-full opacity-70 animate-ping"
              style={{
                left: `${15 + Math.cos(i * 60 * Math.PI / 180) * 45}%`,
                top: `${15 + Math.sin(i * 60 * Math.PI / 180) * 45}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: '2s'
              }}
            />
          ))}
        </div>

        {/* Rotating ring effect */}
        <div className="absolute inset-0 w-32 h-32 border-2 border-purple-300 rounded-full animate-spin opacity-30" 
             style={{ animationDuration: '8s' }} />
        <div className="absolute inset-2 w-28 h-28 border-2 border-pink-300 rounded-full animate-spin opacity-40" 
             style={{ animationDuration: '6s', animationDirection: 'reverse' }} />
      </div>

      {/* Avatar indicator dots */}
      <div className="flex justify-center space-x-2 mt-4">
        {avatars.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-pink-500 scale-125' 
                : 'bg-pink-200 hover:bg-pink-300'
            }`}
          />
        ))}
      </div>

      {/* Floating text */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-xs text-pink-500 font-handwritten animate-pulse">
          Your loving Alex ✨
        </p>
      </div>
    </div>
  );
}
