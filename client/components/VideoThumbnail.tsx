import { useState, useRef, useEffect } from 'react';
import { Play } from 'lucide-react';
import { PLACEHOLDER_IMAGE, isPlaceholderMedia } from '@/lib/media';

interface VideoThumbnailProps {
  src: string;
  alt: string;
  caption: string;
  className?: string;
  onClick?: () => void;
}

export default function VideoThumbnail({ src, alt, caption, className = "", onClick }: VideoThumbnailProps) {
  const [thumbnail, setThumbnail] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (isPlaceholderMedia(src)) {
      setThumbnail(PLACEHOLDER_IMAGE);
      setIsLoading(false);
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    if (!video || !canvas) return;

    const extractThumbnail = () => {
      try {
        // Set video to first frame
        video.currentTime = 0.1;
        
        const handleLoadedData = () => {
          const ctx = canvas.getContext('2d');
          if (!ctx) return;
          
          // Set canvas dimensions to match video
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          
          // Draw the first frame to canvas
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          
          // Convert canvas to data URL
          const thumbnailDataUrl = canvas.toDataURL('image/jpeg', 0.8);
          setThumbnail(thumbnailDataUrl);
          setIsLoading(false);
        };

        const handleError = () => {
          setIsLoading(false);
        };

        video.addEventListener('loadeddata', handleLoadedData);
        video.addEventListener('error', handleError);
        
        // Load the video
        video.load();

        return () => {
          video.removeEventListener('loadeddata', handleLoadedData);
          video.removeEventListener('error', handleError);
        };
      } catch (error) {
        console.error('Error extracting thumbnail:', error);
        setIsLoading(false);
      }
    };

    extractThumbnail();
  }, [src]);

  return (
    <div className={`relative cursor-pointer group ${className}`} onClick={onClick}>
      {/* Hidden video for thumbnail extraction */}
      <video
        ref={videoRef}
        className="hidden"
        muted
        preload="metadata"
      >
        <source src={src} type="video/mp4" />
      </video>
      
      {/* Hidden canvas for thumbnail generation */}
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Thumbnail display */}
      <div className="relative">
        {isLoading ? (
          <div className="w-full min-w-[300px] h-48 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg mb-3 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
          </div>
        ) : thumbnail ? (
          <img
            src={thumbnail}
            alt={alt}
            className="w-full min-w-[300px] h-48 object-cover rounded-lg mb-3 object-top transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full min-w-[300px] h-48 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg mb-3 flex items-center justify-center">
            <div className="text-gray-500 text-center">
              <Play className="w-8 h-8 mx-auto mb-2" />
              <span className="text-sm">Video Preview</span>
            </div>
          </div>
        )}
        
        {/* Play overlay */}
        <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center group-hover:bg-black/30 transition-colors">
          <Play className="w-16 h-16 text-white drop-shadow-lg" />
        </div>
      </div>
      
      <p className="text-sm text-gray-600 font-handwritten">
        {caption}
      </p>
    </div>
  );
}
