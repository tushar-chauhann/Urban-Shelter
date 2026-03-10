import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { ArrowLeft, Link2, Users, TrendingUp } from 'lucide-react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  goBack: () => void;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function CoWorkerInfo({ state, navigate, goBack, setState }: ScreenProps) {
  const handleStart = () => {
    if (!state.isLoggedIn) {
      navigate('login');
    } else {
      setState(prev => ({ ...prev, isCoWorker: true }));
      navigate('coworker-dashboard');
    }
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white">
        <div className="px-6 pt-14 pb-6">
          <button onClick={goBack} className="mb-6">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl mb-4">Become a Co‑worker</h1>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          <div className="mb-8">
            <p className="text-gray-600 mb-4 leading-relaxed">
              Share Urban Shelter with buyers, renters, and owners in your network.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Earn rewards when people close deals from your referrals. It's simple, transparent, and rewarding.
            </p>
          </div>

          <div className="space-y-6 mb-12">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
                <Link2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="mb-1">Get your unique link</h3>
                <p className="text-sm text-gray-600">
                  Receive a personalized referral code and link to share.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="mb-1">Share with your network</h3>
                <p className="text-sm text-gray-600">
                  Forward it to friends, family, or social media. They sign up and start browsing.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="mb-1">Track referrals and earnings</h3>
                <p className="text-sm text-gray-600">
                  Monitor your dashboard for activity and rewards when deals close.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 pb-8">
          <button
            onClick={handleStart}
            className="w-full bg-black text-white py-4 rounded-xl"
          >
            Start as Co‑worker
          </button>
        </div>
      </div>
    </IPhoneFrame>
  );
}
