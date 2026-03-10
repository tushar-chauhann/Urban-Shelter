import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen) => void;
  goBack: () => void;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function ProfileEdit({ state, goBack, setState }: ScreenProps) {
  const [formData, setFormData] = useState(state.userData);

  const handleSave = () => {
    setState(prev => ({ ...prev, userData: formData }));
    goBack();
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white overflow-y-auto">
        <div className="px-6 pt-14 pb-6 border-b border-gray-100">
          <button onClick={goBack} className="mb-6">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl">Edit Profile</h1>
        </div>

        <div className="flex-1 px-6 py-6">
          <div className="space-y-5">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">City</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">About</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-black resize-none"
                placeholder="Tell us about yourself..."
              />
            </div>
          </div>
        </div>

        <div className="px-6 pb-8">
          <button
            onClick={handleSave}
            className="w-full bg-black text-white py-4 rounded-xl"
          >
            Save changes
          </button>
        </div>
      </div>
    </IPhoneFrame>
  );
}
