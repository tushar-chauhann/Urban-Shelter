import { MapPin, Search, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { Screen } from '../App';

interface TopHeaderProps {
  onSearch?: () => void;
  onFilter?: () => void; // Added filter handler
  city?: string;
  activeTab?: 'buy' | 'rent';
  onTabChange?: (tab: 'buy' | 'rent') => void;
}

export default function TopHeader({ onSearch, onFilter, city = 'Mumbai', activeTab = 'buy', onTabChange }: TopHeaderProps) {
  return (
    <div className="bg-white px-6 pt-16 pb-5 border-b border-gray-200">
      <div className="flex items-center justify-between gap-2 h-10">
        <details className="relative group">
          <summary className="list-none cursor-pointer outline-none [&::-webkit-details-marker]:hidden">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                city !== 'New York' 
                  ? 'bg-black text-white shadow-md' 
                  : 'bg-gray-50 text-black hover:bg-gray-100'
              }`}
            >
              <MapPin className="w-4.5 h-4.5" strokeWidth={1.5} />
            </div>
          </summary>
          
          <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden py-1 z-50 origin-top-left max-h-[60vh] overflow-y-auto">
            <div 
              className="px-3 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-50/80 backdrop-blur-sm sticky top-0 z-10"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Active Locations
            </div>
            {['Mumbai', 'Thane', 'Navi Mumbai'].map((cityName) => (
              <button 
                key={cityName}
                className={`w-full text-left px-4 py-3 text-sm transition-colors flex items-center justify-between group/item ${
                  city === cityName ? 'bg-emerald-50 text-emerald-900 font-medium' : 'hover:bg-gray-50 text-gray-700'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif' }}
                onClick={(e) => {
                  console.log('Select city:', cityName);
                  const details = e.currentTarget.closest('details');
                  if (details) details.removeAttribute('open');
                }}
              >
                <span>{cityName}</span>
                {city === cityName && <div className="w-1.5 h-1.5 rounded-full bg-[#00A859]" />}
              </button>
            ))}

            <div 
              className="px-3 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-50/80 backdrop-blur-sm sticky top-0 z-10 border-t border-gray-100"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Coming Soon
            </div>
            {['New Delhi', 'Bangalore', 'Dubai', 'London', 'New York', 'Singapore'].map((cityName) => (
              <div 
                key={cityName}
                className="w-full px-4 py-2.5 text-sm text-gray-400 flex items-center justify-between group/item"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                <span>{cityName}</span>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    console.log('Notify me:', cityName);
                  }}
                  className="text-[10px] font-bold text-[#00A859] px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-[#00A859] hover:text-white transition-all uppercase tracking-wide opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                >
                  Notify Me
                </button>
              </div>
            ))}
          </div>
        </details>
        
        {/* Buy/Rent Tabs */}
        <div className="flex-1 flex justify-center min-w-0">
          <div className="flex p-1 bg-gray-100 rounded-full shrink-0">
            <button 
              className={`px-4 sm:px-6 py-1.5 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase transition-all whitespace-nowrap ${
                activeTab === 'buy' 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              style={{ fontFamily: 'Montserrat, sans-serif' }}
              onClick={() => onTabChange?.('buy')}
            >
              Buy
            </button>
            <button 
              className={`px-4 sm:px-6 py-1.5 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase transition-all whitespace-nowrap ${
                activeTab === 'rent' 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              style={{ fontFamily: 'Montserrat, sans-serif' }}
              onClick={() => onTabChange?.('rent')}
            >
              Rent
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={onSearch} 
            className="flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center hover:bg-gray-900 transition-colors shadow-sm"
          >
            <Search className="w-4.5 h-4.5 text-white" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}