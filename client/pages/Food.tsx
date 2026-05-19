import Layout from "@/components/Layout";
import { Utensils, Heart, Star, MapPin } from "lucide-react";
import { PLACEHOLDER_IMAGE } from "@/lib/media";

export default function Food() {
  const favoriteFood = [
    {
      name: "Golgappa",
      image: PLACEHOLDER_IMAGE,
      description: "Isako golgappa bahut pasand hai especially Jamshedpur ka",
      note: "Jamshedpur ke golgappe, yeh hai humari asli pasand!",
      emoji: "🥟",
      color: "from-orange-400 to-yellow-400"
    },
    {
      name: "Pizza",
      image: PLACEHOLDER_IMAGE,
      description: "Pizza – extra cheese wala, movie night ka hero!",
      note: "Har weekend ka special treat",
      emoji: "🍕",
      color: "from-purple-400 to-pink-400"
    },
    {
      name: "Kofta Naan",
      image: PLACEHOLDER_IMAGE,
      description: "Kofta naan – yeh plate toh khali nahi hoti",
      note: "Sabse favorite curry aur naan combo!",
      emoji: "🍛",
      color: "from-red-400 to-orange-400"
    },
    {
      name: "Peri Peri Fries",
      image: PLACEHOLDER_IMAGE,
      description: "Peri-peri fries – McDonals wali sabse best!",
      note: "Movie night ke saath perfect snack",
      emoji: "🍟",
      color: "from-yellow-400 to-red-400"
    },
    {
      name: "Pav Bhaji",
      image: PLACEHOLDER_IMAGE,
      description: "Pav Bhaji – Mumbai style, kadak masala",
      note: "Jameshedpur ki shaan, ghar ki yaad dilata hai",
      emoji: "🍞",
      color: "from-green-400 to-yellow-400"
    }
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-script text-pink-600 mb-4">
            Luna Ka Birthday Feast
          </h1>
          <p className="text-xl text-gray-600 font-medium mb-2">
            "Birthday girl ke manpasand khane, jo celebration complete karte hain"
          </p>
          <p className="text-lg text-gray-500">
            "Har khana ek celebration, har bite birthday special"
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Birthday Food Special */}
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-3xl p-8 mb-12 border border-pink-200">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">🎂</div>
            <h2 className="text-3xl font-script text-pink-600 mb-3">
              Birthday Food Celebration
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              "Birthday par sabse favorite khana ready hai! Pizza se lekar golgappa tak, 
              sab kuch hai birthday girl ke liye special!"
            </p>
          </div>
          
          {/* Actual Food Images Preview */}
          <div className="flex justify-center gap-4 mb-6">
            <img 
              src={PLACEHOLDER_IMAGE} 
              alt="Birthday Pizza" 
              className="w-24 h-24 rounded-xl object-cover border-3 border-pink-300 shadow-lg"
            />
            <img 
              src={PLACEHOLDER_IMAGE} 
              alt="Birthday Golgappa" 
              className="w-24 h-24 rounded-xl object-cover border-3 border-purple-300 shadow-lg"
            />
          </div>
        </div>

        {/* Jamshedpur Special Section */}
        <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-3xl p-8 mb-12 border border-orange-200">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h2 className="text-3xl font-script text-orange-600 mb-3">
              Jamshedpur Ki Yaadein
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              "Jamshedpur se Mumbai tak, har jagah ka swaad yaad hai. 
              Lekin Jamshedpur ka khana? Woh toh dil me basa hai!"
            </p>
            <div className="mt-4">
              <img 
                src={PLACEHOLDER_IMAGE} 
                alt="Jamshedpur Golgappa" 
                className="w-32 h-32 rounded-full mx-auto border-4 border-orange-300 shadow-lg object-cover"
              />
              <p className="text-sm text-orange-600 mt-2 font-handwritten">
                "Yahi toh asli golgappa hai!"
              </p>
            </div>
          </div>
        </div>

        {/* Food Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {favoriteFood.map((food, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-romantic-pink/20 hover:scale-105 transition-transform duration-300"
            >
              {/* Food Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg";
                  }}
                />
                <div className={`absolute top-4 right-4 w-12 h-12 bg-gradient-to-br ${food.color} rounded-full flex items-center justify-center text-2xl`}>
                  {food.emoji}
                </div>
              </div>

              {/* Food Info */}
              <div className="p-6">
                <h3 className="text-2xl font-script text-pink-600 mb-3 flex items-center gap-2">
                  <Utensils className="w-5 h-5" />
                  {food.name}
                </h3>
                
                <div className="space-y-3">
                  <p className="text-gray-700 italic">
                    "{food.description}"
                  </p>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-600 bg-pink-50 p-3 rounded-xl">
                    <Heart className="w-4 h-4 text-pink-500" />
                    <span>{food.note}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Food Journey */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20 mb-8">
          <h3 className="text-3xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
            <Star className="w-8 h-8" />
            Birthday Food Ki Kahani
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-700 mb-3">Birthday Celebration Menu</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
                  <span className="text-gray-600">Birthday cake - obviously the star! 🎂</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                  <span className="text-gray-600">Jamshedpur golgappa - hometown favorite</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                  <span className="text-gray-600">Special pizza for birthday dinner</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-700 mb-3">Birthday Food Fun Facts</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Heart className="w-4 h-4 text-pink-500" />
                  <span className="text-gray-600">Pizza sirf birthday pe extra cheese</span>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="w-4 h-4 text-pink-500" />
                  <span className="text-gray-600">Golgappa count on birthday: Double!</span>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="w-4 h-4 text-pink-500" />
                  <span className="text-gray-600">Birthday girl gets first bite of everything</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Funny Food Moments */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
          <h3 className="text-2xl font-script text-pink-600 mb-6 text-center">
            Funny Food Moments 😄
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <img
                src={PLACEHOLDER_IMAGE}
                alt="Happy with fries"
                className="w-full h-48 rounded-2xl object-cover border-3 border-yellow-200 shadow-lg mb-4"
              />
              <h4 className="font-script text-yellow-600 text-lg">When She Says YES to Fries! 🍟</h4>
              <p className="text-gray-600 text-sm mt-2">"That happy face when fries are approved!"</p>
            </div>
            <div className="text-center">
              <img
                src={PLACEHOLDER_IMAGE}
                alt="Luna with fries"
                className="w-full h-48 rounded-2xl object-cover border-3 border-orange-200 shadow-lg mb-4"
              />
              <h4 className="font-script text-orange-600 text-lg">Fries Love! 🍟✨</h4>
              <p className="text-gray-600 text-sm mt-2">"Pure joy with every crispy bite!"</p>
            </div>
            <div className="text-center">
              <img
                src={PLACEHOLDER_IMAGE}
                alt="Saying no"
                className="w-full h-48 rounded-2xl object-cover border-3 border-red-200 shadow-lg mb-4"
              />
              <h4 className="font-script text-red-600 text-lg">When Food Gets Rejected 😅</h4>
              <p className="text-gray-600 text-sm mt-2">"That 'definitely not eating this' expression!"</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
