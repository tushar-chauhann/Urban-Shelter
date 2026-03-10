import React, { useState } from 'react';
import { PartnerPortalSidebar } from './PartnerPortalSidebar';
import { PartnerPortalLanding } from './PartnerPortalLanding';

interface PartnerPortalContainerProps {
  navigate: (screen: string) => void;
  onLogout: () => void;
}

export function PartnerPortalContainer({ navigate, onLogout }: PartnerPortalContainerProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
    return <PartnerPortalSidebar navigate={navigate} onLogout={onLogout} />;
  }

  return <PartnerPortalLanding onLogin={() => setIsLoggedIn(true)} />;
}