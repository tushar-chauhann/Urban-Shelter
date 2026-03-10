import { X, Phone, Send } from 'lucide-react';

interface ContactBottomSheetProps {
  onClose: () => void;
}

export default function ContactBottomSheet({ onClose }: ContactBottomSheetProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-[390px] bg-white rounded-t-3xl p-6 pb-8">
        <button onClick={onClose} className="absolute top-4 right-4">
          <X className="w-6 h-6" />
        </button>

        <h3 className="text-2xl mb-6">Contact agent</h3>

        <div className="space-y-3">
          <button className="w-full flex items-center justify-center gap-3 py-4 bg-black text-white rounded-xl">
            <Phone className="w-5 h-5" />
            Call
          </button>

          <button className="w-full flex items-center justify-center gap-3 py-4 border border-gray-300 rounded-xl">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 0C4.48 0 0 4.48 0 10c0 5.52 4.48 10 10 10 5.52 0 10-4.48 10-10 0-5.52-4.48-10-10-10zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
            </svg>
            WhatsApp
          </button>

          <div className="relative">
            <input
              type="text"
              placeholder="Type a quick message"
              className="w-full px-4 py-4 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:border-black"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
