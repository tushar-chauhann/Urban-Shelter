import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { useState } from 'react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function LoginScreen({ navigate, setState }: ScreenProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = () => {
    // Simulate sending OTP
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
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

          <h2 className="text-3xl mb-8">Log in</h2>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Mobile Number</label>
              <div className="flex gap-2">
                <div className="w-16 px-3 py-3 border border-gray-300 rounded-xl bg-gray-50 flex items-center justify-center text-sm">
                  +91
                </div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black"
                  placeholder="Enter mobile number"
                  maxLength={10}
                  disabled={otpSent}
                />
              </div>
            </div>

            {otpSent && (
              <div>
                <label className="block text-sm text-gray-600 mb-2">Enter OTP</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black text-center tracking-widest"
                  placeholder="• • • • • •"
                  maxLength={6}
                />
                <div className="mt-2 text-sm text-gray-600 flex items-center justify-between">
                  <span>OTP sent to +91 {phoneNumber}</span>
                  <button className="text-black underline">Resend</button>
                </div>
              </div>
            )}
          </div>

          {otpSent && (
            <button 
              onClick={() => setOtpSent(false)}
              className="text-sm text-gray-600 mb-6"
            >
              Change number?
            </button>
          )}

          <button
            onClick={otpSent ? handleVerifyOtp : handleSendOtp}
            className="w-full bg-black text-white py-4 rounded-xl mb-6"
            disabled={!phoneNumber || (otpSent && !otp)}
          >
            {otpSent ? 'Verify OTP' : 'Send OTP'}
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-sm text-gray-500">Or</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          <button className="w-full border border-gray-300 py-4 rounded-xl mb-4 flex items-center justify-center gap-2">
            <svg width="20" height="20" viewBox="0 0 20 20">
              <path d="M19.6 10.23c0-.82-.1-1.42-.25-2.05H10v3.72h5.5c-.15.96-.74 2.31-2.04 3.22v2.45h3.16c1.89-1.73 2.98-4.3 2.98-7.34z" fill="#4285F4"/>
              <path d="M13.46 15.13c-.83.59-1.96 1-3.46 1-2.64 0-4.88-1.74-5.68-4.15H1.07v2.52C2.72 17.75 6.09 20 10 20c2.7 0 4.96-.89 6.62-2.42l-3.16-2.45z" fill="#34A853"/>
              <path d="M3.99 10c0-.69.12-1.35.32-1.97V5.51H1.07A9.973 9.973 0 000 10c0 1.61.39 3.14 1.07 4.49l3.24-2.52c-.2-.62-.32-1.28-.32-1.97z" fill="#FBBC05"/>
              <path d="M10 3.88c1.88 0 3.13.81 3.85 1.48l2.84-2.76C14.96.99 12.7 0 10 0 6.09 0 2.72 2.25 1.07 5.51l3.24 2.52C5.12 5.62 7.36 3.88 10 3.88z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <button className="w-full bg-black text-white py-4 rounded-xl mb-6 flex items-center justify-center gap-2">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.2 15.68c-.76.74-1.58.68-2.38.27-.84-.36-1.61-.37-2.5 0-1.11.48-1.7.34-2.36-.27C2.17 11.78 2.72 5.86 7 5.65c1.04.05 1.77.57 2.38.57.91 0 1.89-1.27 3.07-1.19 1.66.09 2.82.81 3.5 1.75-2.92 1.6-2.37 5.66.97 7.08-.52 1.36-1.2 2.69-2.11 3.62h-.01zM9.32 5.6c-.12-1.72 1.28-3.14 2.89-3.28.12 1.77-1.61 3.31-2.89 3.28z" />
            </svg>
            Continue with Apple
          </button>
        </div>

        <div className="text-center pb-8 text-sm">
          Don't have an account?{' '}
          <button onClick={() => navigate('signup')} className="underline">
            Sign up
          </button>
        </div>
      </div>
    </IPhoneFrame>
  );
}