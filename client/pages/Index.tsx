import Layout from "@/components/Layout";
import AnimatedAvatarCarousel from "@/components/AnimatedAvatarCarousel";
import { Link } from "react-router-dom";
import { Heart, Star, Sparkles, Gift, Calendar, Utensils, Activity, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

export default function Index() {
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; delay: number; duration: number; left: number }>>([]);

  useEffect(() => {
    // Create floating hearts animation
    const hearts = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 2,
      left: Math.random() * 100
    }));
    setFloatingHearts(hearts);
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {floatingHearts.map((heart) => (
            <div
              key={heart.id}
              className="absolute animate-bounce opacity-30"
              style={{
                left: `${heart.left}%`,
                top: '100%',
                animationDelay: `${heart.delay}s`,
                animationDuration: `${heart.duration}s`,
                animationIterationCount: 'infinite',
                animationDirection: 'alternate',
                transform: 'translateY(-100vh)'
              }}
            >
              <Heart className="w-6 h-6 text-pink-400 fill-current" />
            </div>
          ))}
        </div>

        <div className="text-center z-10 px-4">
          {/* Main Welcome */}
          <div className="mb-8 mt-10">
            {/* Animated Avatar Carousel */}
            <div className="mb-8">
              <AnimatedAvatarCarousel className="animate-bounce" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-script text-pink-600 mb-2">
              Happy Birthday
            </h1>
            <h2 className="text-5xl md:text-7xl font-script text-purple-600 mb-4">
              Beautiful Luna!
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 font-medium mb-6">
              "Your special celebration website with love from Alex 🎉"
            </p>
            <div className="flex justify-center items-center space-x-4 mb-6">
              <Sparkles className="w-8 h-8 text-pink-400 animate-spin" style={{ animationDuration: '3s' }} />
              <div className="w-32 h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 rounded-full"></div>
              <Sparkles className="w-8 h-8 text-purple-400 animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
            </div>
          </div>

          {/* Birthday Hero Message */}
          <div className="mb-8 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
              <div className="text-center mb-6">
                <h3 className="text-3xl font-script text-pink-600 mb-4 flex items-center justify-center gap-2">
                  <Heart className="w-8 h-8 fill-current animate-pulse" />
                  Birthday Wishes from Your Alex!
                  <Heart className="w-8 h-8 fill-current animate-pulse" />
                </h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed font-handwritten mb-4">
                "Today is all about celebrating YOU, my beautiful Luna! This website is filled with
                all our precious memories, your favorite things, and endless love. Let's make this
                birthday the most magical one yet! 🎈✨"
              </p>
              <p className="text-base text-gray-600 italic">
                "Happy Birthday to the most amazing person in my world! May this year bring you
                all the joy, laughter, and dreams come true 💖🎂"
              </p>
            </div>
          </div>

          {/* Quick Navigation Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
            <Link
              to="/about"
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-romantic-pink/20 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
                  <Star className="w-8 h-8 text-pink-600" />
                </div>
                <h4 className="font-script text-pink-600 text-xl mb-2">About Birthday Girl</h4>
                <p className="text-sm text-gray-600">"Meet our amazing Luna!"</p>
              </div>
            </Link>

            <Link
              to="/food"
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-romantic-orange/20 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
                  <Utensils className="w-8 h-8 text-orange-600" />
                </div>
                <h4 className="font-script text-orange-600 text-xl mb-2">Birthday Treats</h4>
                <p className="text-sm text-gray-600">"From golgappa to pizza!"</p>
              </div>
            </Link>

            <Link
              to="/hobbies"
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-romantic-blue/20 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
                  <Activity className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-script text-blue-600 text-xl mb-2">Fun Activities</h4>
                <p className="text-sm text-gray-600">"Swimming, cooking & more!"</p>
              </div>
            </Link>

            {/* <Link
              to="/travel"
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-romantic-green/20 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-green-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
                  <MapPin className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-script text-green-600 text-xl mb-2">Travel Adventures</h4>
                <p className="text-sm text-gray-600">"From Himachal to everywhere!"</p>
              </div>
            </Link> */}
          </div>

          {/* Second Row Navigation */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Link
              to="/birthday"
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-romantic-sky/20 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-sky-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
                  <Gift className="w-8 h-8 text-sky-600" />
                </div>
                <h4 className="font-script text-sky-600 text-xl mb-2">Birthday Central</h4>
                <p className="text-sm text-gray-600">"All celebration plans!"</p>
              </div>
            </Link>

            <Link
              to="/memories"
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-romantic-mint/20 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
                  <Calendar className="w-8 h-8 text-emerald-600" />
                </div>
                <h4 className="font-script text-emerald-600 text-xl mb-2">Photo Memories</h4>
                <p className="text-sm text-gray-600">"Every moment captured!"</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Special Birthday Message Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
          <div className="text-center">
            <h3 className="text-3xl font-script text-pink-600 mb-6 flex items-center justify-center gap-2">
              <Heart className="w-6 h-6 fill-current" />
              Today's Special Birthday Message
              <Heart className="w-6 h-6 fill-current" />
            </h3>
            <div className="bg-white/70 rounded-2xl p-6 border-2 border-pink-200">
              <p className="text-xl text-gray-700 leading-relaxed font-handwritten mb-4">
                "On this beautiful day, I celebrate not just your birthday, but the incredible
                person you are. Your smile lights up my world, your laughter is my favorite song,
                and your love makes every day feel like magic. Here's to another year of adventures,
                dreams coming true, and countless beautiful moments together!"
              </p>
              <p className="text-lg text-gray-600 italic">
                "Happy Birthday, my dearest Luna! You deserve all the happiness, love, and cake
                in the world. May this year be filled with beautiful surprises and endless joy! 🌟💖✨🎂"
              </p>
              <div className="mt-4 text-right">
                <span className="text-pink-600 font-script text-lg">- With all my love, Your Alex 💕</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
