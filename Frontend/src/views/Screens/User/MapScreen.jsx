import React, { useState, useContext } from "react";
import {
    View,
    Text,
    StatusBar,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import tw from "twrnc";
import { WebView } from "react-native-webview";
import { ThemeContext } from "../../../context/ThemeContext";
import { FONTS } from "../../../components/Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import Navbar from "../../../components/User/Home/Navbar";
import LocationPickerPopup from "../../../components/Common/Popups/LocationPickerPopup";
import SearchFilterScreen from "../../../components/User/Filter/SearchFilterScreen";
import { useHomeLogic } from "../../../hooks/useHomeLogic";

export default function MapScreen({ navigate, onNavbarLayout }) {
    const { scale } = useResponsiveScale();
    const insets = useSafeAreaInsets();
    const { theme, isDarkMode } = useContext(ThemeContext);

    const {
        activeType,
        handleTabChange,
        handleThumbnailPress,
    } = useHomeLogic(navigate);

    const [locationPopupVisible, setLocationPopupVisible] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState("mumbai");
    const [searchVisible, setSearchVisible] = useState(false);

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} />

            {/* Status Bar Spacer */}
            <View style={{ height: insets.top, backgroundColor: theme.background }} />

            {/* Navbar — we measure its bottom edge via onLayout on the wrapper */}
            <View
                style={{ zIndex: 10, backgroundColor: theme.background }}
                onLayout={(e) => {
                    // Absolute Y of navbar bottom = Status Bar height + Navbar height
                    // Subtracting 1px ensures the Property Sheet perfectly overlaps/touches the navbar's bottom border line.
                    const navbarHeight = e.nativeEvent.layout.height;
                    const navbarBottom = insets.top + navbarHeight - 1;
                    onNavbarLayout?.(navbarBottom);
                }}
            >
                <Navbar
                    activeTab={activeType.toUpperCase()}
                    onLocationPress={() => setLocationPopupVisible(true)}
                    onSearchPress={() => setSearchVisible(true)}
                    onTabChange={handleTabChange}
                />
            </View>

            {/* Map fills all remaining space */}
            <View style={tw`flex-1`}>
                {WebView ? (
                    <WebView
                        source={{
                            html: `<!DOCTYPE html>
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
    <style>
        * { margin: 0; padding: 0; }
        #map { width: 100vw; height: 100vh; background: #f0f0f0; }
        /* Hide all Leaflet UI elements including zoom and attribution */
        .leaflet-control-container { display: none !important; }
    </style>
</head>
<body>
    <div id="map"></div>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <script>
        var map = L.map('map', {
            center: [19.0760, 72.8777],
            zoom: 13,
            zoomControl: false,
            attributionControl: false,
            dragging: true
        });
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    </script>
</body>
</html>` }}
                        style={tw`flex-1`}
                        javaScriptEnabled={true}
                        domStorageEnabled={true}
                        startInLoadingState={true}
                        originWhitelist={['*']}
                    />
                ) : (
                    <View style={tw`flex-1 items-center justify-center p-8 bg-gray-100`}>
                        <Ionicons name="map-outline" size={scale(60)} color={theme.subtext} />
                        <Text style={[tw`text-center mt-4`, { fontFamily: FONTS.serif, color: theme.text, fontSize: scale(18) }]}>
                            Interactive Map
                        </Text>
                    </View>
                )}
            </View>

            {/* Location Picker Popup */}
            <LocationPickerPopup
                visible={locationPopupVisible}
                onClose={() => setLocationPopupVisible(false)}
                selectedLocation={selectedLocation}
                onSelectLocation={(id) => {
                    setSelectedLocation(id);
                    setLocationPopupVisible(false);
                }}
            />

            {/* Search Filter Overlay */}
            <SearchFilterScreen
                visible={searchVisible}
                onClose={() => setSearchVisible(false)}
            />
        </View>
    );
}
