import Layout from "@/components/Layout";
import ImageModal from "@/components/ImageModal";
import Slideshow from "@/components/Slideshow";
import { Camera, Heart, MapPin, Calendar, Play, Sparkles, Star, Users, Baby, Users2 } from "lucide-react";
import { useState } from "react";
import { PLACEHOLDER_IMAGE, PLACEHOLDER_VIDEO } from "@/lib/media";

export default function Memories() {
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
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

  const photoGalleries = {
    celebrations: [
      { src: PLACEHOLDER_IMAGE, alt: "Birthday Celebration 2024", caption: "Best birthday ever! 🎂" , objectPosition: 'object-center'},
      { src: PLACEHOLDER_IMAGE, alt: "Birthday Celebration 2024", caption: "So much joy in one photo ✨", objectPosition: 'object-center' },
      { src: PLACEHOLDER_IMAGE, alt: "Birthday Celebration 2024", caption: "Happiness overload! 💖", objectPosition: 'object-center' },
      { src: PLACEHOLDER_IMAGE, alt: "Job Offer Celebration", caption: "Celebrating your success! 🎉", objectPosition: 'object-center' },
      { src: PLACEHOLDER_IMAGE, alt: "Childhood Birthday", caption: "Sweet childhood birthday memories! 🎈", objectPosition: 'object-top' }
    ],
    childhood: [
      { src: PLACEHOLDER_IMAGE, alt: "Childhood Memory 1", caption: "Adorable little one! 👶", objectPosition: 'object-top' },
      { src: PLACEHOLDER_IMAGE, alt: "Childhood Memory 2", caption: "Such a cute baby! 💕", objectPosition: 'object-top' },
      { src: PLACEHOLDER_IMAGE, alt: "Childhood Memory 3", caption: "Growing up beautifully! ✨", objectPosition: 'object-top' },
      { src: PLACEHOLDER_IMAGE, alt: "Childhood Memory 4", caption: "Precious childhood moments! 🌟", objectPosition: 'object-top' },
      { src: PLACEHOLDER_IMAGE, alt: "Childhood Memory 6", caption: "Sweet baby memories! 👼", objectPosition: 'object-top' },
      { src: PLACEHOLDER_IMAGE, alt: "Childhood Birthday", caption: "Birthday joy from way back! 🎂", objectPosition: 'object-top' }
    ],
    family: [
      { src: PLACEHOLDER_IMAGE, alt: "Family Portrait 1", caption: "Beautiful family moments! 👨‍👩‍👧‍👦" },
      { src: PLACEHOLDER_IMAGE, alt: "Family Portrait 2", caption: "Family love and togetherness! 💖" },
      { src: PLACEHOLDER_IMAGE, alt: "Family Portrait 3", caption: "Precious family memories! 👪" },
      { src: PLACEHOLDER_IMAGE, alt: "Family Portrait 4", caption: "Family bonding time! 🤗" },
      { src: PLACEHOLDER_IMAGE, alt: "Family Portrait 5", caption: "Happy family vibes! 😊" }
    ],
    solo: [
      { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna", caption: "Gorgeous as always 🌟" },
      { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna", caption: "Natural beauty ✨" },
      { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna", caption: "That winning smile 😊" },
      { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna", caption: "Picture perfect 📸" },
      { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna", caption: "Stunning solo shot! 💫" },
      { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna", caption: "Absolutely radiant! 🌟" },
      { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna", caption: "Pure elegance and grace 💖" },
      { src: PLACEHOLDER_IMAGE, alt: "Beautiful Emma", caption: "Looking amazing! ✨" },
      { src: PLACEHOLDER_IMAGE, alt: "Beautiful Emma", caption: "Such elegance 💖" },
            { src: PLACEHOLDER_IMAGE, alt: "Special moment", caption: "A precious moment 💝" }

    ],
    friends: [
      { src: PLACEHOLDER_IMAGE, alt: "Riley & Emma", caption: "Best friends forever! 👯‍♀️" },
      { src: PLACEHOLDER_IMAGE, alt: "Riley & Emma", caption: "Friendship goals! 💕" },
      { src: PLACEHOLDER_IMAGE, alt: "With Arijit Singh", caption: "Amazing Arjit Singh concert experience! ��" },
      { src: PLACEHOLDER_IMAGE, alt: "Friend Squad", caption: "The whole Purva Bhojanalya together! 🎉" },
      { src: PLACEHOLDER_IMAGE, alt: "Coldplay Concert", caption: "Coldplay concert vibes! 🎤" },
      { src: PLACEHOLDER_IMAGE, alt: "Epic Party Squad", caption: "Kartik, Riley, Rishi, Aniket & Luna - Party legends! 🎉🎊" },

    ],
    adventures: [
      { src: PLACEHOLDER_IMAGE, alt: "Travel Adventures", caption: "Squad goals! 🚗" },
      { src: PLACEHOLDER_IMAGE, alt: "Himachal Trip", caption: "Mountain adventures! 🏔️" },
      { src: PLACEHOLDER_IMAGE, alt: "Himachal Adventures", caption: "Beautiful moments in the mountains! 🏔️✨" },
      { src: PLACEHOLDER_IMAGE, alt: "Paragliding Adventure", caption: "Flying high and living the adventure! 🪂🌈" },
      { src: PLACEHOLDER_IMAGE, alt: "Sister Time", caption: "Special moments with didi! 👭" }
    ],

    food: [
      { src: PLACEHOLDER_IMAGE, alt: "Holi Celebration", caption: "Colorful celebrations! 🎨" },
      { src: PLACEHOLDER_IMAGE, alt: "Playing Holi", caption: "Holi fun and colors! 🌈" },
      { src: PLACEHOLDER_IMAGE, alt: "Pizza Time", caption: "Pizza happiness! 🍕" },
      { src: PLACEHOLDER_IMAGE, alt: "Cooking time", caption: "Chef Luna in action! 👩‍🍳" }
    ],

  };

  // Get all photos for slideshow
  const getAllPhotos = () => {
    return Object.values(photoGalleries).flat();
  };

  const albums = [
    {
      id: "celebrations",
      title: "Birthday & Celebrations",
      icon: Calendar,
      color: "from-pink-200 to-rose-200",
      emoji: "🎉",
      count: photoGalleries.celebrations.length
    },
    {
      id: "childhood",
      title: "Childhood Memories",
      icon: Baby,
      color: "from-yellow-200 to-orange-200",
      emoji: "👶",
      count: photoGalleries.childhood.length
    },
    {
      id: "family",
      title: "Family Love",
      icon: Users2,
      color: "from-green-200 to-emerald-200",
      emoji: "👪",
      count: photoGalleries.family.length
    },
    {
      id: "solo",
      title: "Beautiful Solo Shots",
      icon: Star,
      color: "from-purple-200 to-violet-200",
      emoji: "✨",
      count: photoGalleries.solo.length
    },
    {
      id: "friends",
      title: "Friends & Squad",
      icon: Users,
      color: "from-rose-200 to-pink-200",
      emoji: "👯‍♀️",
      count: photoGalleries.friends.length
    },
    {
      id: "adventures",
      title: "Travel & Adventures",
      icon: MapPin,
      color: "from-blue-200 to-cyan-200",
      emoji: "🗺️",
      count: photoGalleries.adventures.length
    },
    {
      id: "food",
      title: "Food & Fun Moments",
      icon: Camera,
      color: "from-emerald-200 to-green-200",
      emoji: "🍽️",
      count: photoGalleries.food.length
    },
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-script text-pink-600 mb-4">
            Our Beautiful Memories
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 font-handwritten text-lg">
            Every picture tells our story 📷✨ (Click any image to view full size!)
          </p>
          <div className="mt-6">
            <button
              onClick={() => setSlideshowOpen(true)}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-105 font-handwritten text-lg flex items-center gap-2 mx-auto"
            >
              <Play className="w-5 h-5" />
              Play All Memories Slideshow
            </button>
          </div>
        </div>

        {!selectedAlbum ? (
          <>
            {/* Album Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {albums.map((album) => (
                <div
                  key={album.id}
                  onClick={() => setSelectedAlbum(album.id)}
                  className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
                >
                  <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20 hover:shadow-2xl">
                    <div className="text-center">
                      <div className={`w-24 h-24 bg-gradient-to-br ${album.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300`}>
                        <span className="text-4xl">{album.emoji}</span>
                      </div>
                      <h3 className="text-2xl font-script text-pink-600 mb-2">
                        {album.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {album.count} precious memories
                      </p>
                      <div className="flex justify-center space-x-2">
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-12 h-12 bg-gradient-to-br ${album.color} rounded-lg flex items-center justify-center`}
                          >
                            <Camera className="w-6 h-6 text-gray-600" />
                          </div>
                        ))}
                      </div>
                      <button className="mt-4 px-6 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors">
                        View Album
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Featured Memory */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20 mb-8">
              <h3 className="text-2xl font-script text-pink-600 mb-6 text-center">
                Featured Memory ✨
              </h3>
              <div className="flex flex-col lg:flex-row gap-8 items-center">
                <div className="lg:w-1/2">
                  <img
                    src={PLACEHOLDER_IMAGE}
                    alt="Featured Memory"
                    className="w-full min-w-[350px] h-100 object-cover rounded-2xl border-3 border-pink-200 shadow-lg cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => openModal(PLACEHOLDER_IMAGE, "Featured Birthday Memory", "This photo captures pure joy and happiness! Every celebration with you is special, but this birthday was absolutely magical. 🎂✨")}
                  />
                </div>
                <div className="lg:w-1/2">
                  <div className="bg-pink-50 rounded-2xl p-6 border-2 border-pink-200">
                    <h4 className="font-script text-pink-600 text-xl mb-3">
                      "The best birthday celebration! 🎂"
                    </h4>
                    <p className="text-gray-700 leading-relaxed font-handwritten">
                      This photo captures pure joy and happiness! Every celebration
                      with you is special, but this birthday was absolutely magical.
                      Your smile lights up the entire room, and moments like these
                      remind me how blessed I am to be part of your journey. 💖✨
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>A beautiful celebration</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Video section — add .mp4 files to public/ and wire paths here */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
              <h3 className="text-2xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
                <Play className="w-6 h-6" />
                Special Video Featuring Luna
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { title: "Comedy Gold", caption: "Luna's wild getaway – the chase of the century! 🚓😂" },
                  { title: "Friend Squad", caption: "Riley & Emma bringing pure chaos and joy! 🤪💞" },
                  { title: "Family Time", caption: "Chilling with the fam – laughter, love, and everything nice! 👨‍👩‍👧‍👦❤️" },
                  { title: "LOL Factory", caption: "Too funny to miss! This one gets us every time 😂🔥" },
                  { title: "Luna x Coldplay", caption: "Luna living their best life at the Coldplay concert 🎤🌈 Pure joy!" },
                ].map((item) => (
                  <div key={item.title} className="text-center">
                    <div
                      className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-4 mb-4 cursor-pointer group relative overflow-hidden"
                      onClick={() => openModal(PLACEHOLDER_VIDEO, item.title, item.caption, true)}
                    >
                      <video
                        src={PLACEHOLDER_VIDEO}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full min-w-[300px] h-48 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105 pointer-events-none"
                      />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <Play className="w-12 h-12 text-white drop-shadow-lg opacity-80" />
                      </div>
                      <p className="text-sm text-gray-600 font-handwritten mt-3">{item.caption}</p>
                    </div>
                    <h4 className="font-script text-purple-600">{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Photo Gallery View */
          <div>
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() => setSelectedAlbum(null)}
                className="px-6 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors"
              >
                ← Back to Albums
              </button>
              <h2 className="text-3xl font-script text-pink-600">
                {albums.find(a => a.id === selectedAlbum)?.title}
              </h2>
              <button
                onClick={() => setSlideshowOpen(true)}
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full hover:from-pink-600 hover:to-purple-600 transition-all flex items-center gap-2"
              >
                <Play className="w-4 h-4" />
                Slideshow
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {photoGalleries[selectedAlbum as keyof typeof photoGalleries]?.map((photo, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-romantic-pink/20 hover:scale-105 transition-transform cursor-pointer"
                  onClick={() => openModal(photo.src, photo.alt, photo.caption)}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={`w-full min-w-[300px] h-80 object-cover ${photo?.objectPosition || 'object-center'}`}
                  />
                  <div className="p-4">
                    <p className="text-center text-gray-600 font-handwritten">{photo.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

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
