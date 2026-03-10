import React, { useContext } from "react";
import { View, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { ThemeContext } from "../../../context/ThemeContext";
import SellerNavbar from "../../../components/Seller/Dashboard/SellerNavbar";
import Listings from "../../../components/Seller/Listings/Listings";

/**
 * ManageListingsScreen — Container for the Seller's "My Residencies" listings.
 * Sidebar is managed by SellerNavigator (parent) at a higher level.
 */
export default function ManageListingsScreen({ onMenuPress, onAddListing, onProfilePress }) {
    const insets = useSafeAreaInsets();
    const { isDarkMode, theme } = useContext(ThemeContext);

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            {/* Sticky Header */}
            <View style={{ paddingTop: insets.top, backgroundColor: theme.background }}>
                <SellerNavbar
                    title="My Listings"
                    onMenuPress={onMenuPress}
                    onProfilePress={onProfilePress}
                    theme={theme}
                />
            </View>

            {/* Main Content */}
            <Listings
                onAddListing={onAddListing}
            />
        </View>
    );
}