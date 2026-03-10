import React, { useContext } from "react";
import { View, TouchableOpacity, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Circle, Line } from "react-native-svg";
import * as Haptics from "expo-haptics";
import tw from "twrnc";
import useResponsiveScale from "../../hooks/useResponsiveScale";
import { ThemeContext } from "../../context/ThemeContext";

const HomeIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1V9.5z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

const HeartIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

const GlobeIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5" />
        <Path
            d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

const PlusIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Line x1="12" y1="5" x2="12" y2="19" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <Line x1="5" y1="12" x2="19" y2="12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
);

const ProfileIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.5" />
        <Path
            d="M20 21c0-3.31-3.58-6-8-6s-8 2.69-8 6"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
        />
    </Svg>
);

const TABS = [
    { id: "home", icon: HomeIcon, label: "Home" },
    { id: "wishlist", icon: HeartIcon, label: "Wishlist" },
    { id: "discover", icon: GlobeIcon, label: "Discover" },
    { id: "post", icon: PlusIcon, label: "Post" },
    { id: "profile", icon: ProfileIcon, label: "Profile" },
];

export default function BottomTabBar({ activeTab, onTabChange }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme } = useContext(ThemeContext);

    return (
        <View
            style={[
                tw`absolute bottom-0 left-0 right-0`,
                {
                    backgroundColor: theme.background,
                    borderTopWidth: 1,
                    borderTopColor: theme.border,
                    borderTopLeftRadius: scale(32),
                    borderTopRightRadius: scale(32),
                    paddingTop: verticalScale(8),
                    paddingBottom: Math.max(insets.bottom, verticalScale(16)),
                    paddingHorizontal: scale(16),
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: -4 },
                    shadowOpacity: 0.35,
                    shadowRadius: -20,
                    elevation: 20,
                },
            ]}
        >
            <View style={tw`flex-row items-center justify-around`}>
                {TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    const IconComponent = tab.icon;
                    const iconColor = isActive ? theme.text : theme.subtext; // Dynamic icon color

                    return (
                        <TouchableOpacity
                            key={tab.id}
                            onPress={() => {
                                Haptics.selectionAsync();
                                onTabChange(tab.id);
                            }}
                            activeOpacity={0.7}
                            style={[
                                tw`items-center justify-center`,
                                {
                                    minWidth: scale(48),
                                    minHeight: scale(48),
                                    borderRadius: scale(12),
                                },
                            ]}
                        >
                            <IconComponent
                                size={scale(24)}
                                color={iconColor}
                            />
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}
