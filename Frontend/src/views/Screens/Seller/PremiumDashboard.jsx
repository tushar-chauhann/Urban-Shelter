import React, { useContext } from "react";
import { View, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { useSelector } from "react-redux";
import { selectUser } from "../../../store/slices/userSlice";
import SellerNavbar from "../../../components/Seller/Dashboard/SellerNavbar";
import SellerDashboard from "../../../components/Seller/Dashboard/SellerDashboard";
import { ThemeContext } from "../../../context/ThemeContext";

/**
 * PremiumDashboard — Container for the seller dashboard screen.
 * Sidebar is managed by SellerNavigator (parent) at a higher level.
 */
export default function PremiumDashboard({ onAddListing, onNavigate, onMenuPress, onProfilePress }) {
    const insets = useSafeAreaInsets();
    const { user } = useSelector(selectUser);
    const { isDarkMode, theme } = useContext(ThemeContext);

    const handleNavigate = (screen) => {
        if (screen === "addListing") {
            onAddListing?.();
        } else {
            onNavigate?.(screen);
        }
    };

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            {/* Sticky Header */}
            <View style={{ paddingTop: insets.top, backgroundColor: theme.background }}>
                <SellerNavbar
                    title="Dashboard"
                    onMenuPress={onMenuPress}
                    onProfilePress={onProfilePress}
                    userInitial={user?.name?.charAt(0) || "J"}
                    theme={theme}
                />
            </View>

            {/* Main Content */}
            <SellerDashboard
                user={user}
                onNavigate={handleNavigate}
                theme={theme}
            />
        </View>
    );
}
