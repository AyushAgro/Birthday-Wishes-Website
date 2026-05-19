import { useState } from 'react';

interface BackgroundFreeAvatarProps {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
}

export default function BackgroundFreeAvatar({ src, alt, className = "", onClick }: BackgroundFreeAvatarProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className={`relative ${className}`} onClick={onClick}>
      {/* Background removal effect using CSS filters */}
      <img 
        src={src}
        alt={alt}
        className={`w-full h-full object-contain transition-all duration-500 ${
          imageLoaded 
            ? 'opacity-100 filter brightness-110 contrast-110 saturate-110' 
            : 'opacity-0'
        }`}
        style={{
          // Advanced CSS filters to simulate background removal
          filter: 'brightness(1.1) contrast(1.15) saturate(1.1) drop-shadow(0 0 20px rgba(255, 192, 203, 0.3))',
          mixBlendMode: 'multiply',
          background: 'radial-gradient(circle, transparent 60%, rgba(255, 255, 255, 0.9) 80%)'
        }}
        onLoad={() => setImageLoaded(true)}
      />
      
      {/* Optional glowing effect */}
      <div 
        className="absolute inset-0 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(255, 192, 203, 0.4) 0%, transparent 70%)',
          filter: 'blur(10px)',
          transform: 'scale(1.1)'
        }}
      />
      
      {!imageLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full animate-pulse" />
      )}
    </div>
  );
}
