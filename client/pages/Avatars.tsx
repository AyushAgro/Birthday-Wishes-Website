import Layout from "@/components/Layout";
import ImageModal from "@/components/ImageModal";
import BackgroundFreeAvatar from "@/components/BackgroundFreeAvatar";
import { Users, Download, Sparkles, Wand2 } from "lucide-react";
import { useState } from "react";
import { PLACEHOLDER_IMAGE } from "@/lib/media";

export default function Avatars() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<{
    src: string;
    alt: string;
    caption: string;
  }>({ src: "", alt: "", caption: "" });

  const openModal = (src: string, alt: string, caption: string) => {
    setModalContent({ src, alt, caption });
    setModalOpen(true);
  };

  const avatars = [
    {
      src: PLACEHOLDER_IMAGE,
      alt: "Alex Avatar Original",
      caption: "Original Alex avatar design 🎨",
      category: "original"
    },
    {
      src: PLACEHOLDER_IMAGE,
      alt: "Alex Avatar Style 2",
      caption: "Stylish Alex avatar variation ✨",
      category: "stylized"
    },
    {
      src: PLACEHOLDER_IMAGE,
      alt: "Alex Avatar Style 3",
      caption: "Cute Alex avatar design 🥰",
      category: "stylized"
    },
    {
      src: PLACEHOLDER_IMAGE,
      alt: "Alex Avatar Style 4",
      caption: "Elegant Alex avatar version 💫",
      category: "stylized"
    },
    {
      src: PLACEHOLDER_IMAGE,
      alt: "Alex Avatar Style 5",
      caption: "Modern Alex avatar style 🌟",
      category: "stylized"
    }
  ];

  const downloadImage = (src: string, filename: string) => {
    const link = document.createElement('a');
    link.href = src;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-script text-pink-600 mb-4">
            Alex Avatar Collection
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 font-handwritten text-lg">
            Beautiful avatar designs for our special Alex 🎨✨
          </p>
        </div>

        {/* Background-Free Avatar Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20 mb-12">
          <h3 className="text-2xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
            <Wand2 className="w-6 h-6" />
            Background-Free Avatar ✨
          </h3>
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="lg:w-1/2">
              <div className="relative group">
                <BackgroundFreeAvatar
                  src={PLACEHOLDER_IMAGE}
                  alt="Background-Free Alex Avatar"
                  className="w-full max-w-md mx-auto h-80 cursor-pointer hover:scale-105 transition-transform rounded-2xl"
                  onClick={() => openModal(PLACEHOLDER_IMAGE, "Background-Free Alex Avatar", "Special processed version with enhanced clarity and background effects! Perfect for profile pictures with a professional look 🌟")}
                />
                <button
                  onClick={() => downloadImage(PLACEHOLDER_IMAGE, "alex-avatar-background-free.png")}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white text-pink-600 p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-pink-50 rounded-2xl p-6 border-2 border-pink-200">
                <h4 className="font-script text-pink-600 text-xl mb-3">
                  "Enhanced & Background-Free! ✨"
                </h4>
                <p className="text-gray-700 leading-relaxed font-handwritten">
                  This special version has been processed to enhance the image quality
                  and create a more professional look. The background has been softened
                  and enhanced with subtle effects that make it perfect for any profile
                  or avatar use! 🎨💫
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="bg-pink-200 text-pink-800 px-3 py-1 rounded-full text-sm">Enhanced Quality</span>
                  <span className="bg-purple-200 text-purple-800 px-3 py-1 rounded-full text-sm">Background Processed</span>
                  <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm">Professional Look</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Avatar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20 mb-12">
          <h3 className="text-2xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
            <Sparkles className="w-6 h-6" />
            Featured Avatar
          </h3>
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="lg:w-1/2">
              <div className="relative group">
                <img 
                  src={PLACEHOLDER_IMAGE} 
                  alt="Featured Alex Avatar" 
                  className="w-full max-w-md mx-auto h-80 object-contain rounded-2xl border-3 border-pink-200 shadow-lg cursor-pointer hover:scale-105 transition-transform bg-gradient-to-br from-pink-50 to-purple-50"
                  onClick={() => openModal(PLACEHOLDER_IMAGE, "Featured Alex Avatar", "The original and most beautiful Alex avatar! Perfect for profiles and social media 💖")}
                />
                <button
                  onClick={() => downloadImage(PLACEHOLDER_IMAGE, "alex-avatar-original.png")}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white text-pink-600 p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-pink-50 rounded-2xl p-6 border-2 border-pink-200">
                <h4 className="font-script text-pink-600 text-xl mb-3">
                  "Perfect profile picture! 🎨"
                </h4>
                <p className="text-gray-700 leading-relaxed font-handwritten">
                  This is our featured Alex avatar - a beautiful design that captures 
                  the essence and personality perfectly. It's great for social media 
                  profiles, discord avatars, or anywhere you want to represent yourself 
                  with style and elegance! 💫✨
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="bg-pink-200 text-pink-800 px-3 py-1 rounded-full text-sm">Clean Design</span>
                  <span className="bg-purple-200 text-purple-800 px-3 py-1 rounded-full text-sm">High Quality</span>
                  <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm">Profile Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Avatar Gallery */}
        <div className="mb-8">
          <h3 className="text-3xl font-script text-pink-600 mb-6 text-center">
            Avatar Collection 🎨
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {avatars.map((avatar, index) => (
              <div 
                key={index} 
                className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-romantic-pink/20 hover:scale-105 transition-transform group"
              >
                <div className="relative">
                  <img 
                    src={avatar.src} 
                    alt={avatar.alt}
                    className="w-full min-w-[300px] h-80 object-contain bg-gradient-to-br from-pink-50 to-purple-50 cursor-pointer"
                    onClick={() => openModal(avatar.src, avatar.alt, avatar.caption)}
                  />
                  <button
                    onClick={() => downloadImage(avatar.src, `alex-avatar-${index + 1}.${avatar.src.split('.').pop()}`)}
                    className="absolute top-4 right-4 bg-white/90 hover:bg-white text-pink-600 p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <div className="absolute top-4 left-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      avatar.category === 'original' 
                        ? 'bg-pink-200 text-pink-800' 
                        : 'bg-purple-200 text-purple-800'
                    }`}>
                      {avatar.category === 'original' ? 'Original' : 'Stylized'}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-center text-gray-600 font-handwritten">{avatar.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Usage Tips */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
          <h3 className="text-2xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
            <Users className="w-6 h-6" />
            How to Use These Avatars
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-pink-100 rounded-2xl p-6 mb-4">
                <div className="w-16 h-16 bg-pink-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📱</span>
                </div>
                <h4 className="font-script text-pink-600 text-lg mb-2">Social Media</h4>
                <p className="text-gray-600 text-sm font-handwritten">
                  Perfect for Instagram, Twitter, Facebook, and other social platforms
                </p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-2xl p-6 mb-4">
                <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">💬</span>
                </div>
                <h4 className="font-script text-purple-600 text-lg mb-2">Discord & Chat</h4>
                <p className="text-gray-600 text-sm font-handwritten">
                  Great for Discord, Slack, WhatsApp, and other messaging apps
                </p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-2xl p-6 mb-4">
                <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🎮</span>
                </div>
                <h4 className="font-script text-blue-600 text-lg mb-2">Gaming</h4>
                <p className="text-gray-600 text-sm font-handwritten">
                  Ideal for gaming profiles, Steam, and online communities
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-gray-600 font-handwritten">
              💡 <strong>Tip:</strong> Click the download button on any avatar to save it to your device!
            </p>
          </div>
        </div>

        {/* Image Modal */}
        <ImageModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          src={modalContent.src}
          alt={modalContent.alt}
          caption={modalContent.caption}
        />
      </div>
    </Layout>
  );
}
