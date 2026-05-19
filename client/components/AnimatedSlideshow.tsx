import { useState, useEffect } from 'react';

interface SlideshowImage {
  src: string;
  alt: string;
  borderColor: string;
}

interface AnimatedSlideshowProps {
  images: SlideshowImage[];
  interval?: number;
  className?: string;
}

export default function AnimatedSlideshow({ 
  images, 
  interval = 7000, 
  className = "" 
}: AnimatedSlideshowProps) {
  const [currentIndices, setCurrentIndices] = useState([0, 1, 2, 3]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      
      // After transition starts, update the indices
      setTimeout(() => {
        setCurrentIndices(prev => 
          prev.map(index => (index + 4) % images.length)
        );
        setIsTransitioning(false);
      }, 600); // Half of transition duration
      
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  const getImageAtIndex = (arrayIndex: number) => {
    const imageIndex = currentIndices[arrayIndex];
    return images[imageIndex] || images[0];
  };

  return (
    <div className={`relative ${className}`}>
      {/* Slideshow container */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 relative overflow-hidden">
        {[0, 1, 2, 3].map((position) => {
          const image = getImageAtIndex(position);
          return (
            <div 
              key={position}
              className="relative h-32 overflow-hidden rounded-xl group"
            >
              {/* Current image */}
              <img 
                src={image.src}
                alt={image.alt}
                className={`absolute inset-0 w-full h-full object-cover border-3 ${image.borderColor} shadow-md transition-all duration-1200 transform group-hover:scale-110 ${
                  isTransitioning 
                    ? 'translate-y-full opacity-0 rotate-3' 
                    : 'translate-y-0 opacity-100 rotate-0'
                }`}
                style={{
                  filter: 'brightness(1.05) contrast(1.1)',
                  transition: 'all 1.2s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              />
              
              {/* Next image sliding up */}
              <img 
                src={images[(currentIndices[position] + 4) % images.length]?.src || images[0].src}
                alt={images[(currentIndices[position] + 4) % images.length]?.alt || images[0].alt}
                className={`absolute inset-0 w-full h-full object-cover border-3 ${image.borderColor} shadow-md transition-all duration-1200 transform ${
                  isTransitioning 
                    ? 'translate-y-0 opacity-100 rotate-0' 
                    : 'translate-y-full opacity-0 rotate-3'
                }`}
                style={{
                  // filter: 'brightness(1.05) contrast(1.1)',
                  transition: 'all 1.2s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              />

              {/* Shimmer effect */}
              <div 
                className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 transition-transform duration-1200 ${
                  isTransitioning ? 'translate-x-full' : '-translate-x-full'
                }`}
                style={{ width: '50%' }}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 rounded-xl" />
              
              {/* Corner sparkle */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-2 h-2 bg-pink-400 rounded-full animate-ping" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress indicators */}
      <div className="flex justify-center space-x-2 mb-4">
        {images.map((_, index) => {
          const isActive = currentIndices.includes(index);
          return (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                isActive 
                  ? 'bg-pink-500 scale-125 shadow-lg' 
                  : 'bg-pink-200 hover:bg-pink-300'
              }`}
            />
          );
        })}
      </div>

      {/* Floating animation indicators */}
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-1 h-1 bg-pink-400 rounded-full animate-bounce opacity-60"
              style={{
                animationDelay: `${i * 0.2}s`,
                animationDuration: '1.5s'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
