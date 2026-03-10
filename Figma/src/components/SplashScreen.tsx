import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen) => void;
}

export default function SplashScreen({ navigate }: ScreenProps) {
  return (
    <IPhoneFrame>
      <div 
        className="h-full flex flex-col items-center justify-center bg-white cursor-pointer"
        onClick={() => navigate('onboarding1')}
      >
        <div className="text-center px-8">
          <div className="mb-4">
            <div className="w-16 h-16 bg-black rounded-2xl mx-auto mb-6 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="white">
                <path d="M16 4L4 12v16h8v-8h8v8h8V12L16 4z" />
              </svg>
            </div>
            <h1 className="text-4xl tracking-tight mb-3">URBAN SHELTER</h1>
          </div>
          <p className="text-gray-500">Video‑first homes marketplace</p>
        </div>
      </div>
    </IPhoneFrame>
  );
}
