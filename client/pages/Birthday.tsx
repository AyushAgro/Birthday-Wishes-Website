import Layout from "@/components/Layout";
import ImageModal from "@/components/ImageModal";
import BirthdayReveal from "@/components/BirthdayReveal";
import { Gift, Calendar, Heart, Cake, Star, Sparkles, Play, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { clearBirthdayAnimationFlag, hasBirthdayAnimationBeenShown } from "@/lib/birthday-utils";
import { setBirthdayGuardEnabled } from "@/lib/config";
import { useNavigate } from "react-router-dom";
import { PLACEHOLDER_IMAGE } from "@/lib/media";
export default function Birthday() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<{
    src: string;
    alt: string;
    caption: string;
  }>({ src: "", alt: "", caption: "" });

  // Test mode for birthday animation
  const [searchParams, setSearchParams] = useSearchParams();
  const [showTestReveal, setShowTestReveal] = useState(false);
  const testMode = searchParams.get('test') === 'animation';

  const openModal = (src: string, alt: string, caption: string) => {
    setModalContent({ src, alt, caption });
    setModalOpen(true);
  };

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      let birthday = new Date(currentYear, 7, 8); // August 7th (month is 0-indexed)
      
      // If birthday has passed this year, calculate for next year
      if (birthday < now) {
        birthday = new Date(currentYear + 1, 7, 8);
      }

      const difference = birthday.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        // It's her birthday!
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const isBirthday = timeLeft.days === 0 && timeLeft.hours === 0 &&
                   timeLeft.minutes === 0 && timeLeft.seconds === 0;

  const startTestAnimation = () => {
    setShowTestReveal(true);
  };

  const handleTestComplete = () => {
    setShowTestReveal(false);
    setBirthdayGuardEnabled(false)
    // Remove test parameter from URL
    setSearchParams(prev => {
      prev.delete('test');
      return prev;
    });
    navigate('/')
  };

  // Auto-start animation if test parameter is in URL
  useEffect(() => {
    if (testMode && !showTestReveal) {
      setShowTestReveal(true);
    }
  }, [testMode, showTestReveal]);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Test Animation Section */}
        {/* {!isBirthday && (
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl p-6 mb-8 shadow-xl border border-purple-200">
            <div className="text-center">
              <h2 className="text-2xl font-script text-purple-600 mb-3 flex items-center justify-center gap-2">
                <Play className="w-6 h-6" />
                Preview Birthday Animation
              </h2>
              <p className="text-gray-600 mb-4 font-handwritten">
                Want to see the magical animation that will play on August 8th at 12:00 AM? ✨
              </p>
              <div className="flex justify-center gap-4 flex-wrap">
                <button
                  onClick={startTestAnimation}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 font-handwritten text-lg flex items-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  Preview Animation
                </button>
                <button
                  onClick={() => {
                    const newUrl = new URL(window.location);
                    newUrl.searchParams.set('test', 'animation');
                    window.open(newUrl.toString(), '_blank');
                  }}
                  className="bg-white text-purple-600 border-2 border-purple-300 px-6 py-3 rounded-full hover:bg-purple-50 transition-all font-handwritten text-lg"
                >
                  Open in New Tab
                </button>
                <button
                  onClick={() => {
                    clearBirthdayAnimationFlag();
                    alert('✅ Animation flag cleared! Now you can test the "first time" experience.');
                  }}
                  className="bg-red-500 text-white border-2 border-red-600 px-4 py-3 rounded-full hover:bg-red-600 transition-all font-handwritten text-sm flex items-center gap-2"
                  title="Clear localStorage flag for testing"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Flag
                </button>
              </div>
              <div className="mt-3 text-center">
                <span className={`text-sm px-3 py-1 rounded-full font-handwritten ${
                  hasBirthdayAnimationBeenShown()
                    ? 'bg-green-100 text-green-700'
                    : 'bg-orange-100 text-orange-700'
                }`}>
                  Animation Status: {hasBirthdayAnimationBeenShown() ? '✅ Already Shown' : '⏳ Not Shown Yet'}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-3">
                💡 Tip: The real animation will play automatically when the countdown reaches zero!
              </p>
            </div>
          </div>
        )} */}

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-script text-pink-600 mb-4">
            {isBirthday ? "Happy Birthday Luna! 🎉" : "Birthday Countdown"}
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
          {/* <p className="text-gray-600 mt-4 font-handwritten text-lg">
            Click any image to view full size! 📸
          </p> */}
        </div>

        {isBirthday ? (
          /* Birthday Celebration */
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 rounded-3xl p-12 text-center shadow-xl border border-romantic-pink/20">
              <div className="text-8xl mb-6 animate-bounce">🎂</div>
              <h2 className="text-4xl font-script text-pink-600 mb-4">
                It's Your Special Day!
              </h2>
              <p className="text-xl text-gray-700 font-handwritten">
                Another year of being absolutely amazing! 🌟
              </p>
            </div>

            {/* Birthday Celebration Gallery */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
              <h3 className="text-2xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
                <Sparkles className="w-6 h-6" />
                Birthday Celebration Moments
              </h3>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <img 
                  src={PLACEHOLDER_IMAGE} 
                  alt="Birthday Celebration" 
                  className="w-full min-w-[200px] h-60 rounded-xl object-cover border-3 border-pink-200 shadow-lg cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => openModal(PLACEHOLDER_IMAGE, "Birthday Celebration 1", "The best birthday celebration ever! Pure joy and happiness captured in this moment! 🎂✨")}
                />
                <img 
                  src={PLACEHOLDER_IMAGE} 
                  alt="Birthday Celebration" 
                  className="w-full min-w-[200px] h-60 rounded-xl object-cover border-3 border-purple-200 shadow-lg cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => openModal(PLACEHOLDER_IMAGE, "Birthday Celebration 2", "Another beautiful moment from the birthday celebration! Such happiness! 💖")}
                />
                <img 
                  src={PLACEHOLDER_IMAGE} 
                  alt="Birthday Celebration" 
                  className="w-full min-w-[200px] h-60 rounded-xl object-cover border-3 border-blue-200 shadow-lg cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => openModal(PLACEHOLDER_IMAGE, "Birthday Celebration 3", "Birthday vibes! This photo shows pure celebration spirit! 🎉")}
                />
              </div>
              <div className="text-center">
                <img 
                  src={PLACEHOLDER_IMAGE} 
                  alt="Cake Celebration" 
                  className="w-full max-w-md min-w-[300px] h-80 rounded-xl object-cover border-3 border-pink-300 shadow-lg mx-auto cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => openModal(PLACEHOLDER_IMAGE, "Special Cake Celebration", "Celebrating your job offer with cake! Every achievement deserves a celebration! 🎂🎉")}
                />
                <p className="text-sm text-gray-600 mt-2 font-handwritten">Special cake celebration moments! 🎂✨</p>
              </div>
            </div>

            {/* Birthday Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
              <div className="text-center">
                <h3 className="text-3xl font-script text-pink-600 mb-6">
                  A Special Birthday Message for You 💌
                </h3>
                <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6 border-2 border-pink-200">
                  <p className="text-lg text-gray-700 leading-relaxed font-handwritten">
                    On this beautiful day, I want you to know how incredibly special you are. 
                    Your smile lights up every room, your laugh is music to my ears, and 
                    your heart is the most beautiful thing I've ever known. 
                    Here's to another year of adventures, love, and magical moments together! 
                    Happy Birthday, my dear Luna! 🎈✨💖
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Countdown */
          <div className="space-y-8">
            {/* Birthday Photo Preview */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
              <h3 className="text-2xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
                <Heart className="w-6 h-6" />
                Celebrating Our Beautiful Luna
              </h3>
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <img 
                  src={PLACEHOLDER_IMAGE} 
                  alt="Beautiful Luna" 
                  className="w-full min-w-[150px] h-40 rounded-xl object-cover border-3 border-pink-200 shadow-md cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => openModal(PLACEHOLDER_IMAGE, "Beautiful Luna", "Absolutely gorgeous! This photo shows your natural beauty and radiant smile! ✨")}
                />
                <img 
                  src={PLACEHOLDER_IMAGE} 
                  alt="Beautiful Luna" 
                  className="w-full min-w-[150px] h-40 rounded-xl object-cover border-3 border-purple-200 shadow-md cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => openModal(PLACEHOLDER_IMAGE, "Beautiful Luna", "Such elegance and grace! Every photo of you is perfect! 💖")}
                />
                <img 
                  src={PLACEHOLDER_IMAGE} 
                  alt="Beautiful Luna" 
                  className="w-full min-w-[150px] h-40 rounded-xl object-cover border-3 border-blue-200 shadow-md cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => openModal(PLACEHOLDER_IMAGE, "Beautiful Luna", "Picture perfect! Your smile could light up the whole world! 🌟")}
                />
                <img 
                  src={PLACEHOLDER_IMAGE} 
                  alt="Beautiful Luna" 
                  className="w-full min-w-[150px] h-40 rounded-xl object-cover border-3 border-emerald-200 shadow-md cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => openModal(PLACEHOLDER_IMAGE, "Beautiful Luna", "Stunning as always! Birthday girl looking absolutely amazing! 👑")}
                />
              </div>
              <p className="text-center text-gray-600 font-handwritten">
                "Every photo shows why you deserve the most amazing birthday celebration! ✨💖"
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-script text-pink-600 mb-4">
                  Counting down to Luna's special day! 🎈
                </h2>
                <p className="text-gray-600 font-handwritten">
                  August 7th can't come soon enough!
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold text-pink-600 mb-2">{timeLeft.days}</div>
                  <div className="text-sm font-medium text-pink-700">Days</div>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">{timeLeft.hours}</div>
                  <div className="text-sm font-medium text-purple-700">Hours</div>
                </div>
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{timeLeft.minutes}</div>
                  <div className="text-sm font-medium text-blue-700">Minutes</div>
                </div>
                <div className="bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold text-emerald-600 mb-2">{timeLeft.seconds}</div>
                  <div className="text-sm font-medium text-emerald-700">Seconds</div>
                </div>
              </div>
            </div>

            {/* Birthday Plans */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-pink/20">
              <h3 className="text-2xl font-script text-pink-600 mb-6 text-center flex items-center justify-center gap-2">
                <Gift className="w-6 h-6" />
                Birthday Surprises Planned
              </h3>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-pink-200 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Cake className="w-8 h-8 text-pink-600" />
                  </div>
                  <h4 className="font-script text-pink-600 mb-2">Special Cake</h4>
                  <p className="text-sm text-gray-600">Your favorite flavors! 🎂</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Gift className="w-8 h-8 text-purple-600" />
                  </div>
                  <h4 className="font-script text-purple-600 mb-2">Surprise Gifts</h4>
                  <p className="text-sm text-gray-600">Wrapped with love! 🎁</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Heart className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="font-script text-blue-600 mb-2">Special Day</h4>
                  <p className="text-sm text-gray-600">All about you! 💖</p>
                </div>
              </div>
              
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
        />

        {/* Test Birthday Reveal Animation */}
        {showTestReveal && (
          <BirthdayReveal onComplete={handleTestComplete} />
        )}
      </div>
    </Layout>
  );
}
