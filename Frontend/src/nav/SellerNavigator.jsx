import React, { useState, useCallback, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, BackHandler, Modal } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import PremiumDashboard from "../views/Screens/Seller/PremiumDashboard";
import SubscriptionScreen from "../views/Screens/Seller/SubscriptionScreen";
import AddListingScreen from "../views/Screens/Seller/AddListingScreen";
import ManageListingsScreen from "../views/Screens/Seller/ManageListingsScreen";
import SellerSettingsScreen from "../components/Seller/Settings/SellerSettingsScreen";
import Sidebar from "../components/Seller/Sidebar/Sidebar";
import SellerNavbar from "../components/Seller/Dashboard/SellerNavbar";
import SellerPerformanceScreen from "../components/Seller/Performance/Performance";
import SellerGrowthScreen from "../components/Seller/Sidebar/GrowthScreen";
import SellerReportScreen from "../components/Seller/Sidebar/Report";
import PlanScreen from "../views/Screens/Seller/PlanScreen";
import SellerWallet from "../components/Seller/Sidebar/Wallet";
import HelpCenter from "../components/Seller/Sidebar/HelpCenter";
import LiveChat from "../components/Seller/Sidebar/LiveChat";
import SellerVerificationScreen from "../components/Seller/Verification/Verification";
import { selectUser, setSubscriptionStatus } from "../store/slices/userSlice";
import { FONTS } from "../components/Common/Fonts/FontConfig";
import useResponsiveScale from "../hooks/useResponsiveScale";
import { ThemeContext } from "../context/ThemeContext";

// ── Placeholder for unimplemented screens ────────────────────────────────────
const GenericPlaceholder = ({ name, onBack, onMenuPress, onProfilePress, scale, insets, theme }) => (
    <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
        <View style={{ paddingTop: insets.top, backgroundColor: theme.background }}>
            <SellerNavbar
                title={name}
                onMenuPress={onMenuPress}
                onProfilePress={onProfilePress}
                theme={theme}
            />
        </View>
        <View style={tw`flex-1 items-center justify-center p-10`}>
            <Ionicons name="construct-outline" size={scale(64)} color={theme.border} />
            <Text style={{ fontFamily: FONTS.medium, fontSize: scale(18), color: theme.subtext, marginTop: scale(20), textAlign: "center" }}>
                {name} is coming soon
            </Text>
            <Text style={{ fontFamily: FONTS.regular, fontSize: scale(14), color: theme.border, marginTop: scale(8), textAlign: "center" }}>
                We are meticulously crafting this cinematic experience for you.
            </Text>
        </View>
    </View>
);

const PLACEHOLDER_SCREENS = [];

/**
 * SellerNavigator — Handles the Seller mode flow.
 * Sidebar lives at this level so it is accessible from every seller screen.
 */
export default function SellerNavigator({ onExit, onGoHome, onLogout }) {
    const dispatch = useDispatch();
    const { scale } = useResponsiveScale();
    const insets = useSafeAreaInsets();
    const { isSubscribed, user } = useSelector(selectUser);
    const { theme } = useContext(ThemeContext);

    const [screen, setScreen] = useState(isSubscribed ? "dashboard" : "subscription");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleNavigate = useCallback((screenName) => {
        setIsSidebarOpen(false);
        // Small delay to let the sidebar's close animation start before we swap the screen
        setTimeout(() => setScreen(screenName), 100);
    }, []);

    const handleSubscribeSuccess = useCallback(() => {
        dispatch(setSubscriptionStatus(true));
        setScreen("dashboard");
    }, [dispatch]);

    const goBack = useCallback(() => {
        if (screen === "dashboard" || screen === "subscription") {
            onExit();
        } else {
            setScreen("dashboard");
        }
    }, [screen, onExit]);

    const handleAddListing = useCallback(() => {
        setScreen("addListing");
    }, []);

    useEffect(() => {
        const backAction = () => {
            goBack();
            return true;
        };
        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
        return () => backHandler.remove();
    }, [goBack]);

    const screenLabel = screen.charAt(0).toUpperCase() + screen.slice(1).replace(/([A-Z])/g, " $1");

    return (
        <View style={tw`flex-1`}>
            {screen === "subscription" && (
                <SubscriptionScreen
                    onSubscribeSuccess={handleSubscribeSuccess}
                    onBack={onGoHome || onExit}
                />
            )}

            {screen === "dashboard" && (
                <PremiumDashboard
                    onExit={onGoHome || onExit}
                    onLogout={onLogout}
                    onAddListing={handleAddListing}
                    onNavigate={handleNavigate}
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onProfilePress={() => handleNavigate("settings")}
                />
            )}

            {screen === "listings" && (
                <ManageListingsScreen
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onAddListing={handleAddListing}
                    onProfilePress={() => handleNavigate("settings")}
                />
            )}

            {screen === "addListing" && (
                <AddListingScreen onBack={goBack} />
            )}

            {screen === "settings" && (
                <SellerSettingsScreen
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onBack={goBack}
                />
            )}

            {screen === "performance" && (
                <SellerPerformanceScreen
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onProfilePress={() => handleNavigate("settings")}
                    onBack={goBack}
                />
            )}

            {screen === "growth" && (
                <SellerGrowthScreen
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onProfilePress={() => handleNavigate("settings")}
                />
            )}

            {screen === "reports" && (
                <SellerReportScreen
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onProfilePress={() => handleNavigate("settings")}
                />
            )}

            {screen === "plan" && (
                <PlanScreen
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onProfilePress={() => handleNavigate("settings")}
                />
            )}

            {screen === "wallet" && (
                <SellerWallet
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onProfilePress={() => handleNavigate("settings")}
                />
            )}

            {screen === "helpCenter" && (
                <HelpCenter
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onProfilePress={() => handleNavigate("settings")}
                    onContactSupport={() => handleNavigate("liveChat")}
                    onNavigate={handleNavigate}
                />
            )}

            {screen === "liveChat" && (
                <LiveChat
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onProfilePress={() => handleNavigate("settings")}
                />
            )}

            {screen === "verification" && (
                <SellerVerificationScreen
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onProfilePress={() => handleNavigate("settings")}
                    onBack={goBack}
                />
            )}

            {PLACEHOLDER_SCREENS.includes(screen) && (
                <GenericPlaceholder
                    name={screenLabel}
                    onBack={goBack}
                    onMenuPress={() => setIsSidebarOpen(true)}
                    onProfilePress={() => handleNavigate("settings")}
                    scale={scale}
                    insets={insets}
                    theme={theme}
                />
            )}

            {/* Global Sidebar in a Modal — overlays all seller screens correctly */}
            {screen !== "subscription" && screen !== "addListing" && (
                <Modal
                    visible={isSidebarOpen}
                    transparent
                    animationType="none"
                    onRequestClose={() => setIsSidebarOpen(false)}
                    statusBarTranslucent
                >
                    <Sidebar
                        isOpen={isSidebarOpen}
                        onClose={() => setIsSidebarOpen(false)}
                        activeScreen={screen}
                        onExit={onGoHome || onExit}
                        onLogout={onLogout}
                        onNavigate={handleNavigate}
                    />
                </Modal>
            )}
        </View>
    );
}
