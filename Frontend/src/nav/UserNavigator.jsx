import React, { useState, useCallback, useEffect, useContext } from "react";
import { View, BackHandler } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { ThemeContext } from "../context/ThemeContext";
import useResponsiveScale from "../hooks/useResponsiveScale";
import UserTabs from "./UserTabs";
import ViewAllScreen from "../components/User/Home/ViewAllScreen";
import PropertyReelScreen from "../components/User/PropertyDetail/PropertyReelScreen";
import PropertyFullDetails from "../components/User/PropertyDetail/PropertyFullDetails";
import PropertyStandardDetails from "../components/User/PropertyDetail/PropertyStandardDetails";
import AccountSettings from "../components/User/Profile/AccountSettings";
import EditProfile from "../components/User/Profile/EditProfile";
import ShareYourHomeScreen from "../views/Screens/User/ShareYourHomeScreen";
import WishlistScreen from "../views/Screens/User/WishlistScreen";
import CoWorker from "../components/User/Profile/CoWorker";
import CoWorkerProgram from "../components/User/Profile/CoWorkerProgram";
import HelpSupport from "../components/User/Profile/HelpSupport";
import SellerNavigator from "./SellerNavigator";
import AddListingScreen from "../views/Screens/Seller/AddListingScreen";

/**
 * UserNavigator — Sub-screen navigation layer with STACK-BASED history.
 * Renders UserTabs (bottom tab bar) by default.
 * Pushes sub-screens onto a stack; back button pops to the previous screen.
 *
 * Navigation stack: [] = tabs visible, [A] = screen A on top,
 *                   [A, B] = screen B on top (back goes to A).
 */
export default function UserNavigator({ onLogout }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme } = useContext(ThemeContext);

    // Navigation stack — array of { name, params } objects
    const [screenStack, setScreenStack] = useState([]);
    const [activeTab, setActiveTab] = useState("home");

    // Push a new screen onto the stack
    const navigate = useCallback((screenName, params = {}) => {
        setScreenStack(prev => [...prev, { name: screenName, params }]);
    }, []);

    // Pop the top screen; if targetTab is provided, clear stack to show tabs
    const goBack = useCallback((targetTab = null) => {
        if (targetTab) {
            setScreenStack([]);
            setActiveTab(targetTab);
        } else {
            setScreenStack(prev => (prev.length > 1 ? prev.slice(0, -1) : []));
        }
    }, []);

    // Hardware / device back button handler
    useEffect(() => {
        const backAction = () => {
            if (screenStack.length > 0) {
                goBack();
                return true; // We handled it — don't exit the app
            }
            return false; // Nothing on stack — let default behaviour (exit) happen
        };

        const backHandler = BackHandler.addEventListener(
            "hardwareBackPress",
            backAction
        );

        return () => backHandler.remove();
    }, [screenStack, goBack]);

    // The currently active sub-screen is the last item in the stack
    const activeScreen = screenStack.length > 0
        ? screenStack[screenStack.length - 1]
        : null;

    const tabBarHeight = verticalScale(8) + scale(48) + Math.max(insets.bottom, verticalScale(16));
    const showTabs = activeScreen && ["shareYourHome", "wishlist"].includes(activeScreen.name);

    return (
        <View style={tw`flex-1`}>
            {/* Base layer: Tab Navigation (always mounted to preserve state) */}
            <UserTabs
                navigate={navigate}
                onLogout={onLogout}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />

            {/* Overlay layer: Sub-screens (rendered from stack) */}
            {activeScreen && (
                <View style={[
                    tw`absolute top-0 left-0 right-0`,
                    {
                        zIndex: 10,
                        backgroundColor: theme.background,
                        bottom: showTabs ? tabBarHeight : 0
                    }
                ]}>
                    {activeScreen.name === "viewAll" && (
                        <ViewAllScreen
                            section={activeScreen.params.section}
                            category={activeScreen.params.category}
                            onBack={goBack}
                            navigate={navigate}
                        />
                    )}

                    {activeScreen.name === "propertyDetail" && (
                        <PropertyReelScreen
                            property={activeScreen.params.property}
                            onBack={goBack}
                        />
                    )}
                    {activeScreen.name === "propertyFullDetails" && (
                        <PropertyStandardDetails
                            property={activeScreen.params.property}
                            onBack={goBack}
                        />
                    )}
                    {activeScreen.name === "accountSettings" && (
                        <AccountSettings onBack={goBack} />
                    )}
                    {activeScreen.name === "editProfile" && (
                        <EditProfile onBack={goBack} />
                    )}
                    {activeScreen.name === "shareYourHome" && (
                        <ShareYourHomeScreen onBack={goBack} />
                    )}
                    {activeScreen.name === "wishlist" && (
                        <WishlistScreen onBack={goBack} navigate={navigate} />
                    )}
                    {activeScreen.name === "coWorker" && (
                        <CoWorker onBack={goBack} />
                    )}
                    {activeScreen.name === "coWorkerProgram" && (
                        <CoWorkerProgram onBack={goBack} navigate={navigate} />
                    )}
                    {activeScreen.name === "helpSupport" && (
                        <HelpSupport onBack={goBack} />
                    )}
                    {activeScreen.name === "sellerMode" && (
                        <SellerNavigator
                            onExit={() => goBack()}
                            onGoHome={() => goBack("home")}
                            onLogout={onLogout}
                            navigate={navigate}
                            params={activeScreen.params}
                        />
                    )}
                    {activeScreen.name === "addListing" && (
                        <AddListingScreen onBack={goBack} />
                    )}
                </View>
            )}
        </View>
    );
}