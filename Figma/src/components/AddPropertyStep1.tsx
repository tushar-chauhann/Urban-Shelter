import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { ArrowLeft, AlertCircle, Save, Upload, Plus, Trash2, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen) => void;
  goBack: () => void;
}

interface RoomDimension {
  id: string;
  name: string;
  size: string;
}

interface LayoutDetail {
  floorPlan: string | null;
  dimensions: RoomDimension[];
}

export default function AddPropertyStep1({ navigate, goBack }: ScreenProps) {
  const [formData, setFormData] = useState({
    name: '',
    reraId: '',
    intent: 'sell',
    type: 'Apartment',
    price: '',
    selectedBhks: [] as string[], // Changed from single 'bhk' to array
    layoutDetails: {} as Record<string, LayoutDetail>, // Store details per BHK
    bathrooms: '2', // Default fallback
    area: '',
    possession: 'Ready',
    furnishing: 'Unfurnished',
    city: '',
    locality: '',
    buildingAge: '',
    launchMonths: '',
    possessionTime: '',
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [showDraftSaved, setShowDraftSaved] = useState(false);

  // Temporary state for adding new dimensions
  const [newRoom, setNewRoom] = useState<{ name: string; size: string }>({ name: '', size: '' });
  const [activeBhkForRoom, setActiveBhkForRoom] = useState<string | null>(null);

  // Persistence: Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('property_draft');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migration for old single BHK format
        if (parsed.bhk && !parsed.selectedBhks) {
           parsed.selectedBhks = [parsed.bhk];
           parsed.layoutDetails = {};
        }
        setFormData(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error('Failed to load draft');
      }
    }
  }, []);

  // Persistence: Save to local storage
  const saveDraft = () => {
    localStorage.setItem('property_draft', JSON.stringify(formData));
    setShowDraftSaved(true);
    setTimeout(() => setShowDraftSaved(false), 2000);
  };

  const toggleBhk = (bhk: string) => {
    setFormData(prev => {
      const current = prev.selectedBhks || [];
      const exists = current.includes(bhk);
      let newBhks;
      
      if (exists) {
        newBhks = current.filter(b => b !== bhk);
      } else {
        newBhks = [...current, bhk].sort();
      }

      // Initialize layout detail if not exists
      const newLayoutDetails = { ...prev.layoutDetails };
      if (!exists && !newLayoutDetails[bhk]) {
        newLayoutDetails[bhk] = { floorPlan: null, dimensions: [] };
      }

      return { ...prev, selectedBhks: newBhks, layoutDetails: newLayoutDetails };
    });
  };

  const addDimension = (bhk: string) => {
    if (!newRoom.name || !newRoom.size) return;

    setFormData(prev => {
      const currentDetails = prev.layoutDetails[bhk] || { floorPlan: null, dimensions: [] };
      const newDimensions = [
        ...currentDetails.dimensions, 
        { id: Math.random().toString(36).substr(2, 9), name: newRoom.name, size: newRoom.size }
      ];
      
      return {
        ...prev,
        layoutDetails: {
          ...prev.layoutDetails,
          [bhk]: { ...currentDetails, dimensions: newDimensions }
        }
      };
    });

    setNewRoom({ name: '', size: '' });
    setActiveBhkForRoom(null);
  };

  const removeDimension = (bhk: string, dimensionId: string) => {
    setFormData(prev => {
      const currentDetails = prev.layoutDetails[bhk];
      if (!currentDetails) return prev;

      return {
        ...prev,
        layoutDetails: {
          ...prev.layoutDetails,
          [bhk]: {
            ...currentDetails,
            dimensions: currentDetails.dimensions.filter(d => d.id !== dimensionId)
          }
        }
      };
    });
  };

  const validateAndNext = () => {
    const newErrors: string[] = [];
    if (!formData.price) newErrors.push('Base Price is required');
    if (formData.selectedBhks.length === 0) newErrors.push('Select at least one BHK configuration');
    
    // Validate possession fields
    if (formData.possession === 'Resale' && !formData.buildingAge) newErrors.push('Building age is required');
    if (formData.possession === 'Upcoming Launch' && !formData.launchMonths) newErrors.push('Launch timeline is required');
    if (formData.possession === 'Under Construction' && !formData.possessionTime) newErrors.push('Possession timeline is required');
    
    if (newErrors.length > 0) {
      setErrors(newErrors);
      const container = document.getElementById('step-1-container');
      if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setErrors([]);
      localStorage.setItem('property_draft', JSON.stringify(formData));
      navigate('add-property-2');
    }
  };

  const commonRooms = ['Living', 'Kitchen', 'Master Bed', 'Bedroom 2', 'Bath', 'Balcony'];

  return (
    <IPhoneFrame>
      <div id="step-1-container" className="h-full flex flex-col bg-white overflow-y-auto">
        {/* Sticky Header with Progress */}
        <div className="px-6 pt-14 pb-6 border-b border-gray-100 bg-white sticky top-0 z-20 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-center mb-5">
            <button onClick={() => navigate('dashboard')} className="p-2 -ml-2 hover:bg-gray-50 transition-colors rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={saveDraft}
              className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 hover:text-black transition-colors"
            >
              <Save className="w-4 h-4" />
              {showDraftSaved ? 'Saved' : 'Save'}
            </button>
          </div>
          
          <div className="mb-4">
            <h1 className="text-2xl text-black" style={{ fontFamily: "'Libre Baskerville', serif" }}>The Foundation</h1>
          </div>
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-between w-full text-[9px] font-bold tracking-[0.15em] uppercase text-gray-300 select-none">
             <div className="flex items-center gap-1 text-[#00A859] transition-colors cursor-default">
                <span>●</span>
                <span>Foundation</span>
             </div>
             <span className="text-gray-200">→</span>
             <button 
                onClick={() => navigate('add-property-2')}
                className="flex items-center gap-1 transition-colors hover:text-black focus:outline-none"
             >
                <span>●</span>
                <span>Essence</span>
             </button>
             <span className="text-gray-200">→</span>
             <button 
                onClick={() => navigate('add-property-3')}
                className="flex items-center gap-1 transition-colors hover:text-black focus:outline-none"
             >
                <span>●</span>
                <span>Soul</span>
             </button>
          </div>
        </div>

        {/* Validation Alert */}
        {errors.length > 0 && (
          <div className="mx-6 mt-4 bg-[#FFF5F5] border border-[#FECACA] p-4 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <AlertCircle className="w-5 h-5 text-[#DC2626] flex-shrink-0" />
            <div>
              <h3 className="text-[11px] font-bold text-[#DC2626] tracking-[0.1em] uppercase mb-1">Attention Needed</h3>
              <ul className="text-[10px] text-[#DC2626]/80 space-y-1">
                {errors.map((error, i) => (
                  <li key={i}>• {error}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="flex-1 px-6 py-6 space-y-10 pb-32">
          
          {/* Property Identity */}
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>Property Identity</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-0 py-2 border-b border-gray-200 focus:border-black focus:outline-none text-[14px] bg-transparent placeholder:text-gray-300 transition-colors"
                placeholder="Name of the Project / Society"
              />
            </div>
            
            <div>
              <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>RERA ID</label>
              <input
                type="text"
                value={formData.reraId}
                onChange={(e) => setFormData({ ...formData, reraId: e.target.value })}
                className="w-full px-0 py-2 border-b border-gray-200 focus:border-black focus:outline-none text-[14px] bg-transparent placeholder:text-gray-300 transition-colors"
                placeholder="Optional"
              />
            </div>
          </div>

          {/* Intent Toggle */}
          <div>
            <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>Intent</label>
            <div className="flex bg-gray-50 p-1 rounded-full w-fit">
              <button 
                onClick={() => setFormData({ ...formData, intent: 'sell', possession: 'Ready' })}
                className={`px-6 py-2 rounded-full text-[10px] font-bold tracking-[0.1em] uppercase transition-all ${
                  formData.intent === 'sell' ? 'bg-black text-white shadow-md' : 'text-gray-400 hover:text-black'
                }`}
              >
                For Sale
              </button>
              <button 
                onClick={() => setFormData({ ...formData, intent: 'rent', possession: 'Ready' })}
                className={`px-6 py-2 rounded-full text-[10px] font-bold tracking-[0.1em] uppercase transition-all ${
                  formData.intent === 'rent' ? 'bg-black text-white shadow-md' : 'text-gray-400 hover:text-black'
                }`}
              >
                For Rent
              </button>
            </div>
          </div>

          {/* Home Type */}
          <div>
             <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>Home Type</label>
             <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-4 border border-gray-100 bg-white text-[12px] uppercase tracking-wider focus:outline-none focus:border-black appearance-none rounded-none"
              >
                <option>Apartment</option>
                <option>Villa</option>
                <option>Studio</option>
                <option>Penthouse</option>
              </select>
          </div>

          {/* Base Price */}
          <div>
            <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {formData.intent === 'rent' ? 'Monthly Rent (₹)' : 'Base Price (₹)'}
            </label>
            <input
              type="tel"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full px-0 py-2 border-b border-gray-200 focus:border-black focus:outline-none text-[24px] font-serif bg-transparent placeholder:text-gray-200 transition-colors"
              placeholder="0"
            />
          </div>

          {/* Living Spaces Selection */}
          <div>
            <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>Living Spaces (Select Multiples)</label>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {['1', '2', '3', '4', '5+'].map((item) => {
                const isSelected = formData.selectedBhks?.includes(item);
                return (
                  <button
                    key={item}
                    onClick={() => toggleBhk(item)}
                    className={`w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full border transition-all text-[12px] font-medium ${
                      isSelected
                      ? 'bg-black border-black text-white shadow-md' 
                      : 'bg-white border-gray-200 text-gray-400 hover:border-gray-400'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            {/* Layout Details Sections */}
            <div className="mt-6 space-y-6">
              {formData.selectedBhks?.sort().map((bhk) => (
                <div key={bhk} className="bg-gray-50 border border-gray-100 p-5 animate-in fade-in slide-in-from-top-2">
                  <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-2">
                    <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-black">{bhk} BHK Layout</h3>
                  </div>

                  {/* Floor Plan Upload */}
                  <div className="mb-6">
                    <label className="block text-[9px] font-bold tracking-[0.1em] text-gray-400 uppercase mb-2">Floor Plan</label>
                    <div className="w-full bg-white border border-dashed border-gray-300 p-4 flex items-center justify-center gap-2 cursor-pointer hover:border-black transition-colors">
                       <Upload className="w-3 h-3 text-gray-400" />
                       <span className="text-[9px] uppercase font-bold text-gray-500">Upload Plan</span>
                    </div>
                  </div>

                  {/* Room Dimensions */}
                  <div>
                    <label className="block text-[9px] font-bold tracking-[0.1em] text-gray-400 uppercase mb-2">Room Dimensions</label>
                    
                    {/* List of added dimensions */}
                    <div className="space-y-2 mb-3">
                      {formData.layoutDetails[bhk]?.dimensions.map((dim) => (
                        <div key={dim.id} className="flex justify-between items-center bg-white p-3 border border-gray-100 shadow-sm">
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold uppercase text-black">{dim.name}</span>
                            <span className="text-[9px] text-gray-400">{dim.size}</span>
                          </div>
                          <button 
                            onClick={() => removeDimension(bhk, dim.id)}
                            className="text-gray-300 hover:text-red-500 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Add new dimension inputs */}
                    {activeBhkForRoom === bhk ? (
                      <div className="bg-white p-3 border border-gray-200 shadow-sm">
                        {/* Quick Add Chips */}
                        <div className="flex gap-2 flex-wrap mb-3">
                          {commonRooms.map(room => (
                            <button
                              key={room}
                              onClick={() => setNewRoom(prev => ({ ...prev, name: room }))}
                              className={`px-2 py-1 text-[8px] font-bold uppercase border rounded-full transition-colors ${
                                newRoom.name === room
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-gray-400 border-gray-200 hover:border-gray-400'
                              }`}
                            >
                              {room}
                            </button>
                          ))}
                        </div>

                        <div className="space-y-3 mb-3">
                          <input
                            type="text"
                            placeholder="Room (e.g. Master)"
                            value={newRoom.name}
                            onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                            className="w-full text-[10px] p-2 border border-gray-100 bg-gray-50 focus:border-black focus:outline-none uppercase"
                          />
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-[8px] font-bold text-gray-400 uppercase mb-1">Length (ft)</label>
                                <input
                                  type="number"
                                  placeholder="0"
                                  value={newRoom.size.split('|')[0] || ''}
                                  onChange={(e) => {
                                    const l = e.target.value;
                                    const w = newRoom.size.split('|')[1] || '';
                                    setNewRoom({ ...newRoom, size: `${l}|${w}` });
                                  }}
                                  className="w-full text-[10px] p-2 border border-gray-100 bg-gray-50 focus:border-black focus:outline-none uppercase"
                                />
                            </div>
                            <div>
                                <label className="block text-[8px] font-bold text-gray-400 uppercase mb-1">Width (ft)</label>
                                <input
                                  type="number"
                                  placeholder="0"
                                  value={newRoom.size.split('|')[1] || ''}
                                  onChange={(e) => {
                                    const w = e.target.value;
                                    const l = newRoom.size.split('|')[0] || '';
                                    setNewRoom({ ...newRoom, size: `${l}|${w}` });
                                  }}
                                  className="w-full text-[10px] p-2 border border-gray-100 bg-gray-50 focus:border-black focus:outline-none uppercase"
                                />
                            </div>
                          </div>
                          
                          {/* Auto-calculated Area Display */}
                          <div className="flex justify-between items-center px-2 py-1 bg-gray-50 border border-dashed border-gray-200">
                             <span className="text-[9px] text-gray-400 uppercase font-bold">Total Area</span>
                             <span className="text-[10px] font-bold text-black">
                                {(() => {
                                   const [l, w] = newRoom.size.split('|');
                                   const area = (parseFloat(l || '0') * parseFloat(w || '0'));
                                   return area ? `${area.toFixed(2)} Sq. Ft.` : '0 Sq. Ft.';
                                })()}
                             </span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button 
                            onClick={() => { setActiveBhkForRoom(null); setNewRoom({ name: '', size: '' }); }}
                            className="flex-1 py-2 text-[9px] font-bold uppercase border border-gray-200 text-gray-500"
                          >
                            Cancel
                          </button>
                          <button 
                            onClick={() => {
                                const [l, w] = newRoom.size.split('|');
                                if (!newRoom.name || !l || !w) return;
                                
                                const area = (parseFloat(l) * parseFloat(w)).toFixed(2);
                                const formattedSize = `${l} x ${w} (${area} Sq. Ft.)`;
                                
                                setFormData(prev => {
                                  const currentDetails = prev.layoutDetails[bhk] || { floorPlan: null, dimensions: [] };
                                  const newDimensions = [
                                    ...currentDetails.dimensions, 
                                    { id: Math.random().toString(36).substr(2, 9), name: newRoom.name, size: formattedSize }
                                  ];
                                  return {
                                    ...prev,
                                    layoutDetails: {
                                      ...prev.layoutDetails,
                                      [bhk]: { ...currentDetails, dimensions: newDimensions }
                                    }
                                  };
                                });
                                setNewRoom({ name: '', size: '' });
                                setActiveBhkForRoom(null);
                            }}
                            className="flex-1 py-2 text-[9px] font-bold uppercase bg-black text-white"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button 
                        onClick={() => setActiveBhkForRoom(bhk)}
                        className="w-full py-3 border border-gray-200 bg-white text-[9px] font-bold tracking-[0.1em] uppercase text-gray-500 hover:border-black hover:text-black transition-all flex items-center justify-center gap-2"
                      >
                        <Plus className="w-3 h-3" />
                        Add Room Dimension
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Possession Status */}
          <div>
            <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>Possession Status</label>
            <div className="grid grid-cols-2 gap-4">
               {(formData.intent === 'rent' 
                  ? ['Ready', 'Available From'] 
                  : ['Ready', 'Under Construction', 'Resale', 'Upcoming Launch']
               ).map((status) => (
                 <button
                    key={status}
                    onClick={() => setFormData({ ...formData, possession: status })}
                    className={`py-4 border text-[10px] font-bold tracking-[0.1em] uppercase transition-all ${
                      formData.possession === status
                      ? 'border-black bg-black/5 text-black'
                      : 'border-gray-100 bg-white text-gray-400 hover:border-gray-300'
                    }`}
                 >
                   {status}
                 </button>
               ))}
            </div>

            {/* Conditional Input for Resale */}
            {formData.possession === 'Resale' && (
               <div className="mt-4 animate-in slide-in-from-top-2 fade-in duration-300">
                  <label className="block text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-2">Age of Building (Years)</label>
                  <input
                    type="number"
                    value={formData.buildingAge}
                    onChange={(e) => setFormData({ ...formData, buildingAge: e.target.value })}
                    className="w-full px-0 py-2 border-b border-gray-200 focus:border-black focus:outline-none text-[14px] bg-transparent placeholder:text-gray-300 transition-colors"
                    placeholder="e.g. 5"
                  />
               </div>
            )}

            {/* Conditional Input for Upcoming Launch */}
            {formData.possession === 'Upcoming Launch' && (
               <div className="mt-4 animate-in slide-in-from-top-2 fade-in duration-300">
                  <label className="block text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-2">Launch in (Months)</label>
                  <input
                    type="number"
                    value={formData.launchMonths}
                    onChange={(e) => setFormData({ ...formData, launchMonths: e.target.value })}
                    className="w-full px-0 py-2 border-b border-gray-200 focus:border-black focus:outline-none text-[14px] bg-transparent placeholder:text-gray-300 transition-colors"
                    placeholder="e.g. 6"
                  />
               </div>
            )}

            {/* Conditional Input for Under Construction or Available From */}
            {(formData.possession === 'Under Construction' || formData.possession === 'Available From') && (
               <div className="mt-4 animate-in slide-in-from-top-2 fade-in duration-300">
                  <label className="block text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-2">
                    {formData.possession === 'Available From' ? 'Available Date' : 'Possession Date'}
                  </label>
                  <input
                    type="date"
                    value={formData.possessionTime}
                    onChange={(e) => setFormData({ ...formData, possessionTime: e.target.value })}
                    className="w-full px-0 py-2 border-b border-gray-200 focus:border-black focus:outline-none text-[14px] bg-transparent text-black placeholder:text-gray-300 transition-colors font-sans uppercase"
                  />
               </div>
            )}
          </div>

          {/* Visual Identity Upload */}
          <div className="space-y-4">
             <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Visual Identity</label>
             
             {/* Main Upload Card */}
             <div className="w-full aspect-video bg-gray-50 border border-dashed border-gray-300 flex flex-col items-center justify-center gap-3 group hover:border-black transition-colors cursor-pointer relative">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm z-10">
                   <Upload className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" />
                </div>
                <div className="text-center z-10">
                   <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-black mb-1">Upload Cinematic Video</p>
                   <p className="text-[9px] text-gray-400 uppercase">Max size 500MB • MP4, MOV</p>
                </div>
             </div>

             {/* Cover Photo Selection */}
             <div className="pt-2">
                <div className="flex justify-between items-center mb-2">
                   <label className="text-[9px] font-bold tracking-[0.1em] text-gray-400 uppercase">Cover Photo</label>
                   <span className="text-[8px] text-gray-400 uppercase tracking-wider">Auto-generated if skipped</span>
                </div>
                
                <div className="w-full h-24 bg-white border border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 hover:border-black transition-colors cursor-pointer">
                   <div className="flex items-center gap-2">
                      <Upload className="w-3 h-3 text-gray-400" />
                      <span className="text-[9px] font-bold tracking-[0.1em] uppercase text-gray-500">Upload Custom Cover</span>
                   </div>
                </div>
             </div>
          </div>

        </div>

        {/* Sticky Bottom Bar */}
        <div className="px-6 pb-8 border-t border-gray-100 pt-6 bg-white sticky bottom-0 z-30">
          <div className="flex gap-4">
             <button
                onClick={goBack}
                className="px-8 py-5 border border-gray-200 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-gray-50 transition-colors"
             >
                Back
             </button>
             <button
                onClick={() => { console.log('Preview clicked'); }}
                className="px-8 py-5 border border-gray-200 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-gray-50 transition-colors"
             >
                Preview
             </button>
             <button
                onClick={validateAndNext}
                className="flex-1 bg-black text-white py-5 text-[10px] font-bold tracking-[0.2em] uppercase active:bg-gray-900 transition-colors shadow-lg"
             >
                Next Step
             </button>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
}