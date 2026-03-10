import React, { useContext, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, StatusBar, BackHandler } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import Svg, { Path, Rect } from "react-native-svg";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

const ArrowLeftIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M19 12H5" />
        <Path d="M12 19l-7-7 7-7" />
    </Svg>
);

const InfoCard = ({ title, description, scale, verticalScale, theme, isDarkMode }) => (
    <View style={{
        backgroundColor: isDarkMode ? "#111111" : "#f9fafb",
        borderWidth: 1,
        borderColor: isDarkMode ? "#1A1A1A" : "#f3f4f6",
        borderRadius: scale(12),
        padding: scale(20),
        marginBottom: verticalScale(16),
    }}>
        <Text style={{
            fontSize: scale(15),
            fontFamily: FONTS.medium,
            color: theme.text,
            marginBottom: verticalScale(6),
        }}>{title}</Text>
        <Text style={{
            fontSize: scale(13),
            fontFamily: FONTS.regular,
            color: theme.subtext,
            lineHeight: scale(20),
        }}>{description}</Text>
    </View>
);

export default function CoWorker({ onBack }) {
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
                Co-worker
            </Text>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: scale(24), paddingBottom: verticalScale(100) }}>
                <InfoCard title="Your Co-workers" description="You haven't added any co-workers yet. Co-workers can help manage your listings and respond to inquiries." scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />
                <InfoCard title="How it works" description="Invite team members by sharing your co-worker code. They'll be able to view and manage shared listings." scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />

                <TouchableOpacity
                    activeOpacity={0.8}
                    style={{
                        backgroundColor: theme.primary ?? "#000",
                        height: verticalScale(52),
                        borderRadius: scale(12),
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: verticalScale(8),
                    }}
                >
                    <Text style={{ fontSize: scale(16), fontFamily: FONTS.bold, color: isDarkMode ? "#000000" : "#ffffff" }}>
                        Invite Co-worker
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}
