import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { ArrowLeft, SlidersHorizontal, Clock, Heart, Search, Navigation } from 'lucide-react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  goBack: () => void;
}

export default function SearchResults({ state, navigate, goBack }: ScreenProps) {
  const isRent = state.previousScreen?.includes('rent') || state.selectedSection === 'rent';
  
  const recentSearches = isRent ? [
    { id: 1, label: 'Bandra West', subLabel: 'Rentals • 2 BHK' },
    { id: 2, label: 'Juhu', subLabel: 'Rentals • Sea View' },
  ] : [
    { id: 1, label: 'Mumbai, MH', subLabel: 'City in Maharashtra' },
    { id: 2, label: 'Thane, MH', subLabel: 'City in Maharashtra' },
  ];

  const savedSearches = isRent ? [
    { id: 1, label: '2 Bd, Furnished', subLabel: 'Andheri West' },
  ] : [
    { id: 1, label: '3 Bd, 2 Ba, >1000 sqft', subLabel: 'Bandra West' },
  ];

  const suggestedSearches = [
    { id: 1, label: 'Andheri West', subLabel: 'Mumbai' },
    { id: 2, label: 'Juhu', subLabel: 'Mumbai' },
    { id: 3, label: 'Powai', subLabel: 'Mumbai' },
    { id: 4, label: 'Worli', subLabel: 'Mumbai' },
  ];

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 pt-14 pb-4 border-b border-gray-100 shadow-sm z-10">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(isRent ? 'home-rent' : 'home-buy')} className="p-1 -ml-1">
              <ArrowLeft className="w-6 h-6 text-[#00A859]" strokeWidth={2.5} />
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder={isRent ? "Search for rent..." : "Search by area, building or ID"}
                className="w-full pl-4 pr-10 py-2.5 bg-gray-100 border-none rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A859]/20 text-base"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && navigate('map')}
              />
            </div>
            <button 
              onClick={() => navigate('filters', { selectedSection: isRent ? 'rent' : 'buy' })}
              className="p-2.5 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <SlidersHorizontal className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-white">
          
          {/* Current Location */}
          <button 
            onClick={() => navigate('map')}
            className="w-full flex items-center gap-3 px-6 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left"
          >
            <div className="w-8 h-8 rounded-full bg-[#00A859]/10 flex items-center justify-center flex-shrink-0">
              <Navigation className="w-4 h-4 text-[#00A859] fill-[#00A859]" />
            </div>
            <div className="font-bold text-[#00A859] text-sm">Current Location</div>
          </button>

          {/* Recent Searches */}
          <div className="mt-2">
            <div className="px-6 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Recent Searches</div>
            {recentSearches.map(item => (
              <button 
                key={item.id} 
                onClick={() => navigate('map')}
                className="w-full flex items-center gap-3 px-6 py-2 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 text-gray-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="flex-1 border-b border-gray-100 py-2 flex items-center min-w-0">
                  <span className="font-semibold text-gray-900 text-sm truncate">{item.label}</span>
                  <span className="text-xs text-gray-500 ml-1.5 truncate flex-shrink-0">{item.subLabel}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Saved Searches */}
          <div className="mt-2">
            <div className="px-6 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Saved Searches</div>
            {savedSearches.map(item => (
              <button 
                key={item.id} 
                onClick={() => navigate('map')}
                className="w-full flex items-center gap-3 px-6 py-2 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 text-[#00A859]">
                  <Heart className="w-4 h-4 fill-[#00A859]" />
                </div>
                <div className="flex-1 border-b border-gray-100 py-2 flex items-center min-w-0">
                  <span className="font-semibold text-[#00A859] text-sm truncate">{item.label}</span>
                  <span className="text-xs text-gray-500 ml-1.5 truncate flex-shrink-0">{item.subLabel}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Suggested Searches */}
          <div className="mt-2 mb-4">
            <div className="px-6 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Suggested Searches</div>
            {suggestedSearches.map(item => (
              <button 
                key={item.id} 
                onClick={() => navigate('map')}
                className="w-full flex items-center gap-3 px-6 py-2 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 text-gray-400">
                  <Search className="w-4 h-4" />
                </div>
                <div className="flex-1 border-b border-gray-100 py-2 flex items-center min-w-0">
                  <span className="font-semibold text-gray-900 text-sm truncate">{item.label}</span>
                  <span className="text-xs text-gray-500 ml-1.5 truncate flex-shrink-0">{item.subLabel}</span>
                </div>
              </button>
            ))}
          </div>

        </div>
      </div>
    </IPhoneFrame>
  );
}