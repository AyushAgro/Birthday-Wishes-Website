import Layout from "@/components/Layout";
import { Heart, Sparkles, Star } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  emoji: string;
  description: string;
  comingSoon?: boolean;
}

export default function PlaceholderPage({ 
  title, 
  emoji, 
  description, 
  comingSoon = true 
}: PlaceholderPageProps) {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          {/* Header */}
          <div className="mb-12">
            <div className="text-8xl mb-6 animate-bounce">{emoji}</div>
            <h1 className="text-5xl md:text-6xl font-script text-pink-600 mb-4">
              {title}
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
          </div>

          {/* Main Content */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-romantic-pink/20">
            <div className="flex justify-center mb-6">
              <Sparkles className="w-12 h-12 text-pink-400 animate-spin" style={{ animationDuration: '3s' }} />
            </div>
            
            <h2 className="text-3xl font-script text-pink-600 mb-6">
              {comingSoon ? "Coming Soon!" : "Under Construction"}
            </h2>
            
            <p className="text-lg text-gray-700 leading-relaxed font-handwritten mb-8 max-w-2xl mx-auto">
              {description}
            </p>

            {comingSoon && (
              <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-6 border-2 border-pink-200">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Heart className="w-6 h-6 text-pink-500 fill-current animate-pulse" />
                  <span className="font-script text-pink-600 text-xl">
                    This magical section is being prepared with extra love!
                  </span>
                  <Heart className="w-6 h-6 text-pink-500 fill-current animate-pulse" />
                </div>
                <p className="text-gray-600 font-handwritten">
                  Keep exploring other parts of Luna's World while this section gets its finishing touches ✨
                </p>
              </div>
            )}

            {/* Decorative Elements */}
            <div className="flex justify-center space-x-4 mt-8">
              <Star className="w-6 h-6 text-pink-400 animate-pulse" />
              <Star className="w-6 h-6 text-purple-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
              <Star className="w-6 h-6 text-blue-400 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
