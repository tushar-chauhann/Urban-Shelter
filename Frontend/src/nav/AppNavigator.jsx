import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AuthStack from "./AuthStack";
import UserNavigator from "./UserNavigator";

/**
 * AppNavigator — Root navigation controller.
 * Decides: AuthStack (not logged in) or Main App (logged in).
 */
export default function AppNavigator() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem("userToken");
            setIsLoggedIn(false);
        } catch (error) {
            console.error("Logout error:", error);
            setIsLoggedIn(false);
        }
    };

    // Not logged in → show full auth flow (Splash → Onboarding → Login/Register)
    if (!isLoggedIn) {
        return <AuthStack onAuthComplete={() => setIsLoggedIn(true)} />;
    }

    // Logged in → User App
    return <UserNavigator onLogout={handleLogout} />;
}
