import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { ArrowLeft, Heart, Bed, Bath, Maximize, Phone, Calendar, Play, Star, MessageCircle } from 'lucide-react';
import { mockProperties } from '../data/mockData';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  goBack: () => void;
  toggleWishlist: (id: string) => void;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function PropertyDetails({ state, goBack, toggleWishlist, setState }: ScreenProps) {
  const property = state.selectedProperty || mockProperties[0];
  const isWishlisted = state.wishlist.includes(property.id);

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm">
          <div className="flex items-center justify-between px-6 pt-14 pb-4">
            <button onClick={goBack} className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => toggleWishlist(property.id)}
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-black' : ''}`} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto pt-24 pb-32">
          {/* Media carousel */}
          <div className="relative h-64 bg-gradient-to-br from-gray-300 to-gray-400 mb-6">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center backdrop-blur-sm bg-black/20">
                <Play className="w-7 h-7 text-white fill-white ml-1" />
              </div>
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-white" />
              <div className="w-2 h-2 rounded-full bg-white/50" />
              <div className="w-2 h-2 rounded-full bg-white/50" />
              <div className="w-2 h-2 rounded-full bg-white/50" />
            </div>
          </div>

          <div className="px-6">
            {/* Price and title */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="text-4xl mb-2">{property.price}</div>
                <div className="inline-block px-3 py-1 bg-black text-white rounded-full text-sm mb-3">
                  For {property.type === 'buy' ? 'Sale' : 'Rent'}
                </div>
              </div>
            </div>

            <div className="text-xl mb-2">{property.title}</div>
            <div className="text-gray-600 mb-4">{property.location}</div>

            {/* Specs */}
            <div className="flex items-center gap-6 mb-4 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Bed className="w-5 h-5" />
                <span>{property.beds} Beds</span>
              </div>
              <div className="flex items-center gap-2">
                <Bath className="w-5 h-5" />
                <span>{property.baths} Baths</span>
              </div>
              <div className="flex items-center gap-2">
                <Maximize className="w-5 h-5" />
                <span>{property.area} sqft</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex gap-2 mb-6">
              <span className="px-3 py-1.5 bg-gray-100 rounded-full text-sm">Sea view</span>
              <span className="px-3 py-1.5 bg-gray-100 rounded-full text-sm">High‑rise</span>
              <span className="px-3 py-1.5 bg-gray-100 rounded-full text-sm">Gated society</span>
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-8">
              <button 
                onClick={() => setState(prev => ({ ...prev, showContactSheet: true }))}
                className="flex-1 bg-black text-white py-4 rounded-xl"
              >
                Contact
              </button>
              <button className="flex-1 border border-gray-300 py-4 rounded-xl">
                Schedule visit
              </button>
            </div>

            {/* Overview */}
            <div className="mb-8">
              <h3 className="text-xl mb-3">Overview</h3>
              <p className="text-gray-600 leading-relaxed">
                {property.description || 'Experience luxury living at its finest with this stunning property. Contemporary design, world-class amenities, and unparalleled comfort await you.'}
              </p>
            </div>

            {/* Highlights */}
            <div className="mb-8">
              <h3 className="text-xl mb-3">Highlights</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                  <span className="text-gray-600">Premium location with excellent connectivity</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                  <span className="text-gray-600">24/7 security with CCTV surveillance</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                  <span className="text-gray-600">Modern architecture and interior design</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                  <span className="text-gray-600">Ready to move in</span>
                </li>
              </ul>
            </div>

            {/* Amenities */}
            <div className="mb-8">
              <h3 className="text-xl mb-4">Amenities</h3>
              <div className="grid grid-cols-3 gap-4">
                {(property.amenities || ['Security', 'Pool', 'Gym', 'Parking', 'Garden', 'Lift']).map((amenity, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 p-3 border border-gray-200 rounded-xl">
                    <div className="w-8 h-8 bg-gray-100 rounded-full" />
                    <span className="text-xs text-center">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="mb-8">
              <h3 className="text-xl mb-3">Location</h3>
              <div className="w-full h-48 bg-gray-200 rounded-xl mb-3 flex items-center justify-center">
                <span className="text-gray-400">Map view</span>
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• 0.4 km to Worli Sea Link</p>
                <p>• 1.2 km to nearest metro station</p>
                <p>• 2.5 km to airport</p>
              </div>
            </div>

            {/* Agent */}
            {property.agent && (
              <div className="mb-8">
                <h3 className="text-xl mb-4">Agent</h3>
                <div className="border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-300 to-gray-400" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span>{property.agent.name}</span>
                        {property.agent.verified && (
                          <span className="px-2 py-0.5 bg-black text-white rounded-full text-xs">Verified</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Star className="w-4 h-4 fill-black" />
                        <span>{property.agent.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 border border-gray-300 py-3 rounded-xl flex items-center justify-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Message
                    </button>
                    <button className="flex-1 bg-black text-white py-3 rounded-xl flex items-center justify-center gap-2">
                      <Phone className="w-5 h-5" />
                      Call
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Similar homes */}
            <div className="mb-8">
              <h3 className="text-xl mb-4">Similar homes</h3>
              <div className="flex gap-3 overflow-x-auto">
                {mockProperties.slice(0, 3).map((p) => (
                  <div key={p.id} className="min-w-[200px] border border-gray-200 rounded-xl p-3">
                    <div className="w-full aspect-video bg-gray-200 rounded-lg mb-2" />
                    <div className="text-sm mb-1">{p.price}</div>
                    <div className="text-xs text-gray-600">{p.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Fixed bottom CTA */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-6 pb-8">
          <div className="flex gap-3">
            <button 
              onClick={() => setState(prev => ({ ...prev, showContactSheet: true }))}
              className="flex-1 bg-black text-white py-4 rounded-xl"
            >
              Contact Agent
            </button>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
}
