import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen) => void;
}

export default function Onboarding1({ navigate, state }: ScreenProps) {
  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white pt-16 px-8">
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-64 h-64 mb-12 flex items-center justify-center">
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
              <rect x="40" y="80" width="120" height="100" stroke="black" strokeWidth="3" fill="none"/>
              <path d="M30 80L100 20L170 80" stroke="black" strokeWidth="3" fill="none"/>
              <rect x="70" y="120" width="25" height="35" fill="black"/>
              <rect x="105" y="120" width="25" height="35" fill="black"/>
              <rect x="70" y="95" width="25" height="20" stroke="black" strokeWidth="2" fill="white"/>
              <rect x="105" y="95" width="25" height="20" stroke="black" strokeWidth="2" fill="white"/>
              <circle cx="100" cy="50" r="4" fill="black"/>
            </svg>
          </div>
          
          <h2 className="text-3xl text-center mb-4">Discover homes through video</h2>
          <p className="text-center text-gray-600 mb-12 px-4">
            Watch short, honest tours before you visit.
          </p>
        </div>

        <div className="pb-8 space-y-4">
          <button
            onClick={() => navigate('onboarding2')}
            className="w-full bg-black text-white py-4 rounded-xl"
          >
            Next
          </button>
          <button
            onClick={() => navigate(state.isLoggedIn ? 'home-buy' : 'login')}
            className="w-full text-gray-600 py-2"
          >
            Skip
          </button>
          <div className="flex justify-center gap-2 pt-2">
            <div className="w-2 h-2 rounded-full bg-black" />
            <div className="w-2 h-2 rounded-full bg-gray-300" />
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
}
