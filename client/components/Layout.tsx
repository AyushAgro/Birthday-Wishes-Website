import { Link, useLocation } from "react-router-dom";
import { Heart, Star, Sparkles, Music, Gift, Users, Play } from "lucide-react";
import { ReactNode, useState } from "react";
import { getBirthdayState, clearBirthdayAnimationFlag } from "@/lib/birthday-utils";
import { BIRTHDAY_GUARD_ENABLED } from "@/lib/config";
import BirthdayReveal from "./BirthdayReveal";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const birthdayState = getBirthdayState();
  const [showReplayAnimation, setShowReplayAnimation] = useState(false);

  const handleReplayAnimation = () => {
    setShowReplayAnimation(true);
  };

  const handleAnimationComplete = () => {
    setShowReplayAnimation(false);
  };

  const navigation = [
    { name: "Home", href: "/", icon: Heart },
    { name: "Birthday", href: "/birthday", icon: Gift },
    { name: "Memories", href: "/memories", icon: Music },
    { name: "About", href: "/about", icon: Star },

    { name: "Friends", href: "/friends", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-romantic-pink via-romantic-cream to-romantic-lilac">
      {/* Floating Hearts Animation */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            <Heart className="w-4 h-4 text-pink-400 fill-current" />
          </div>
        ))}
      </div>

      {/* Navigation - Hidden before birthday (only when guard is enabled) */}
      {(!BIRTHDAY_GUARD_ENABLED || !birthdayState.isBeforeBirthday) && (
        <nav className="relative z-10 bg-white/80 backdrop-blur-sm border-b border-romantic-pink/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              {/* Logo */}
              <Link
                to="/"
                className="flex items-center space-x-2 text-2xl font-script font-bold text-pink-600 hover:text-pink-700 transition-colors"
              >
                <div className="relative">
                  <Sparkles className="w-8 h-8 text-pink-400 animate-spin" style={{ animationDuration: "3s" }} />
                </div>
                <span>Luna's World</span>
              </Link>

              {/* Navigation Links */}
              <div className="hidden md:flex space-x-8 items-center">
                {navigation.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-full transition-all hover:scale-105 ${
                        isActive
                          ? "bg-pink-200 text-pink-700 shadow-lg"
                          : "text-gray-600 hover:text-pink-600 hover:bg-pink-50"
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  );
                })}

                {/* Replay Animation Button - shown after birthday */}
                {!BIRTHDAY_GUARD_ENABLED || birthdayState.isAfterBirthday ? (
                  <button
                    onClick={handleReplayAnimation}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg"
                    title="Replay Birthday Animation"
                  >
                    <Play className="w-4 h-4" />
                    <span className="font-medium text-sm">🎉 Replay</span>
                  </button>
                ) : null}
              </div>

              {/* Mobile Menu */}
            <div className="md:hidden">
              <div className="flex space-x-4 items-center">
                {navigation.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`p-2 rounded-full transition-all ${
                        isActive
                          ? "bg-pink-200 text-pink-700"
                          : "text-gray-600 hover:text-pink-600 hover:bg-pink-50"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </Link>
                  );
                })}

                {/* Mobile Replay Button */}
                {!BIRTHDAY_GUARD_ENABLED || birthdayState.isAfterBirthday ? (
                  <button
                    onClick={handleReplayAnimation}
                    className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full transition-all transform hover:scale-105 shadow-lg"
                    title="Replay Birthday Animation"
                  >
                    <Play className="w-5 h-5" />
                  </button>
                ) : null}
              </div>
            </div>
            </div>
          </div>
        </nav>
      )}

      {/* Special birthday countdown header - shown only before birthday (when guard is enabled) */}
      {BIRTHDAY_GUARD_ENABLED && birthdayState.isBeforeBirthday && (
        <div className="relative z-10 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white py-4">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Sparkles className="w-6 h-6 animate-spin" />
              <span className="text-2xl font-script">Luna's Birthday Countdown</span>
              <Sparkles className="w-6 h-6 animate-spin" />
            </div>
            <p className="text-sm opacity-90 font-handwritten">
              Something special is coming on August 8th! 🎉
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10">{children}</main>

      {/* Footer */}
      <footer className="relative z-10 bg-white/50 backdrop-blur-sm border-t border-romantic-pink/20 py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center space-x-2 text-pink-600 mb-4">
            <Heart className="w-5 h-5 fill-current animate-pulse" />
            <span className="font-script text-lg">
              {BIRTHDAY_GUARD_ENABLED && birthdayState.isBeforeBirthday
                ? "Birthday countdown in progress..."
                : "Made with love for Luna"
              }
            </span>
            <Heart className="w-5 h-5 fill-current animate-pulse" />
          </div>
          <p className="text-gray-500 text-sm">
            {BIRTHDAY_GUARD_ENABLED && birthdayState.isBeforeBirthday
              ? "The magic will be revealed soon! 🎂"
              : "A magical world created just for you ✨"
            }
          </p>
        </div>
      </footer>

      {/* Replay Animation Modal */}
      {showReplayAnimation && (
        <BirthdayReveal onComplete={handleAnimationComplete} />
      )}
    </div>
  );
}
