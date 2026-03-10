import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen) => void;
  goBack: () => void;
}

export default function ProfileSettings({ goBack }: ScreenProps) {
  const [settings, setSettings] = useState({
    propertyAlerts: true,
    priceDrops: true,
    agentMessages: false,
    showPhone: true,
    darkMode: false,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white overflow-y-auto">
        <div className="px-6 pt-14 pb-6 border-b border-gray-100">
          <button onClick={goBack} className="mb-6">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl">Account Settings</h1>
        </div>

        <div className="flex-1 px-6 py-6">
          {/* Notifications */}
          <div className="mb-8">
            <h2 className="text-xl mb-4">Notifications</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Property alerts</span>
                <button
                  onClick={() => toggleSetting('propertyAlerts')}
                  className={`w-12 h-7 rounded-full transition-colors ${
                    settings.propertyAlerts ? 'bg-black' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.propertyAlerts ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span>Price drops</span>
                <button
                  onClick={() => toggleSetting('priceDrops')}
                  className={`w-12 h-7 rounded-full transition-colors ${
                    settings.priceDrops ? 'bg-black' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.priceDrops ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span>Messages from agents</span>
                <button
                  onClick={() => toggleSetting('agentMessages')}
                  className={`w-12 h-7 rounded-full transition-colors ${
                    settings.agentMessages ? 'bg-black' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.agentMessages ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>
            </div>
          </div>

          {/* Privacy */}
          <div className="mb-8">
            <h2 className="text-xl mb-4">Privacy</h2>
            <div className="flex items-center justify-between">
              <div>
                <div className="mb-1">Show my phone number</div>
                <div className="text-sm text-gray-500">On property inquiries</div>
              </div>
              <button
                onClick={() => toggleSetting('showPhone')}
                className={`w-12 h-7 rounded-full transition-colors ${
                  settings.showPhone ? 'bg-black' : 'bg-gray-300'
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.showPhone ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          </div>

          {/* App */}
          <div className="mb-8">
            <h2 className="text-xl mb-4">App</h2>
            <div className="flex items-center justify-between">
              <span>Dark mode</span>
              <button
                onClick={() => toggleSetting('darkMode')}
                className={`w-12 h-7 rounded-full transition-colors ${
                  settings.darkMode ? 'bg-black' : 'bg-gray-300'
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.darkMode ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 pb-8">
          <button
            onClick={goBack}
            className="w-full bg-black text-white py-4 rounded-xl"
          >
            Save
          </button>
        </div>
      </div>
    </IPhoneFrame>
  );
}
