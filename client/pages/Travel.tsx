import Layout from "@/components/Layout";
import { MapPin, Calendar, Heart, Camera, Plane, Mountain, Waves, Music } from "lucide-react";
import { PLACEHOLDER_IMAGE } from "@/lib/media";

export default function Travel() {
  const travelMemories = [
    {
      destination: "Mumbai",
      date: "December 2023",
      title: "Pehli Romantic Gateway",
      description: "Pehli romantic gateway Mumbai – December 2023, hum dono ka special time",
      note: "Mumbai ki shaan, aur humari pehli yaad",
      image: PLACEHOLDER_IMAGE,
      icon: Heart,
      color: "from-red-400 to-pink-400"
    },
    {
      destination: "Goa",
      date: "May 2024", 
      title: "Pehla Vacation Sath Me",
      description: "Pehla vacation sath me, Goa – May 2024, bht maza aya!",
      note: "Beach, sun, aur humare hasne ki awazein",
      image: PLACEHOLDER_IMAGE,
      icon: Waves,
      color: "from-blue-400 to-cyan-400"
    },
    {
      destination: "Himachal",
      date: "December 2024",
      title: "Alex Ka Birthday Trip",
      description: "December 2024, Alex ka birthday Himachal ki thando me",
      note: "Pahado me birthday, aur pyaar ki garmahat",
      image: PLACEHOLDER_IMAGE, 
      icon: Mountain,
      color: "from-green-400 to-blue-400"
    },
    {
      destination: "Ahmedabad",
      date: "January 2025",
      title: "Coldplay Concert",
      description: "Coldplay ka concert, Ahmedabad – Jan 2025, unforgettable!",
      note: "Music, lights, aur hum dono ka magic",
      image: PLACEHOLDER_IMAGE,
      icon: Music,
      color: "from-purple-400 to-pink-400"
    },
    {
      destination: "Goa Again",
      date: "May 2025",
      title: "Doosra Goa Adventure",
      description: "Doosra Goa trip, aur bhi yaadein, May 2025",
      note: "Same place, new memories, more love",
      image: PLACEHOLDER_IMAGE,
      icon: Waves,
      color: "from-orange-400 to-yellow-400"
    }
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-script text-pink-600 mb-4">
            Humara Safar
          </h1>
          <p className="text-xl text-gray-600 font-medium mb-2">
            "Safar jahan sath ho, wahan har manzil khaas hoti hai"
          </p>
          <p className="text-lg text-gray-500">
            "Mumbai se Goa, Himachal tak: Har travel humare pyaar ki kahani"
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Pune Base */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl p-8 mb-12 border border-purple-200">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-purple-500 mx-auto mb-4" />
            <h2 className="text-3xl font-script text-purple-600 mb-3">
              Pune - Humara Ghar
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              "Pune me 2 saal se sath hai, yahi humari kahani shuru hui. 
              Yahan se har safar start hota hai, aur yahan vapas aa kar complete hota hai."
            </p>
          </div>
        </div>

        {/* Travel Timeline */}
        <div className="space-y-8 mb-12">
          {travelMemories.map((trip, index) => {
            const IconComponent = trip.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div
                key={index}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
              >
                {/* Image Section */}
                <div className="lg:w-1/2">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                    <img
                      src={trip.image}
                      alt={trip.destination}
                      className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className={`absolute top-4 left-4 w-16 h-16 bg-gradient-to-br ${trip.color} rounded-full flex items-center justify-center`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-2xl font-script">{trip.destination}</h3>
                      <p className="text-sm opacity-90">{trip.date}</p>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="lg:w-1/2">
                  <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-6 h-6 text-pink-500" />
                      <span className="text-gray-600 font-medium">{trip.date}</span>
                    </div>
                    
                    <h3 className="text-3xl font-script text-pink-600 mb-4">
                      {trip.title}
                    </h3>
                    
                    <p className="text-gray-700 text-lg italic mb-4">
                      "{trip.description}"
                    </p>
                    
                    <div className="bg-pink-50 p-4 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Heart className="w-4 h-4 text-pink-500" />
                        <span className="font-medium text-gray-700">Memory:</span>
                      </div>
                      <p className="text-gray-600">{trip.note}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Photo Upload Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20 mb-8">
          <h3 className="text-3xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
            <Camera className="w-8 h-8" />
            Photo Gallery
          </h3>
          
          <div className="text-center py-12 border-2 border-dashed border-pink-300 rounded-2xl bg-pink-50">
            <Camera className="w-16 h-16 text-pink-400 mx-auto mb-4" />
            <h4 className="text-xl font-medium text-gray-700 mb-2">Travel Photos Coming Soon!</h4>
            <p className="text-gray-600 mb-4">
              "Yahan add karenge humari saari travel ki photos"
            </p>
            <p className="text-sm text-pink-600">
              Real photos will be uploaded here with all our beautiful memories! 📸
            </p>
          </div>
        </div>

        {/* Travel Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-blue-50 rounded-2xl">
            <Plane className="w-12 h-12 text-blue-500 mx-auto mb-3" />
            <h4 className="text-2xl font-bold text-gray-700">5</h4>
            <p className="text-sm text-gray-600">Total Trips</p>
          </div>
          
          <div className="text-center p-6 bg-green-50 rounded-2xl">
            <MapPin className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <h4 className="text-2xl font-bold text-gray-700">4</h4>
            <p className="text-sm text-gray-600">Cities Visited</p>
          </div>
          
          <div className="text-center p-6 bg-purple-50 rounded-2xl">
            <Heart className="w-12 h-12 text-purple-500 mx-auto mb-3" />
            <h4 className="text-2xl font-bold text-gray-700">∞</h4>
            <p className="text-sm text-gray-600">Memories Made</p>
          </div>
          
          <div className="text-center p-6 bg-pink-50 rounded-2xl">
            <Camera className="w-12 h-12 text-pink-500 mx-auto mb-3" />
            <h4 className="text-2xl font-bold text-gray-700">1000+</h4>
            <p className="text-sm text-gray-600">Photos Clicked</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
