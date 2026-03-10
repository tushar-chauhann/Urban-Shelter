import React, { useState, useRef } from "react";
import { View, Text, TouchableOpacity, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Path, Circle } from "react-native-svg";
import * as Haptics from "expo-haptics";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts";
import useResponsiveScale from "../../../hooks/useResponsiveScale";

import { ThemeContext } from "../../../context/ThemeContext";
import { useContext } from "react";

export default function Navbar({ onLocationPress, onSearchPress, onTabChange, activeTab = "BUY" }) {
    const { scale, verticalScale, containerStyle } = useResponsiveScale();
    const slideAnim = useRef(new Animated.Value(activeTab === "RENT" ? 1 : 0)).current;
    const { theme, isDarkMode } = useContext(ThemeContext);

    // Calculate toggle pill width (measured dynamically via onLayout)
    const toggleContainerPadding = scale(4);
    const [toggleWidth, setToggleWidth] = useState(0);
    const pillWidth = (toggleWidth - toggleContainerPadding * 2) / 2;

    // Trigger animation when activeTab prop changes
    React.useEffect(() => {
        const targetValue = activeTab === "RENT" ? 1 : 0;
        Animated.spring(slideAnim, {
            toValue: targetValue,
            useNativeDriver: true,
            tension: 150,
            friction: 20,
        }).start();
    }, [activeTab]);

    const handleTabPress = (tab) => {
        if (tab !== activeTab) {
            Haptics.selectionAsync();
            if (onTabChange) onTabChange(tab);
        }
    };

    return (
        <View
            style={[
                {
                    borderBottomWidth: 1,
                    borderBottomColor: theme.border,
                    backgroundColor: theme.background,
                    width: '100%',
                    alignItems: 'center'
                },
            ]}
        >
            <View
                style={[
                    tw`flex-row items-center justify-between`,
                    {
                        paddingHorizontal: scale(24),
                        paddingVertical: verticalScale(10),
                    },
                    containerStyle
                ]}
            >
                {/* Location Button */}
                <TouchableOpacity
                    onPress={onLocationPress}
                    activeOpacity={0.7}
                    style={[
                        tw`items-center justify-center`,
                        {
                            width: scale(40),
                            height: scale(40),
                            borderRadius: scale(20),
                            backgroundColor: isDarkMode ? "#111111" : "#000000",
                        },
                    ]}
                >
                    <Svg width={scale(18)} height={scale(18)} viewBox="0 0 24 24" fill="none">
                        <Path
                            d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                            stroke="#ffffff"
                            strokeWidth="1.5"
                            fill="none"
                        />
                        <Circle cx="12" cy="9" r="3" stroke="#ffffff" strokeWidth="1.5" fill="none" />
                    </Svg>
                </TouchableOpacity>

                {/* BUY / RENT Toggle with sliding animation */}
                <View
                    onLayout={(e) => setToggleWidth(e.nativeEvent.layout.width)}
                    style={[
                        tw`flex-row items-center`,
                        {
                            backgroundColor: isDarkMode ? "#2A2A2A" : "#f3f4f6", // Dark mode: Darker gray container
                            borderRadius: scale(9999),
                            padding: toggleContainerPadding,
                        },
                    ]}
                >
                    <View style={tw`flex-row relative`}>
                        {/* Animated sliding pill */}
                        {pillWidth > 0 && (
                            <Animated.View
                                style={[
                                    tw`absolute top-0 bottom-0 rounded-full`, // Removed bg-white
                                    {
                                        backgroundColor: isDarkMode ? "#000000" : "#ffffff", // Dark mode: Black pill
                                        width: pillWidth,
                                        shadowColor: "#000",
                                        shadowOffset: { width: 0, height: 1 },
                                        shadowOpacity: 0.12,
                                        shadowRadius: 3,
                                        elevation: 3,
                                        transform: [
                                            {
                                                translateX: slideAnim.interpolate({
                                                    inputRange: [0, 1],
                                                    outputRange: [0, pillWidth],
                                                }),
                                            },
                                        ],
                                    },
                                ]}
                            />
                        )}

                        <TouchableOpacity
                            onPress={() => handleTabPress("BUY")}
                            activeOpacity={0.8}
                            style={[
                                tw`items-center justify-center z-10`,
                                {
                                    paddingHorizontal: scale(16),
                                    paddingVertical: verticalScale(6),
                                    borderRadius: scale(9999),
                                },
                            ]}
                        >
                            <Text
                                style={{
                                    fontSize: scale(10),
                                    fontFamily: FONTS.bold,
                                    color: activeTab === "BUY"
                                        ? (isDarkMode ? "#ffffff" : "#000000") // Active: White in dark mode
                                        : "#9ca3af",
                                    letterSpacing: scale(1.5),
                                    textTransform: "uppercase",
                                }}
                            >
                                BUY
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => handleTabPress("RENT")}
                            activeOpacity={0.8}
                            style={[
                                tw`items-center justify-center z-10`,
                                {
                                    paddingHorizontal: scale(16),
                                    paddingVertical: verticalScale(7),
                                    borderRadius: scale(9999),
                                },
                            ]}
                        >
                            <Text
                                style={{
                                    fontSize: scale(10),
                                    fontFamily: FONTS.bold,
                                    color: activeTab === "RENT"
                                        ? (isDarkMode ? "#ffffff" : "#000000") // Active: White in dark mode
                                        : "#9ca3af",
                                    letterSpacing: scale(1.5),
                                    textTransform: "uppercase",
                                }}
                            >
                                RENT
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Search Button */}
                <TouchableOpacity
                    onPress={onSearchPress}
                    activeOpacity={0.7}
                    style={[
                        tw`items-center justify-center`,
                        {
                            width: scale(40),
                            height: scale(40),
                            borderRadius: scale(20),
                            backgroundColor: isDarkMode ? "#111111" : "#000000",
                        },
                    ]}
                >
                    <Ionicons name="search" size={scale(18)} color="#ffffff" />
                </TouchableOpacity>
            </View>
        </View>
    );
}
