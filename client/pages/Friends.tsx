import Layout from "@/components/Layout";
import ImageModal from "@/components/ImageModal";
import Slideshow from "@/components/Slideshow";
import { Users, Heart, Music, Video, Play, Star } from "lucide-react";
import { useState } from "react";
import { PLACEHOLDER_IMAGE } from "@/lib/media";

export default function Friends() {
  const [modalOpen, setModalOpen] = useState(false);
  const [slideshowOpen, setSlideshowOpen] = useState(false);
  const [modalContent, setModalContent] = useState<{
    src: string;
    alt: string;
    caption: string;
    isVideo?: boolean;
  }>({ src: "", alt: "", caption: "" });

  const openModal = (src: string, alt: string, caption: string, isVideo: boolean = false) => {
    setModalContent({ src, alt, caption, isVideo });
    setModalOpen(true);
  };

  const friendGroups = {
    riley_emma: [
      { src: PLACEHOLDER_IMAGE, alt: "Riley & Emma", caption: "Best friends forever! 👯‍♀️", objectPosition: 'object-center'},
      { src: PLACEHOLDER_IMAGE, alt: "Riley & Emma", caption: "Friendship goals! 💕", objectPosition: 'object-center'},
      { src: PLACEHOLDER_IMAGE, alt: "With Arijit Singh", caption: "Amazing concert experience! 🎵", objectPosition: 'object-center' },
    ],
    group_photos: [
      { src: PLACEHOLDER_IMAGE, alt: "Friend Squad", caption: "The whole Purva Bhojanalya together! 🎉", objectPosition: 'object-center' },
      { src: PLACEHOLDER_IMAGE, alt: "Epic Party Squad", caption: "Kartik, Riley, Rishi, Aniket & Luna - Party legends! 🎉🎊", objectPosition: 'object-center' },
      { src: PLACEHOLDER_IMAGE, alt: "Coldplay Concert", caption: "Concert memories with amazing friends! 🎤", objectPosition: 'object-center' },
      { src: PLACEHOLDER_IMAGE, alt: "Sister & Friend Time", caption: "Beautiful bonding moments! 👭", objectPosition: 'object-center' }
    ],
  };

  // Get all photos for slideshow (excluding videos)
  const getAllPhotos = () => {
    return [
      ...friendGroups.riley_emma,
      ...friendGroups.group_photos
    ];
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-script text-pink-600 mb-4">
            Friends & Squad
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 font-handwritten text-lg">
            Celebrating the beautiful friendships and bonds we share 👯‍♀️✨
          </p>
          <div className="mt-6">
            <button 
              onClick={() => setSlideshowOpen(true)}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-105 font-handwritten text-lg flex items-center gap-2 mx-auto"
            >
              <Play className="w-5 h-5" />
              Play Friends Slideshow
            </button>
          </div>
        </div>

        {/* Riley & Emma Section */}
        <div className="mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
            <h3 className="text-3xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
              <Heart className="w-8 h-8" />
              Riley & Emma
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {friendGroups.riley_emma.map((photo, index) => (
                <div 
                  key={index} 
                  className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-romantic-pink/20 hover:scale-105 transition-transform cursor-pointer group"
                  onClick={() => openModal(photo.src, photo.alt, photo.caption)}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={`w-full min-w-[300px] h-80 object-cover ${photo.objectPosition || 'object-center'}`}
                  />
                  <div className="p-4">
                    <p className="text-center text-gray-600 font-handwritten">{photo.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Group Photos Section */}
        <div className="mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
            <h3 className="text-3xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
              <Users className="w-8 h-8" />
              Squad Goals
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {friendGroups.group_photos.map((photo, index) => (
                <div 
                  key={index} 
                  className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-romantic-pink/20 hover:scale-105 transition-transform cursor-pointer"
                  onClick={() => openModal(photo.src, photo.alt, photo.caption)}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={`w-full min-w-[350px] h-96 object-cover ${photo.objectPosition || 'object-center'}`}
                  />
                  <div className="p-6">
                    <p className="text-center text-gray-600 font-handwritten text-lg">{photo.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Video Memories Section */}
        {/* <div className="mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
            <h3 className="text-3xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
              <Video className="w-8 h-8" />
              Video Memories
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {friendGroups.videos.map((video, index) => (
                <div
                  key={index}
                  className="text-center"
                >
                  <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 mb-4">
                    <VideoThumbnail
                      src={video.src}
                      alt={video.alt}
                      caption={video.caption}
                      onClick={() => openModal(video.src, video.alt, video.caption, true)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div> */}

        {/* Special Moments Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
          <h3 className="text-3xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
            <Star className="w-8 h-8" />
            Special Moments with Friends
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-pink-100 rounded-2xl p-6 mb-4">
                <div className="w-16 h-16 bg-pink-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Music className="w-8 h-8 text-pink-600" />
                </div>
                <h4 className="font-script text-pink-600 text-xl mb-2">Concert Adventures</h4>
                <p className="text-gray-600 font-handwritten">
                  Amazing experiences at concerts and music events with the best company! 🎵
                </p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-2xl p-6 mb-4">
                <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-script text-purple-600 text-xl mb-2">Friendship Goals</h4>
                <p className="text-gray-600 font-handwritten">
                  The kind of friendships that inspire everyone around them! 💕
                </p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-2xl p-6 mb-4">
                <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-script text-blue-600 text-xl mb-2">Squad Life</h4>
                <p className="text-gray-600 font-handwritten">
                  Creating memories together that will last a lifetime! 🌟
                </p>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-600 font-handwritten text-lg">
              "Friendship isn't about who you've known the longest... it's about who walked into your life, said 'I'm here for you,' and proved it." 💖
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
          isVideo={modalContent.isVideo}
        />

        {/* Slideshow */}
        <Slideshow
          photos={getAllPhotos()}
          isOpen={slideshowOpen}
          onClose={() => setSlideshowOpen(false)}
        />
      </div>
    </Layout>
  );
}
