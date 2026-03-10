import React, { useState, useEffect } from "react";
import SplashScreen from "../views/Screens/Splash/SplashScreen";
import OnboardingScreen from "../views/Onboarding/OnboardingScreen";
import LoginScreen from "../views/Auth/LoginScreen";

/**
 * AuthStack — manages all pre-auth navigation:
 * Calls onAuthComplete() when user successfully logs in.
 */
export default function AuthStack({ onAuthComplete }) {
    const [isLoading, setIsLoading] = useState(true);
    const [showOnboarding, setShowOnboarding] = useState(true);

    useEffect(() => {
        // Show splash for 2 seconds
        setTimeout(() => setIsLoading(false), 2000);
    }, []);

    // 1. Splash
    if (isLoading) return <SplashScreen />;

    // 2. Onboarding
    if (showOnboarding) {
        return <OnboardingScreen onFinish={() => setShowOnboarding(false)} />;
    }

    // 3. Auth Screens
    return (
        <LoginScreen
            onLogin={onAuthComplete}
            onBack={() => setShowOnboarding(true)}
        />
    );
}