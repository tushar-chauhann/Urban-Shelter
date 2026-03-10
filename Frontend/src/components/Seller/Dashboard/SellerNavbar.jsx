import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";

/**
 * SellerNavbar - Premium navbar for the Seller section.
 * Matches the provided image: Hamburger (left), title (center), Avatar with online dot (right).
 * Fully theme-aware: adapts to dark/light mode via ThemeContext.
 */
export default function SellerNavbar({ title = "Dashboard", onMenuPress, onBack, onProfilePress, userInitial = "J" }) {
    const { scale } = useResponsiveScale();
    const { theme } = useContext(ThemeContext);

    return (
        <View style={[
            tw`flex-row items-center justify-between px-5 pb-3`,
            {
                paddingTop: scale(10),
                borderBottomWidth: 1,
                borderBottomColor: theme.border,
                backgroundColor: theme.background,
            }
        ]}>
            {/* Left Action: Back or Hamburger */}
            <TouchableOpacity onPress={onBack || onMenuPress} style={tw`p-1`}>
                {onBack ? (
                    <Ionicons name="arrow-back" size={scale(24)} color={theme.icon} />
                ) : (
                    <>
                        <View style={[styles.hamburgerLine, { width: scale(18), height: 1.5, backgroundColor: theme.icon, marginBottom: 4 }]} />
                        <View style={[styles.hamburgerLine, { width: scale(18), height: 1.5, backgroundColor: theme.icon, marginBottom: 4 }]} />
                        <View style={[styles.hamburgerLine, { width: scale(18), height: 1.5, backgroundColor: theme.icon }]} />
                    </>
                )}
            </TouchableOpacity>

            {/* Title */}
            <Text style={{
                fontFamily: FONTS.medium,
                fontSize: scale(18),
                color: theme.text,
                textAlign: 'center'
            }}>
                {title}
            </Text>

            {/* User Avatar with Online Dot */}
            <TouchableOpacity
                activeOpacity={0.7}
                onPress={onProfilePress}
                style={[
                    tw`items-center justify-center rounded-full`,
                    { width: scale(32), height: scale(32), backgroundColor: theme.primary }
                ]}
            >
                <Text style={{
                    color: theme.background,
                    fontSize: scale(12),
                    fontFamily: FONTS.bold
                }}>
                    {userInitial}
                </Text>

                {/* Online Indicator Dot */}
                <View style={[
                    tw`absolute top-0 right-0 w-2.5 h-2.5 rounded-full border-1.5`,
                    { backgroundColor: '#22C55E', borderColor: theme.background }
                ]} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    hamburgerLine: {
        borderRadius: 1,
    }
});
