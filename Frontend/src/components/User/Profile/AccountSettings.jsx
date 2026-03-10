import React, { useState, useContext, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, Animated, BackHandler, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import Svg, { Path } from "react-native-svg";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";

// ── Icons ──
const ArrowLeftIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M19 12H5" />
        <Path d="M12 19l-7-7 7-7" />
    </Svg>
);

const CustomSwitch = ({ value, onValueChange, theme, isDarkMode }) => {
    const { scale } = useResponsiveScale();
    const [animatedValue] = useState(new Animated.Value(value ? 1 : 0));

    useEffect(() => {
        Animated.timing(animatedValue, {
            toValue: value ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [value]);

    const translateX = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [scale(2), scale(22)],
    });

    const backgroundColor = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [
            isDarkMode ? "#2A2A2A" : "#e5e7eb",
            isDarkMode ? "#2A2A2A" : "#000000"   // active: subtle dark surface; light: black
        ],
    });

    // Add a border to show active state in dark mode via borderColor animation
    const activeTint = isDarkMode ? "#555555" : "transparent";

    const thumbColor = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [
            isDarkMode ? "#555555" : "#ffffff",
            isDarkMode ? "#ffffff" : "#ffffff"    // active thumb always white
        ],
    });

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => onValueChange(!value)}
        >
            <Animated.View
                style={{
                    width: scale(44),
                    height: scale(24),
                    borderRadius: scale(12),
                    backgroundColor,
                    justifyContent: "center",
                    borderWidth: isDarkMode ? 1 : 0,
                    borderColor: value && isDarkMode ? "#666666" : (isDarkMode ? "#333333" : "transparent"),
                }}
            >
                <Animated.View
                    style={{
                        width: scale(20),
                        height: scale(20),
                        borderRadius: scale(10),
                        backgroundColor: thumbColor,
                        transform: [{ translateX }],
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.1,
                        shadowRadius: 1,
                        elevation: 1,
                    }}
                />
            </Animated.View>
        </TouchableOpacity>
    );
};

const SettingRow = ({ label, subLabel, value, onValueChange, theme, isDarkMode }) => {
    const { scale, verticalScale } = useResponsiveScale();
    return (
        <View style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: verticalScale(20)
        }}>
            <View style={{ flex: 1, paddingRight: scale(16) }}>
                <Text style={{
                    fontSize: scale(14),
                    fontFamily: FONTS.regular,
                    color: theme.text,
                    marginBottom: subLabel ? verticalScale(2) : 0
                }}>
                    {label}
                </Text>
                {subLabel && (
                    <Text style={{
                        fontSize: scale(12),
                        fontFamily: FONTS.regular,
                        color: theme.subtext
                    }}>
                        {subLabel}
                    </Text>
                )}
            </View>
            <CustomSwitch
                value={value}
                onValueChange={onValueChange}
                theme={theme}
                isDarkMode={isDarkMode}
            />
        </View>
    );
};

const SectionHeader = ({ title, theme }) => {
    const { scale, verticalScale } = useResponsiveScale();
    return (
        <Text style={{
            fontSize: scale(18),
            fontFamily: FONTS.semiBold,
            color: theme.text,
            marginBottom: verticalScale(16),
            marginTop: verticalScale(2)
        }}>
            {title}
        </Text>
    );
};

export default function AccountSettings({ onBack }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { isDarkMode, toggleTheme, theme } = useContext(ThemeContext);

    // ── Hardware back button ──
    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (onBack) { onBack(); return true; }
            return false;
        });
        return () => sub.remove();
    }, [onBack]);

    // State for toggles
    const [notifications, setNotifications] = useState({
        propertyAlerts: true,
        priceDrops: true,
        agentMessages: false,
    });
    const [privacy, setPrivacy] = useState({
        showPhoneNumber: true,
    });
    const [localDarkMode, setLocalDarkMode] = useState(isDarkMode);

    const toggleNotification = (key) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
            <View style={{ paddingTop: insets.top }}>
                {/* Header */}
                <View style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: scale(24),
                    paddingBottom: verticalScale(16),
                    paddingTop: verticalScale(8)
                }}>
                    <TouchableOpacity
                        onPress={onBack}
                        activeOpacity={0.7}
                        style={{ padding: scale(4), marginLeft: -scale(4) }}
                    >
                        <ArrowLeftIcon size={scale(24)} color={theme.text} />
                    </TouchableOpacity>
                </View>

                <Text style={{
                    fontSize: scale(24),
                    fontFamily: FONTS.medium,
                    color: theme.text,
                    paddingHorizontal: scale(24),
                    marginBottom: verticalScale(12)
                }}>
                    Account Settings
                </Text>

                {/* Divider */}
                <View style={{
                    height: 1,
                    backgroundColor: theme.border,
                    marginBottom: verticalScale(24),
                }} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: scale(24), paddingBottom: verticalScale(120) }}
            >
                {/* Notifications Section */}
                <SectionHeader title="Notifications" theme={theme} />
                <SettingRow
                    label="Property alerts"
                    value={notifications.propertyAlerts}
                    onValueChange={() => toggleNotification('propertyAlerts')}
                    theme={theme}
                    isDarkMode={isDarkMode}
                />
                <SettingRow
                    label="Price drops"
                    value={notifications.priceDrops}
                    onValueChange={() => toggleNotification('priceDrops')}
                    theme={theme}
                    isDarkMode={isDarkMode}
                />
                <SettingRow
                    label="Messages from agents"
                    value={notifications.agentMessages}
                    onValueChange={() => toggleNotification('agentMessages')}
                    theme={theme}
                    isDarkMode={isDarkMode}
                />

                {/* Privacy Section */}
                <View style={{ marginTop: verticalScale(8) }}>
                    <SectionHeader title="Privacy" theme={theme} />
                    <SettingRow
                        label="Show my phone number"
                        subLabel="On property inquiries"
                        value={privacy.showPhoneNumber}
                        onValueChange={() => setPrivacy(prev => ({ ...prev, showPhoneNumber: !prev.showPhoneNumber }))}
                        theme={theme}
                        isDarkMode={isDarkMode}
                    />
                </View>

                {/* App Section */}
                <View style={{ marginTop: verticalScale(8) }}>
                    <SectionHeader title="App" theme={theme} />
                    <SettingRow
                        label="Dark mode"
                        value={localDarkMode}
                        onValueChange={setLocalDarkMode}
                        theme={theme}
                        isDarkMode={isDarkMode}
                    />
                </View>
            </ScrollView>

            {/* Save Button Footer */}
            <View style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                paddingHorizontal: scale(24),
                paddingTop: verticalScale(16),
                paddingBottom: insets.bottom + verticalScale(16),
                backgroundColor: theme.background,
                borderTopWidth: 1,
                borderTopColor: theme.border
            }}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                        if (localDarkMode !== isDarkMode) {
                            toggleTheme();
                        }
                        onBack();
                    }}
                    style={{
                        backgroundColor: isDarkMode ? "#1A1A1A" : "#000000",
                        height: verticalScale(54),
                        borderRadius: scale(12),
                        alignItems: "center",
                        justifyContent: "center",
                        borderWidth: isDarkMode ? 1 : 0,
                        borderColor: isDarkMode ? "#333333" : "transparent"
                    }}
                >
                    <Text style={{
                        fontSize: scale(16),
                        fontFamily: FONTS.bold,
                        color: "#FFFFFF",
                        letterSpacing: 0.5
                    }}>
                        Save
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
