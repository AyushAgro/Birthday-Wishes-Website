import Layout from "@/components/Layout";
import MovieReelSlider from "@/components/MovieReelSlider";
import { Calendar, Heart, Star, Cake, Sparkles, MapPin, Film, Utensils, Activity } from "lucide-react";
import ZoomPortal from './ZoomPortal';
import { PLACEHOLDER_IMAGE } from "@/lib/media";

export default function About() {
  // Organize images by categories based on their names
  const reelImages = [
    // Cute Luna images
    { src: PLACEHOLDER_IMAGE, alt: "Cute Luna" },
    { src: PLACEHOLDER_IMAGE, alt: "Cute Luna" },
    { src: PLACEHOLDER_IMAGE, alt: "Cute Luna" },
    { src: PLACEHOLDER_IMAGE, alt: "Cute Luna with Mehandi" },
    { src: PLACEHOLDER_IMAGE, alt: "Cute Luna" },
    { src: PLACEHOLDER_IMAGE, alt: "Cute Luna" },
    
    // Existing beautiful shots
    { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna" },
    { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna" },
    { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna" },
    { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna" },
    { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna" },
    { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna" },
    { src: PLACEHOLDER_IMAGE, alt: "Beautiful Luna" },
    
    // Emma solo shots
    { src: PLACEHOLDER_IMAGE, alt: "Beautiful Emma" },
    { src: PLACEHOLDER_IMAGE, alt: "Beautiful Emma" },
    
    // Special moments
    { src: PLACEHOLDER_IMAGE, alt: "Luna eating Maggi" },
    { src: PLACEHOLDER_IMAGE, alt: "Luna Diwali celebration" },
    { src: PLACEHOLDER_IMAGE, alt: "Graduation moment" },
    { src: PLACEHOLDER_IMAGE, alt: "Graduation celebration" },
    
    // Family moments (selection)
    { src: PLACEHOLDER_IMAGE, alt: "Family moment" },
    { src: PLACEHOLDER_IMAGE, alt: "Family photo" },
    { src: PLACEHOLDER_IMAGE, alt: "Family time" },
    
    // Riley and friends
    { src: PLACEHOLDER_IMAGE, alt: "Emma & Riley" },
    { src: PLACEHOLDER_IMAGE, alt: "Emma, Riley & Didi" }
  ];

  return (
    <Layout>
      <div className="max-w-[80%] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-script text-pink-600 mb-4">
            About Our Birthday Girl
          </h1>
          <p className="text-lg text-gray-600 font-medium">
            "Meet Luna, 24 saal ki absolutely amazing birthday girl"
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>

        {/* Main Info Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 mb-8 shadow-xl border border-romantic-pink/20">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Avatar with Alex Avatar */}
            <div className="w-40 h-40 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center overflow-hidden border-4 border-pink-300 shadow-lg">
              <img 
                src={PLACEHOLDER_IMAGE} 
                alt="Alex Avatar representing Luna"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-script text-pink-600 mb-4">
                Emma Clarke
              </h2>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <Cake className="w-5 h-5 text-pink-500" />
                  <span>24 years old 🎂</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <MapPin className="w-5 h-5 text-pink-500" />
                  <span>From New York (USA)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Movie Reel Photo Gallery */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 mb-8 shadow-xl border border-romantic-pink/20">
          <h3 className="text-2xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
            <Film className="w-6 h-6" />
            Beautiful Memories Movie Reel ✨
          </h3>
          
          <MovieReelSlider 
            images={reelImages}
            speed={2}
            className="mb-4"
          />
          
          <p className="text-center text-gray-600 font-handwritten mb-2">
            "Every frame shows why she's the most amazing birthday girl! 🎬💖"
          </p>
          <div className="text-center">
            <p className="text-sm text-pink-500 font-handwritten animate-pulse">
              🎞️ Watch the magical movie reel scroll continuously! Hover to pause! 🎞️
            </p>
          </div>
        </div>

        {/* Favorite Food & Activities */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-romantic-pink/20">
            <h3 className="text-2xl font-script text-pink-600 mb-4 flex items-center gap-2">
              <Utensils className="w-6 h-6" />
              Birthday Food Favorites
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img src={PLACEHOLDER_IMAGE} alt="Golgappa" className="w-8 h-8 rounded-full object-cover" />
                <span>Golgappa - "Jamshedpur ka special favorite! 🥟"</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-xs">🍛</div>
                <span>Kofta Naan - "Yeh plate kabhi khali nahi hoti"</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-400 rounded-full flex items-center justify-center text-xs">🍟</div>
                <span>Peri Peri Fries (McDonald's) - "Movie night essential"</span>
              </div>
              <div className="flex items-center gap-3">
                <img src={PLACEHOLDER_IMAGE} alt="Pizza" className="w-8 h-8 rounded-full object-cover" />
                <span>Pizza - "Birthday celebration must-have! 🍕"</span>
              </div>
              <div className="flex items-center gap-3">
                <img src={PLACEHOLDER_IMAGE} alt="Maggi" className="w-8 h-8 rounded-full object-cover" />
                <span>Maggi - "Quick comfort food favorite! 🍜"</span>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-romantic-pink/20">
            <h3 className="text-2xl font-script text-pink-600 mb-4 flex items-center gap-2">
              <Activity className="w-6 h-6" />
              Birthday Girl's Talents
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img src={PLACEHOLDER_IMAGE} alt="Swimming" className="w-8 h-8 rounded-full object-cover" />
                <span>Swimming - "Sabse badi water baby! 🏊‍♀️"</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-400 rounded-full flex items-center justify-center text-xs">😴</div>
                <span>Sleeping - "Kahin bhi, kabhi bhi so sakti hai"</span>
              </div>
              <div className="flex items-center gap-3">
                <img src={PLACEHOLDER_IMAGE} alt="Cooking" className="w-8 h-8 rounded-full object-cover" />
                <span>Cooking - "Master chef in action! 👩‍🍳"</span>
              </div>
              <div className="flex items-center gap-3">
                <img src={PLACEHOLDER_IMAGE} alt="Travel" className="w-8 h-8 rounded-full object-cover" />
                <span>Travelling - "Adventure buddy for life! ✈️"</span>
              </div>
              <div className="flex items-center gap-3">
                <img src={PLACEHOLDER_IMAGE} alt="Studies" className="w-8 h-8 rounded-full object-cover" />
                <span>Academic Excellence - "Graduated with pride! 🎓"</span>
              </div>
            </div>
          </div>
        </div>

        {/* Special Qualities */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 mb-8 shadow-xl border border-romantic-pink/20">
          <h3 className="text-2xl font-script text-pink-600 mb-4 flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            Birthday Girl's Super Powers
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-pink-50 rounded-xl">
              <Star className="w-8 h-8 text-pink-500 mx-auto mb-2" />
              <p className="font-medium text-gray-700">Can sleep anywhere</p>
              <p className="text-sm text-gray-500">"Ultimate superpower! 😴"</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <Utensils className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <p className="font-medium text-gray-700">Can cook anything</p>
              <p className="text-sm text-gray-500">"Master chef magic! 👩‍🍳"</p>
            </div>
            <div className="text-center p-4 bg-pink-50 rounded-xl">
              <Heart className="w-8 h-8 text-pink-500 mx-auto mb-2" />
              <p className="font-medium text-gray-700">Can make Alex smile</p>
              <p className="text-sm text-gray-500">"Most special talent! 💖"</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
