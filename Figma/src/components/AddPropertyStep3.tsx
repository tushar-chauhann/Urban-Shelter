import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { ArrowLeft, Save, Check, Waves, Dumbbell, Flower2, ShieldCheck, Car, Compass, Wifi, Users, Battery, Droplets, Phone, ArrowUpFromLine } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen) => void;
  goBack: () => void;
}

const VIEW_OPTIONS = [
  'City Skyline', 'Sea View', 'Garden / Park', 'Pool View',
  'Main Road', 'Clubhouse', 'Hill View', 'Open Green'
];

const LUXURIES_OPTIONS = [
  { id: 'Pool', icon: Waves, label: 'Pool' },
  { id: 'Gym', icon: Dumbbell, label: 'Gym' },
  { id: 'Garden', icon: Flower2, label: 'Garden' },
  { id: 'Security', icon: ShieldCheck, label: 'Security' },
  { id: 'Parking', icon: Car, label: 'Parking' },
  { id: 'Vaastu', icon: Compass, label: 'Vaastu' },
  { id: 'Fiber', icon: Wifi, label: 'Fiber' },
  { id: 'Club', icon: Users, label: 'Club' },
  { id: 'Backup', icon: Battery, label: 'Backup' },
  { id: 'Water', icon: Droplets, label: '24/7 Water' },
  { id: 'Intercom', icon: Phone, label: 'Intercom' },
  { id: 'Lift', icon: ArrowUpFromLine, label: 'Lift' },
];

