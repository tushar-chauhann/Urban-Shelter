import React, { useContext, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, StatusBar, Linking, BackHandler } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import Svg, { Path, Circle } from "react-native-svg";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

const ArrowLeftIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M19 12H5" />
        <Path d="M12 19l-7-7 7-7" />
    </Svg>
);

const ChevronRight = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M9 18l6-6-6-6" />
    </Svg>
);

const HelpItem = ({ title, subtitle, onPress, scale, verticalScale, theme, isDarkMode }) => (
    <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: verticalScale(18),
            borderBottomWidth: 1,
            borderBottomColor: isDarkMode ? "#1A1A1A" : "#f3f4f6",
        }}
    >
        <View style={{ flex: 1, marginRight: scale(12) }}>
            <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.text }}>{title}</Text>
            {subtitle && <Text style={{ fontSize: scale(12), fontFamily: FONTS.regular, color: theme.subtext, marginTop: verticalScale(2) }}>{subtitle}</Text>}
        </View>
        <ChevronRight size={scale(16)} color={isDarkMode ? "#6b7280" : "#d1d5db"} />
    </TouchableOpacity>
);

export default function HelpSupport({ onBack }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);

    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (onBack) { onBack(); return true; }
            return false;
        });
        return () => sub.remove();
    }, [onBack]);

    return (
        <View style={[tw`flex-1`, { paddingTop: insets.top, backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} translucent={false} />

            <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: scale(24), paddingBottom: verticalScale(16), paddingTop: verticalScale(8) }}>
                <TouchableOpacity onPress={onBack} activeOpacity={0.7} style={{ padding: scale(4), marginLeft: -scale(4) }}>
                    <ArrowLeftIcon size={scale(24)} color={theme.text} />
                </TouchableOpacity>
            </View>

            <Text style={{ fontSize: scale(24), fontFamily: FONTS.medium, color: theme.text, paddingHorizontal: scale(24), marginBottom: verticalScale(24) }}>
                Help & Support
            </Text>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: scale(24), paddingBottom: verticalScale(100) }}>
                <HelpItem title="FAQs" subtitle="Find answers to common questions" onPress={() => { }} scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />
                <HelpItem title="Contact Us" subtitle="Reach out to our support team" onPress={() => Linking.openURL("mailto:support@urbanshelter.in")} scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />
                <HelpItem title="Report a Bug" subtitle="Help us improve the app" onPress={() => { }} scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />
                <HelpItem title="Terms of Service" onPress={() => { }} scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />
                <HelpItem title="Privacy Policy" onPress={() => { }} scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />

                {/* App Version */}
                <Text style={{
                    fontSize: scale(11),
                    fontFamily: FONTS.regular,
                    color: theme.subtext,
                    textAlign: "center",
                    marginTop: verticalScale(40),
                    letterSpacing: 0.5,
                }}>
                    UrbanShelter v1.0.0
                </Text>
            </ScrollView>
        </View>
    );
}
