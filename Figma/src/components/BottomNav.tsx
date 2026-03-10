import { Home, Globe, Plus, Sparkles, User } from 'lucide-react';
import { Screen } from '../App';

interface BottomNavProps {
  activeTab: Screen;
  onNavigate: (screen: Screen) => void;
  onCollapseSheet?: () => void;
}

export default function BottomNav({ activeTab, onNavigate, onCollapseSheet }: BottomNavProps) {
  const tabs = [
    { id: 'home-buy' as Screen, icon: Home, label: 'Home' },
    { id: 'discovery' as Screen, icon: Sparkles, label: 'Discovery' },
    { id: 'map' as Screen, icon: Globe, label: 'Map' },
    { id: 'post-entry' as Screen, icon: Plus, label: 'Post', special: true },
    { id: 'profile' as Screen, icon: User, label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 pb-6 pt-2 px-4 rounded-t-[32px]">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => {
                // Override Discovery -> Wishlist
                const targetScreen = tab.id === 'discovery' ? 'wishlist' : tab.id;
                
                // If clicking map button and it's already active, collapse the sheet
                if (targetScreen === 'map' && activeTab === 'map' && onCollapseSheet) {
                  onCollapseSheet();
                } else {
                  onNavigate(targetScreen);
                }
              }}
              className="flex items-center justify-center py-1 min-w-[48px] min-h-[48px] active:bg-gray-100 rounded-xl transition-colors"
            >
              {tab.id === 'discovery' ? (
                // Inline Heart Icon for Saved Tab override
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-6 h-6 ${activeTab === 'wishlist' ? 'text-black fill-black' : 'text-gray-600'}`}
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              ) : (
                <Icon
                  className={`w-6 h-6 ${isActive ? 'text-black' : 'text-gray-600'}`}
                  strokeWidth={1.5}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}