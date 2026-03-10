import IPhoneFrame from './IPhoneFrame';
import BottomNav from './BottomNav';
import { AppState, Screen } from '../App';
import { Clock, Layers, Sparkles, ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen) => void;
}

export default function PostEntry({ state, navigate }: ScreenProps) {
  const handlePostType = (type: 'sell' | 'rent') => {
    if (!state.isLoggedIn) {
      navigate('login');
    } else {
      navigate('add-property-1');
    }
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white overflow-y-auto">
        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center px-4 pt-10 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full flex flex-col items-center"
          >
            {/* Header */}
            <div className="text-center mb-6 w-full max-w-[300px]">
              <h1 className="text-[24px] font-light text-[#111827] mb-2 font-serif italic leading-tight">
                Share Your Home
              </h1>
              <p className="text-[14px] font-light text-[#9CA3AF] tracking-tight leading-snug">
                How would you like to introduce your home?
              </p>
            </div>

            <div className="flex flex-col gap-4 w-full max-w-[343px]">
              {/* Card 1 - Fast Track */}
              <div className="relative w-full bg-white border border-[#E5E7EB] p-6 flex flex-col min-h-[280px] overflow-hidden">
                {/* Corner Decoration */}
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-gray-100 rounded-full" />

                {/* Content */}
                <div className="relative z-10 flex flex-col flex-1">
                  {/* Header Row */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 border border-gray-200 flex items-center justify-center bg-white">
                      <Clock className="w-4 h-4 text-gray-400" />
                    </div>
                    <span className="text-[20px] text-gray-900 leading-tight tracking-tight" style={{ fontFamily: "'Libre Baskerville', serif" }}>The Fast Track</span>
                  </div>

                  {/* Badges Row */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">5 MINS</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Layers className="w-3 h-3 text-gray-400" />
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">2 PARTS</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[12px] font-light text-gray-400 mb-4 leading-relaxed">
                    Essentials only. Perfect for seeing interest fast.
                  </p>

                  {/* List */}
                  <div className="space-y-2 mb-6 flex-1">
                    {[
                      "Vital home details",
                      "Videos & Photos",
                      "Pricing & Value",
                      "How to contact you"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-px bg-gray-300" />
                        <span className="text-[11px] font-light text-gray-400">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Button */}
                  <button
                    onClick={() => handlePostType('sell')}
                    className="w-full h-11 bg-white border border-black flex items-center justify-center gap-2 group hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-[9px] font-bold text-black tracking-[0.15em]">START THE FAST TRACK</span>
                    <ArrowRight className="w-3 h-3 text-black group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Card 2 - Complete Story */}
              <div className="relative w-full bg-white border border-[#111827] shadow-md p-6 flex flex-col min-h-[280px] overflow-hidden">
                {/* Recommended Badge */}
                <div className="absolute top-0 right-0 bg-[#00A859] px-2 py-1">
                  <span className="text-[8px] font-bold text-white tracking-wider">RECOMMENDED</span>
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col flex-1 mt-1">
                  {/* Header Row */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 bg-[#111827] flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[20px] text-gray-900 leading-tight tracking-tight" style={{ fontFamily: "'Libre Baskerville', serif" }}>The Complete Story</span>
                  </div>

                  {/* Badges Row */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-[#00A859]" />
                      <span className="text-[9px] font-bold text-[#00A859] uppercase tracking-wide">15 MINS</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Layers className="w-3 h-3 text-gray-400" />
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">3 PARTS</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[12px] font-light text-gray-400 mb-4 leading-relaxed">
                    Every detail and luxury amenity for maximum impact.
                  </p>

                  {/* List */}
                  <div className="space-y-2 mb-6 flex-1">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-px bg-[#00A859]" />
                      <span className="text-[11px] font-normal text-gray-900">Everything in Fast Track</span>
                    </div>
                    {[
                      "Detailed specifications",
                      "Amenities & Extras",
                      "Local secrets & Places"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-px bg-gray-300" />
                        <span className="text-[11px] font-light text-gray-400">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Button */}
                  <button
                    onClick={() => handlePostType('sell')}
                    className="w-full h-11 bg-[#111827] flex items-center justify-center gap-2 group hover:bg-gray-800 transition-colors"
                  >
                    <span className="text-[9px] font-bold text-white tracking-[0.15em]">START THE STORY</span>
                    <Sparkles className="w-3 h-3 text-[#00A859] group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            <p className="text-center text-[9px] text-[#9CA3AF] mt-6 font-bold tracking-[0.2em] uppercase">
              You can always add more to your story later.
            </p>
          </motion.div>
        </div>

        <BottomNav activeTab="post-entry" onNavigate={navigate} />
      </div>
    </IPhoneFrame>
  );
}