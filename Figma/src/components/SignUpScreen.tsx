import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { useState } from 'react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function SignUpScreen({ navigate, setState }: ScreenProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });

  const handleSignUp = () => {
    setState(prev => ({ ...prev, isLoggedIn: true }));
    navigate('home-buy');
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white pt-20 px-8 overflow-y-auto">
        <div className="flex-1">
          <div className="text-center mb-12">
            <div className="w-12 h-12 bg-black rounded-xl mx-auto mb-4 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <path d="M12 3L3 9v12h6v-6h6v6h6V9l-9-6z" />
              </svg>
            </div>
            <h1 className="text-2xl">URBAN SHELTER</h1>
          </div>

          <h2 className="text-3xl mb-8">Sign up</h2>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black"
                placeholder="Enter your phone"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black"
                placeholder="Create a password"
              />
            </div>
          </div>

          <button
            onClick={handleSignUp}
            className="w-full bg-black text-white py-4 rounded-xl mb-6"
          >
            Sign up
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-sm text-gray-500">Or</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          <button className="w-full border border-gray-300 py-4 rounded-xl mb-6 flex items-center justify-center gap-2">
            <svg width="20" height="20" viewBox="0 0 20 20">
              <path d="M19.6 10.23c0-.82-.1-1.42-.25-2.05H10v3.72h5.5c-.15.96-.74 2.31-2.04 3.22v2.45h3.16c1.89-1.73 2.98-4.3 2.98-7.34z" fill="#4285F4"/>
              <path d="M13.46 15.13c-.83.59-1.96 1-3.46 1-2.64 0-4.88-1.74-5.68-4.15H1.07v2.52C2.72 17.75 6.09 20 10 20c2.7 0 4.96-.89 6.62-2.42l-3.16-2.45z" fill="#34A853"/>
              <path d="M3.99 10c0-.69.12-1.35.32-1.97V5.51H1.07A9.973 9.973 0 000 10c0 1.61.39 3.14 1.07 4.49l3.24-2.52c-.2-.62-.32-1.28-.32-1.97z" fill="#FBBC05"/>
              <path d="M10 3.88c1.88 0 3.13.81 3.85 1.48l2.84-2.76C14.96.99 12.7 0 10 0 6.09 0 2.72 2.25 1.07 5.51l3.24 2.52C5.12 5.62 7.36 3.88 10 3.88z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
        </div>

        <div className="text-center pb-8 text-sm">
          Already have an account?{' '}
          <button onClick={() => navigate('login')} className="underline">
            Log in
          </button>
        </div>
      </div>
    </IPhoneFrame>
  );
}
