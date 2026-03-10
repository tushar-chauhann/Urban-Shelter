import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { ArrowLeft, Play, Eye, Heart } from 'lucide-react';
import { mockProperties } from '../data/mockData';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  goBack: () => void;
}

export default function ListingsBuySection({ state, navigate, goBack }: ScreenProps) {
  const properties = mockProperties.filter(p => p.type === 'buy');

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 pt-14 pb-4 border-b border-gray-100">
          <button onClick={goBack} className="mb-4">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl mb-4" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            {state.selectedSection || 'Properties for Sale'}
          </h1>
          
          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['Best match', 'Video only', 'New', 'Price ↑'].map((filter) => (
              <button 
                key={filter} 
                className="px-4 py-2 border border-gray-200 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap hover:bg-black hover:text-white transition-all"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide">
          {properties.map((property) => (
            <div key={property.id} className="flex gap-4 mb-6 pb-6 border-b border-gray-100 last:border-0">
              <div 
                className="relative w-32 h-44 bg-gray-100 rounded-2xl flex-shrink-0 cursor-pointer overflow-hidden group"
                onClick={() => navigate('video-reel', { selectedProperty: property })}
              >
                <img src={property.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center">
                    <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                  </div>
                </div>
              </div>
              
              <div 
                className="flex-1 cursor-pointer pt-1"
                onClick={() => navigate('property-details', { selectedProperty: property })}
              >
                <div className="text-[18px] mb-1 font-normal text-gray-900" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                  {property.price}
                </div>
                <div className="text-[11px] font-bold tracking-[0.05em] uppercase text-gray-900 mb-0.5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {property.title}
                </div>
                <div className="text-[10px] text-gray-400 font-light tracking-wide uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {property.location}
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <div className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    <span className="text-[9px] font-medium tracking-wider">{property.views}</span>
                  </div>
                  <div className="w-[1px] h-2 bg-gray-200" />
                  <div className="text-[9px] font-bold tracking-widest uppercase text-[#00A859]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    EXQUISITE
                  </div>
                </div>
              </div>

              <button className="self-start mt-2 text-gray-300 hover:text-red-500 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </IPhoneFrame>
  );
}