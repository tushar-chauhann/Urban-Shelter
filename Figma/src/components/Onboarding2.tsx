import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { MapPin } from 'lucide-react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen) => void;
}

export default function Onboarding2({ navigate, state }: ScreenProps) {
  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white pt-16 px-8">
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-64 h-64 mb-12 flex items-center justify-center relative">
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
              <rect x="20" y="20" width="160" height="160" rx="8" stroke="black" strokeWidth="3" fill="white"/>
              <path d="M20 50L60 90L100 60L140 100L180 70" stroke="black" strokeWidth="2" fill="none"/>
              <circle cx="60" cy="90" r="6" fill="black"/>
              <circle cx="100" cy="60" r="6" fill="black"/>
              <circle cx="140" cy="100" r="6" fill="black"/>
              
              <MapPin className="absolute top-12 left-16 w-8 h-8" fill="black" stroke="white" strokeWidth={1}/>
              <MapPin className="absolute top-24 left-32 w-8 h-8" fill="black" stroke="white" strokeWidth={1}/>
              <MapPin className="absolute bottom-20 right-16 w-8 h-8" fill="black" stroke="white" strokeWidth={1}/>
            </svg>
          </div>
          
          <h2 className="text-3xl text-center mb-4">Search by area, budget & more</h2>
          <p className="text-center text-gray-600 mb-12 px-4">
            Filter like Zillow, with a feed that feels like Reels.
          </p>
        </div>

        <div className="pb-8 space-y-4">
          <button
            onClick={() => navigate(state.isLoggedIn ? 'home-buy' : 'login')}
            className="w-full bg-black text-white py-4 rounded-xl"
          >
            Get started
          </button>
          <div className="flex justify-center gap-2 pt-2">
            <div className="w-2 h-2 rounded-full bg-gray-300" />
            <div className="w-2 h-2 rounded-full bg-black" />
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
}
