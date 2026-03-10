import React, { useState, useCallback, useEffect } from "react";
import { View, BackHandler } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import HomeScreen from "../views/Screens/User/HomeScreen";
import WishlistScreen from "../views/Screens/User/WishlistScreen";
import ProfileScreen from "../views/Screens/User/ProfileScreen";
import MapScreen from "../views/Screens/User/MapScreen";
import ShareYourHomeScreen from "../views/Screens/User/ShareYourHomeScreen";
import FoundationScreen from "../components/User/shareForm/FoundationScreen";
import EssenceScreen from "../components/User/shareForm/EssenceScreen";
import SoulScreen from "../components/User/shareForm/SoulScreen";
import AddListingScreen from "../views/Screens/Seller/AddListingScreen";
import BottomTabBar from "../components/Common/BottomTabBar";
import PropertyListSheet from "../components/User/Map/PropertyListSheet";
import SearchFilterScreen from "../components/User/Filter/SearchFilterScreen";
import { useHomeLogic } from "../hooks/useHomeLogic";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import useResponsiveScale from "../hooks/useResponsiveScale";

export default function UserTabs({ navigate, onLogout, activeTab, setActiveTab }) {
    const [navbarBottom, setNavbarBottom] = useState(0);
    const [filterVisible, setFilterVisible] = useState(false);
    const [listingFlowStarted, setListingFlowStarted] = useState(false);
    const [listingStep, setListingStep] = useState("select"); // 'select' | 'foundation'
    const { theme } = useContext(ThemeContext);
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();

    const handleTabChange = useCallback((tab) => {
        setActiveTab(tab);
    }, [setActiveTab]);

    const {
        sections,
        loading,
        handleThumbnailPress,
    } = useHomeLogic(navigate);

    const currentProperties = sections && sections.length > 0 ? sections[0].properties : [];

    // Tab bar height (from BottomTabBar.jsx)
    const tabBarHeight = verticalScale(8) + scale(48) + Math.max(insets.bottom, verticalScale(16));

    // Hardware back button handler for listing flow steps
    useEffect(() => {
        const backAction = () => {
            // Handle listing flow: soul → essence → foundation → select
            if (activeTab === "post") {
                if (listingStep === "soul") {
                    setListingStep("essence");
                    return true;
                }
                if (listingStep === "essence") {
                    setListingStep("foundation");
                    return true;
                }
                if (listingStep === "foundation") {
                    setListingStep("select");
                    return true;
                }
            }
            // Handle filter overlay
            if (filterVisible) {
                setFilterVisible(false);
                return true;
            }
            return false; // Let parent (UserNavigator) handle it
        };

        const backHandler = BackHandler.addEventListener(
            "hardwareBackPress",
            backAction
        );

        return () => backHandler.remove();
    }, [activeTab, listingStep, filterVisible]);

    const renderScreen = () => {
        switch (activeTab) {
            case "home":
                return <HomeScreen navigate={navigate} />;
            case "wishlist":
                return <WishlistScreen navigate={navigate} />;
            case "discover":
                return (
                    <MapScreen
                        navigate={navigate}
                        onNavbarLayout={(bottom) => setNavbarBottom(bottom)}
                    />
                );
            case "post":
                if (listingStep === "foundation") {
                    return (
                        <FoundationScreen
                            onBack={() => setListingStep("select")}
                            onPreview={() => console.log("Preview pressed")}
                            onNext={() => setListingStep("essence")}
                        />
                    );
                }
                if (listingStep === "essence") {
                    return (
                        <EssenceScreen
                            onBack={() => setListingStep("foundation")}
                            onPreview={() => console.log("Preview pressed")}
                            onNext={() => setListingStep("soul")}
                        />
                    );
                }
                if (listingStep === "soul") {
                    return (
                        <SoulScreen
                            onBack={() => setListingStep("essence")}
                            onPreview={() => console.log("Preview pressed")}
                            onPublish={() => console.log("Publish pressed")}
                        />
                    );
                }
                return (
                    <ShareYourHomeScreen
                        onStartFastTrack={() => setListingStep("foundation")}
                        onStartCompleteStory={() => setListingStep("foundation")}
                    />
                );
            case "profile":
                return <ProfileScreen navigate={navigate} onLogout={onLogout} />;
            default:
                return <HomeScreen navigate={navigate} />;
        }
    };

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            {renderScreen()}

            {activeTab === "discover" && (
                <PropertyListSheet
                    visible={!loading}
                    properties={currentProperties}
                    onPropertyPress={handleThumbnailPress}
                    theme={theme}
                    tabBarHeight={tabBarHeight}
                    navbarBottom={navbarBottom}
                    onFilterPress={() => setFilterVisible(true)}
                    onSavePress={() => handleTabChange("wishlist")}
                />
            )}

            {/* Hide tab bar when inside the listing flow */}
            {!(activeTab === "post" && (listingStep === "foundation" || listingStep === "essence" || listingStep === "soul")) && (
                <BottomTabBar activeTab={activeTab} onTabChange={handleTabChange} />
            )}

            {/* SearchFilterScreen as modal overlay — triggered from Map Sheet FILTER button */}
            <SearchFilterScreen
                visible={filterVisible}
                onClose={() => setFilterVisible(false)}
            />
        </View>
    );
}
