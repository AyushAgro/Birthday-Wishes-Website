import Layout from "@/components/Layout";
import { Activity, Heart, Star, Waves, ChefHat, MapPin, Bed } from "lucide-react";
import { PLACEHOLDER_IMAGE } from "@/lib/media";

export default function Hobbies() {
  const hobbies = [
    {
      name: "Swimming",
      icon: Waves,
      image: PLACEHOLDER_IMAGE,
      description: "Swimming – sabse badi water baby!",
      note: "Paani me jaate hi bilkul alag hi duniya",
      details: "Pool me hours bita sakti hai, natural swimmer!",
      color: "from-blue-400 to-cyan-400",
      bgColor: "bg-blue-50"
    },
    {
      name: "Sleeping",
      icon: Bed,
      image: PLACEHOLDER_IMAGE,
      description: "Kahin bhi, kabhi bhi so sakti hai",
      note: "Sleeping – duniya ki sabse comfortable activity",
      details: "Sabse khaas baat: Koi bhi jagah bina problem ke so sakti hai",
      color: "from-purple-400 to-pink-400",
      bgColor: "bg-purple-50"
    },
    {
      name: "Cooking",
      icon: ChefHat,
      image: PLACEHOLDER_IMAGE,
      description: "Jo bhi banana ho, ek baar bol do, bana degi!",
      note: "Cooking ki magic, jo har khana special bana deti hai",
      details: "Master chef in action - yeh talent toh kamaal ka hai!",
      color: "from-orange-400 to-red-400",
      bgColor: "bg-orange-50"
    },
    {
      name: "Travelling",
      icon: MapPin,
      image: PLACEHOLDER_IMAGE,
      description: "Safar ka shauq, adventure always ready",
      note: "Traveling – naye jagah, naye pal, naye sapne",
      color: "from-green-400 to-blue-400",
      bgColor: "bg-green-50"
    }
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-script text-pink-600 mb-4">
            Birthday Girl's Hobbies
          </h1>
          <p className="text-xl text-gray-600 font-medium mb-2">
            "Har hobby mein ek alag hi josh, har activity mein birthday celebration"
          </p>
          <p className="text-lg text-gray-500">
            "Dekho Luna ki amazing talents and hobbies"
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Special Intro with Real Photo */}
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-3xl p-8 mb-12 border border-pink-200">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <img 
              src={PLACEHOLDER_IMAGE} 
              alt="Beautiful Luna" 
              className="w-32 h-32 rounded-full object-cover border-4 border-pink-300 shadow-lg"
            />
            <div className="text-center md:text-left">
              <Activity className="w-12 h-12 text-pink-500 mx-auto md:mx-0 mb-4" />
              <h2 className="text-3xl font-script text-pink-600 mb-3">
                Multi-Talented Birthday Queen
              </h2>
              <p className="text-lg text-gray-700">
                "Swimming mein expert, cooking mein champion, sleeping mein world record holder! 
                Birthday girl ke paas har talent hai! 🌟"
              </p>
            </div>
          </div>
        </div>

        {/* Hobbies Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {hobbies.map((hobby, index) => {
            const IconComponent = hobby.icon;
            return (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-romantic-pink/20 hover:scale-105 transition-transform duration-300"
              >
                {/* Hobby Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={hobby.image}
                    alt={hobby.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg";
                    }}
                  />
                  <div className={`absolute top-4 right-4 w-16 h-16 bg-gradient-to-br ${hobby.color} rounded-full flex items-center justify-center`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <h3 className="text-2xl font-script text-white">{hobby.name}</h3>
                  </div>
                </div>

                {/* Hobby Info */}
                <div className="p-6">
                  <div className="space-y-4">
                    <p className="text-gray-700 text-lg italic">
                      "{hobby.description}"
                    </p>
                    
                    <div className={`p-4 ${hobby.bgColor} rounded-xl`}>
                      <div className="flex items-center gap-2 mb-2">
                        <Heart className="w-4 h-4 text-pink-500" />
                        <span className="font-medium text-gray-700">Birthday Special:</span>
                      </div>
                      <p className="text-gray-600">{hobby.note}</p>
                    </div>
                    
                    <div className="border-l-4 border-pink-300 pl-4">
                      <p className="text-gray-600 text-sm">{hobby.details}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* More Hobby Photos */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 mb-8 shadow-xl border border-romantic-pink/20">
          <h3 className="text-2xl font-script text-pink-600 mb-6 text-center">
            More Amazing Moments ✨
          </h3>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <img 
                src={PLACEHOLDER_IMAGE} 
                alt="More Swimming Fun" 
                className="w-full h-48 rounded-2xl object-cover border-3 border-blue-200 shadow-lg mb-3"
              />
              <h4 className="font-script text-blue-600">Swimming Champion! 🏊‍♀️</h4>
            </div>
            <div className="text-center">
              <img 
                src={PLACEHOLDER_IMAGE} 
                alt="Himachal Adventure" 
                className="w-full h-48 rounded-2xl object-cover border-3 border-green-200 shadow-lg mb-3"
              />
              <h4 className="font-script text-green-600">Himachal Adventures! 🏔️</h4>
            </div>
            <div className="text-center">
              <img 
                src={PLACEHOLDER_IMAGE} 
                alt="Special Moment" 
                className="w-full h-48 rounded-2xl object-cover border-3 border-purple-200 shadow-lg mb-3"
              />
              <h4 className="font-script text-purple-600">Special Moments! 💖</h4>
            </div>
          </div>
        </div>

        {/* Fun Facts Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
          <h3 className="text-3xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
            <Star className="w-8 h-8" />
            Birthday Girl Fun Facts
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-2xl">
              <Waves className="w-12 h-12 text-blue-500 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-700 mb-2">Water Baby</h4>
              <p className="text-sm text-gray-600">Pool me hours bita sakti hai</p>
            </div>
            
            <div className="text-center p-6 bg-purple-50 rounded-2xl">
              <Bed className="w-12 h-12 text-purple-500 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-700 mb-2">Sleep Expert</h4>
              <p className="text-sm text-gray-600">Anywhere, anytime champion</p>
            </div>
            
            <div className="text-center p-6 bg-orange-50 rounded-2xl">
              <ChefHat className="w-12 h-12 text-orange-500 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-700 mb-2">Master Chef</h4>
              <p className="text-sm text-gray-600">Koi bhi dish bana deti hai</p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-2xl">
              <MapPin className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-700 mb-2">Travel Lover</h4>
              <p className="text-sm text-gray-600">Adventure always ready</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
