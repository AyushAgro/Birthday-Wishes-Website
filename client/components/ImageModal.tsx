import { X, Download, Heart } from "lucide-react";
import { useEffect } from "react";
import { PLACEHOLDER_IMAGE, isPlaceholderMedia } from "@/lib/media";

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  caption?: string;
  isVideo?: boolean;
}

export default function ImageModal({ isOpen, onClose, src, alt, caption, isVideo = false }: ImageModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative z-10 max-w-7xl max-h-[90vh] mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-100 to-purple-100 border-b border-pink-200">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-600" />
            <h3 className="font-script text-pink-600 text-lg">{alt}</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const link = document.createElement('a');
                link.href = src;
                link.download = alt;
                link.click();
              }}
              className="p-2 hover:bg-pink-200 rounded-full transition-colors"
              title="Download"
            >
              <Download className="w-5 h-5 text-pink-600" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-pink-200 rounded-full transition-colors"
              title="Close"
            >
              <X className="w-5 h-5 text-pink-600" />
            </button>
          </div>
        </div>

        {/* Media Content */}
        <div className="relative bg-black/5">
          {isVideo ? (
            <video
              src={src}
              controls
              className="w-full max-h-[70vh] object-contain"
              poster={isPlaceholderMedia(src) ? PLACEHOLDER_IMAGE : undefined}
              autoPlay={!isPlaceholderMedia(src)}
            >
              Your browser does not support the video tag.
            </video>
          ) : (
            <img 
              src={src}
              alt={alt}
              className="w-full max-h-[70vh] object-contain"
            />
          )}
        </div>

        {/* Caption */}
        {caption && (
          <div className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 border-t border-pink-200">
            <p className="text-center text-gray-700 font-handwritten text-lg">
              {caption}
            </p>
          </div>
        )}

        {/* Close instruction */}
      </div>
    </div>
  );
}