export default function AddPropertyStep3({ navigate, goBack }: ScreenProps) {
  const [formData, setFormData] = useState({
    description: '',
    amenities: [] as string[],
    views: [] as string[],
    luxuries: [] as string[],
    contact: {
      name: '',
      phone: '',
      website: '',
      instagram: '',
      linkedin: '',
      saveSignature: true
    }
  });
  
  const [showDraftSaved, setShowDraftSaved] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  // Persistence
  useEffect(() => {
    const saved = localStorage.getItem('property_soul_draft');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error('Failed to load soul draft');
      }
    }
  }, []);

  const saveDraft = () => {
    localStorage.setItem('property_soul_draft', JSON.stringify(formData));
    setShowDraftSaved(true);
    setTimeout(() => setShowDraftSaved(false), 2000);
  };

  const toggleView = (view: string) => {
    setFormData(prev => {
      const current = prev.views || [];
      const exists = current.includes(view);
      return {
        ...prev,
        views: exists 
          ? current.filter(v => v !== view)
          : [...current, view]
      };
    });
  };

  const toggleLuxury = (luxuryId: string) => {
    setFormData(prev => {
      const current = prev.luxuries || [];
      const exists = current.includes(luxuryId);
      return {
        ...prev,
        luxuries: exists 
          ? current.filter(l => l !== luxuryId)
          : [...current, luxuryId]
      };
    });
  };

  const handleContactChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      contact: {
        ...prev.contact,
        [field]: value
      }
    }));
  };

  const useSavedProfile = () => {
    // Mock saved profile
    setFormData(prev => ({
      ...prev,
      contact: {
        ...prev.contact,
        name: 'Arjun Mehta',
        phone: '+91 98765 43210',
        website: 'www.arjunrealty.com',
        instagram: '@arjun.spaces',
        linkedin: 'linkedin.com/in/arjunmehta'
      }
    }));
  };

  const handlePublish = () => {
    setIsPublishing(true);
    // Mock publishing delay
    setTimeout(() => {
        setIsPublishing(false);
        // Reset all drafts
        localStorage.removeItem('property_draft');
        localStorage.removeItem('property_essence_draft');
        localStorage.removeItem('property_soul_draft');
        alert('Property Published Successfully!');
        navigate('dashboard'); 
    }, 2000);
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white overflow-y-auto">
        {/* Sticky Header with Progress */}
        <div className="px-6 pt-14 pb-6 border-b border-gray-100 bg-white sticky top-0 z-20 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-center mb-5">
            <button onClick={() => navigate('add-property-2')} className="p-2 -ml-2 hover:bg-gray-50 transition-colors rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={saveDraft}
              className={`flex items-center gap-2 text-[9px] font-bold tracking-[0.2em] uppercase transition-all ${
                showDraftSaved ? 'text-[#00A859]' : 'text-gray-400 hover:text-black'
              }`}
            >
              {showDraftSaved ? (
                 <Check className="w-3 h-3" />
              ) : (
                 <Save className="w-3 h-3" />
              )}
              {showDraftSaved ? 'Autosaved' : 'Save Draft'}
            </button>
          </div>
          
          <div className="mb-4">
            <h1 className="text-2xl text-black" style={{ fontFamily: "'Libre Baskerville', serif" }}>The Soul</h1>
          </div>
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-between w-full text-[9px] font-bold tracking-[0.15em] uppercase text-gray-300 select-none">
             <button 
                onClick={() => navigate('add-property-1')}
                className="flex items-center gap-1 transition-colors hover:text-black focus:outline-none"
             >
                <span>●</span>
                <span>Foundation</span>
             </button>
             <span className="text-gray-200">→</span>
             <button 
                onClick={() => navigate('add-property-2')}
                className="flex items-center gap-1 transition-colors hover:text-black focus:outline-none"
             >
                <span>●</span>
                <span>Essence</span>
             </button>
             <span className="text-gray-200">→</span>
             <div className="flex items-center gap-1 text-[#00A859] transition-colors cursor-default">
                <span>●</span>
                <span>Soul</span>
             </div>
          </div>
        </div>

        <div className="flex-1 px-6 py-6 space-y-10 pb-32">
          
          {/* Section 1: The Story (Description) */}
          <div className="space-y-4">
            <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>The Story (Description)</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the cinematic views, the morning light, and the lifestyle this home offers..."
              className="w-full h-40 p-4 border border-gray-100 rounded-xl text-[12px] leading-relaxed focus:border-black focus:outline-none focus:ring-1 focus:ring-black/5 resize-none placeholder:text-gray-300 bg-white shadow-sm transition-all"
              style={{ fontFamily: "'Libre Baskerville', serif" }}
            />
          </div>

          {/* Section 2: The Horizon (Views) */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>The Horizon (Views)</label>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {VIEW_OPTIONS.map((view) => {
                const isSelected = formData.views?.includes(view);
                return (
                  <button
                    key={view}
                    onClick={() => toggleView(view)}
                    className={`h-16 rounded-xl border flex items-center justify-center text-[10px] font-bold tracking-[0.1em] uppercase transition-all ${
                      isSelected
                        ? 'bg-gray-900 text-white border-gray-900 shadow-md'
                        : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300'
                    }`}
                  >
                    {view}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: The Luxuries & Utilities */}
          <div className="space-y-4 pt-6 border-t border-gray-100">
             <div className="flex justify-between items-center">
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>The Luxuries & Utilities</label>
                <span className="text-[9px] text-gray-400">Select all that apply</span>
             </div>

             <div className="grid grid-cols-3 gap-3">
                {LUXURIES_OPTIONS.map((luxury) => {
                   const isSelected = formData.luxuries?.includes(luxury.id);
                   return (
                      <button
                         key={luxury.id}
                         onClick={() => toggleLuxury(luxury.id)}
                         className={`aspect-square rounded-xl border flex flex-col items-center justify-center gap-2 transition-all p-2 ${
                            isSelected
                            ? 'bg-gray-50 border-black shadow-sm'
                            : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'
                         }`}
                      >
                         <luxury.icon className={`w-5 h-5 stroke-[1.5px] ${isSelected ? 'text-black' : 'text-gray-300'}`} />
                         <span className={`text-[9px] font-bold uppercase tracking-wider ${isSelected ? 'text-black' : 'text-gray-400'}`}>{luxury.label}</span>
                         {isSelected && <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-black rounded-full" />}
                      </button>
                   );
                })}
             </div>
          </div>

          {/* Section 4: My Signature (Contact) */}
          <div className="space-y-6 pt-6 border-t border-gray-100">
             <div className="flex justify-between items-center">
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>My Signature (Contact)</label>
                <button 
                  onClick={useSavedProfile}
                  className="text-[10px] font-medium text-black underline decoration-gray-300 hover:decoration-black transition-all"
                >
                  Use saved profile
                </button>
             </div>

             <div className="space-y-5">
                <input
                   type="text"
                   value={formData.contact.name}
                   onChange={(e) => handleContactChange('name', e.target.value)}
                   placeholder="Full Name"
                   className="w-full py-3 border-b border-gray-200 text-[14px] font-medium text-black placeholder:text-gray-300 focus:outline-none focus:border-black transition-colors"
                />
                <input
                   type="tel"
                   value={formData.contact.phone}
                   onChange={(e) => handleContactChange('phone', e.target.value)}
                   placeholder="Phone Number"
                   className="w-full py-3 border-b border-gray-200 text-[14px] font-medium text-black placeholder:text-gray-300 focus:outline-none focus:border-black transition-colors"
                />
             </div>
          </div>

          {/* Section 5: Digital Presence (Optional) */}
          <div className="space-y-6 pt-6 border-t border-gray-100">
             <div className="flex justify-between items-center">
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Digital Presence (Optional)</label>
             </div>

             <div className="space-y-5">
                <input
                   type="url"
                   value={formData.contact.website}
                   onChange={(e) => handleContactChange('website', e.target.value)}
                   placeholder="Website (e.g. www.studio.com)"
                   className="w-full py-3 border-b border-gray-200 text-[14px] font-medium text-black placeholder:text-gray-300 focus:outline-none focus:border-black transition-colors"
                />
                <input
                   type="text"
                   value={formData.contact.instagram}
                   onChange={(e) => handleContactChange('instagram', e.target.value)}
                   placeholder="Instagram Handle (e.g. @urban.living)"
                   className="w-full py-3 border-b border-gray-200 text-[14px] font-medium text-black placeholder:text-gray-300 focus:outline-none focus:border-black transition-colors"
                />
                <input
                   type="url"
                   value={formData.contact.linkedin}
                   onChange={(e) => handleContactChange('linkedin', e.target.value)}
                   placeholder="LinkedIn Profile URL"
                   className="w-full py-3 border-b border-gray-200 text-[14px] font-medium text-black placeholder:text-gray-300 focus:outline-none focus:border-black transition-colors"
                />
             </div>

             {/* Remember Signature */}
             <div className="flex items-center gap-3 pt-4">
                <button
                   onClick={() => handleContactChange('saveSignature', !formData.contact.saveSignature)}
                   className={`w-5 h-5 border rounded flex items-center justify-center transition-colors ${
                      formData.contact.saveSignature 
                      ? 'bg-black border-black text-white' 
                      : 'border-gray-300 text-transparent hover:border-black'
                   }`}
                >
                   <Check className="w-3 h-3" />
                </button>
                <span className="text-[11px] text-gray-500 font-medium">Remember my signature for later</span>
             </div>
          </div>

        </div>

        {/* Sticky Bottom Bar */}
        <div className="px-6 pb-8 border-t border-gray-100 pt-6 bg-white sticky bottom-0 z-30">
          <div className="flex gap-4">
             <button
                onClick={() => navigate('add-property-2')}
                className="px-8 py-5 border border-gray-200 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-gray-50 transition-colors"
                disabled={isPublishing}
             >
                Back
             </button>
             <button
                onClick={() => { console.log('Preview clicked'); }}
                className="px-8 py-5 border border-gray-200 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-gray-50 transition-colors"
                disabled={isPublishing}
             >
                Preview
             </button>
             <button
                onClick={handlePublish}
                disabled={isPublishing}
                className="flex-1 bg-[#00A859] text-white py-5 text-[10px] font-bold tracking-[0.2em] uppercase active:bg-[#008f4c] transition-colors shadow-lg flex items-center justify-center gap-2"
             >
                {isPublishing ? (
                    <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                    <>
                        <Check className="w-4 h-4" />
                        Publish
                    </>
                )}
             </button>
          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
}