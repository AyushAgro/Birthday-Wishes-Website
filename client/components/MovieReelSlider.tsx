import { useState, useRef, useEffect, useCallback } from 'react';
import { X, ZoomIn } from 'lucide-react';
import ZoomPortal from '@/pages/ZoomPortal';

interface ReelImage {
  src: string;
  alt: string;
}

interface MovieReelSliderProps {
  images: ReelImage[];
  speed?: number; // pixels per frame
  className?: string;
}

export default function MovieReelSlider({ 
  images, 
  speed = 1.2, 
  className = "" 
}: MovieReelSliderProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<ReelImage | null>(null);
  const [isReady, setIsReady] = useState(false);
  const animationRef = useRef<HTMLDivElement>(null);
  const [scrollPos, setScrollPos] = useState(0);
  const frameIdRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  const loopedImages = [...images, ...images, ...images];

  // Initialize component with delay to prevent initial freeze
  useEffect(() => {
    const initTimer = setTimeout(() => {
      setIsReady(true);
    }, 100); // Small delay to let DOM settle

    return () => clearTimeout(initTimer);
  }, []);

  // Optimized animation with throttling
  const animate = useCallback((currentTime: number) => {
    if (!isReady || isPaused) return;

    // Throttle animation to ~60fps max
    if (currentTime - lastTimeRef.current < 16) {
      frameIdRef.current = requestAnimationFrame(animate);
      return;
    }

    lastTimeRef.current = currentTime;

    setScrollPos(prev => {
      const element = animationRef.current;
      if (!element) return prev;
      
      const scrollWidth = element.scrollWidth / 3;
      return prev >= scrollWidth ? 0 : prev + speed;
    });

    frameIdRef.current = requestAnimationFrame(animate);
  }, [isPaused, speed, isReady]);

  useEffect(() => {
    if (!isReady || isPaused) {
      if (frameIdRef.current) {
        cancelAnimationFrame(frameIdRef.current);
      }
      return;
    }

    frameIdRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (frameIdRef.current) {
        cancelAnimationFrame(frameIdRef.current);
      }
    };
  }, [animate, isPaused, isReady]);

  const handleImageClick = (image: ReelImage, e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomedImage(image);
    setIsPaused(true);
  };

  const closeZoomedView = () => {
    setZoomedImage(null);
    setIsPaused(false);
  };

  const handleBackdropClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) closeZoomedView();
  };

  const handleMouseEnter = () => {
    if (!zoomedImage) setIsPaused(true);
  };

  const handleMouseLeave = () => {
    if (!zoomedImage) setIsPaused(false);
  };

  return (
    <>
      <div className={`relative overflow-hidden ${className}`}>
        {/* Loading state */}
        {!isReady && (
          <div className="h-80 flex items-center justify-center bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg">
            <div className="text-pink-600 font-handwritten text-lg animate-pulse">
              🎬 Loading beautiful memories...
            </div>
          </div>
        )}

        {/* Reel */}
        {isReady && (
          <div 
            className="flex h-80 py-4 px-4"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div
              ref={animationRef}
              className="flex space-x-4"
              style={{
                transform: `translateX(-${scrollPos}px)`,
                willChange: 'transform', // Optimize for transforms
                backfaceVisibility: 'hidden', // Prevent flickering
              }}
            >
              {loopedImages.map((image, index) => (
                <div
                  key={`${image.src}-${index}`} // Better key for performance
                  className="flex-shrink-0 relative group cursor-pointer"
                  onClick={(e) => handleImageClick(image, e)}
                >
                  <div className="w-56 h-72 bg-gradient-to-br from-gray-100 to-gray-300 rounded-lg p-1 shadow-lg transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy" // Optimize image loading
                      className="w-full h-full object-cover rounded-md border border-gray-300"
                      style={{
                        filter: 'contrast(1.1) brightness(1.05) saturate(1.1)'
                      }}
                    />
                    <div className="absolute inset-0 bg-black/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="bg-white/90 rounded-full p-2 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                        <ZoomIn className="w-6 h-6 text-gray-700" />
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-100/30 to-purple-100/30 rounded-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fade effect on edges */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-transparent via-transparent to-white/80 pointer-events-none" />

        {/* Status indicator */}
        <div className="absolute bottom-4 right-4 z-20 text-xs text-gray-600 bg-white/70 px-2 py-1 rounded">
          {!isReady ? 'Loading...' : isPaused ? (zoomedImage ? 'ZOOMED' : 'PAUSED') : 'PLAYING'}
        </div>
      </div>

      {/* Zoomed image modal */}
      {zoomedImage && (
        <ZoomPortal>
          <div className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4" onClick={handleBackdropClick}>
            <button
              onClick={closeZoomedView}
              className="absolute top-4 right-4 z-[10000] bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative max-w-4xl max-h-full z-[9999]">
              <img
                src={zoomedImage.src}
                alt={zoomedImage.alt}
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                style={{ filter: 'contrast(1.1) brightness(1.05) saturate(1.1)' }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <p className="text-white text-lg font-handwritten text-center">{zoomedImage.alt} ✨</p>
              </div>
              <div className="absolute top-4 left-4 bg-white/20 text-white px-3 py-2 rounded-full text-sm">🔍 Zoomed View</div>
            </div>

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/80 text-center z-[9999]">
              <p className="text-sm font-handwritten">Click anywhere outside the image or the ✕ button to close</p>
            </div>
          </div>
        </ZoomPortal>
      )}
    </>
  );
}
