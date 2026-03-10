import React, { useContext, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Pressable, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import { FONTS } from "../../../components/Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

const BulletPoint = ({ text, theme, scale, color }) => (
    <View style={tw`flex-row items-center mb-1.5`}>
        <Text style={{ fontSize: scale(11), fontFamily: FONTS.medium, color: color || "#94a3b8", marginRight: scale(6) }}>—</Text>
        <Text style={{ fontSize: scale(11), fontFamily: FONTS.medium, color: color || "#94a3b8" }}>{text}</Text>
    </View>
);

export default function ShareYourHomeScreen({ onStartFastTrack, onStartCompleteStory, onBack }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale, containerStyle } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const [selectedCard, setSelectedCard] = useState('story');

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar
                barStyle={isDarkMode ? "light-content" : "dark-content"}
                backgroundColor={theme.background}
                translucent={false}
            />

            {/* Optional Back Button for Profile Stack Navigation */}
            {onBack && (
                <View style={{
                    paddingHorizontal: scale(20),
                    paddingTop: insets.top + verticalScale(12),
                    zIndex: 2,
                }}>
                    <TouchableOpacity
                        onPress={onBack}
                        activeOpacity={0.7}
                        style={{ width: scale(40), height: scale(40), justifyContent: "center" }}
                    >
                        <Ionicons name="arrow-back" size={scale(24)} color={theme.text} />
                    </TouchableOpacity>
                </View>
            )}

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[
                    tw`pb-24`,
                    { paddingTop: onBack ? verticalScale(8) : insets.top + verticalScale(20) }
                ]}
            >
                {/* Header Section */}
                <View style={[tw`px-6 mb-10 items-center`, containerStyle]}>
                    <Text style={[styles.title, { color: theme.text, fontSize: scale(26) }]}>
                        Share Your Home
                    </Text>
                    <Text style={[styles.subtitle, { color: theme.subtext, fontSize: scale(13) }]}>
                        How would you like to introduce your home?
                    </Text>
                </View>

                {/* Selection Area */}
                <View style={[tw`px-6 gap-6`, containerStyle]}>

                    {/* The Fast Track Card */}
                    <Pressable
                        onPress={() => setSelectedCard('fast')}
                        style={[
                            styles.card,
                            {
                                backgroundColor: isDarkMode ? "#111111" : "#FFFFFF",
                                borderColor: selectedCard === 'fast' ? (isDarkMode ? "#FFFFFF" : "#000000") : "#e5e7eb",
                                borderWidth: selectedCard === 'fast' ? 1.5 : 1
                            }
                        ]}
                    >
                        <View style={tw`flex-row items-center mb-4`}>
                            <View style={[styles.iconBox, { backgroundColor: isDarkMode ? "#2A2A2A" : "#FFFFFF", borderColor: "#e5e7eb", borderWidth: 1 }]}>
                                <Ionicons name="time-outline" size={scale(18)} color={theme.text} />
                            </View>
                            <View style={tw`ml-4`}>
                                <Text style={[styles.cardTitle, { color: theme.text, fontSize: scale(17) }]}>The Fast Track</Text>
                            </View>
                        </View>

                        <View style={tw`flex-row items-center mb-4`}>
                            <Ionicons name="time-outline" size={scale(12)} color="#94a3b8" />
                            <Text style={[styles.metaText, { color: "#94a3b8", fontSize: scale(9), marginLeft: 4, marginRight: 12 }]}>5 MINS</Text>
                            <Ionicons name="layers-outline" size={scale(12)} color="#94a3b8" />
                            <Text style={[styles.metaText, { color: "#94a3b8", fontSize: scale(9), marginLeft: 4 }]}>2 PARTS</Text>
                        </View>

                        <Text style={[styles.cardDescription, { color: "#94a3b8", fontSize: scale(11), marginBottom: 16 }]}>
                            Essentials only. Perfect for seeing interest fast.
                        </Text>

                        <View style={tw`mb-8`}>
                            <BulletPoint text="Vital home details" theme={theme} scale={scale} />
                            <BulletPoint text="Videos & Photos" theme={theme} scale={scale} />
                            <BulletPoint text="Pricing & Value" theme={theme} scale={scale} />
                            <BulletPoint text="How to contact you" theme={theme} scale={scale} />
                        </View>

                        <TouchableOpacity
                            onPress={onStartFastTrack}
                            activeOpacity={0.8}
                            style={[styles.btn, { backgroundColor: "transparent", borderWidth: 1, borderColor: "#000000" }]}
                        >
                            <Text style={[styles.btnText, { color: "#000000" }]}>START THE FAST TRACK</Text>
                            <Ionicons name="arrow-forward" size={scale(14)} color="#000000" style={tw`ml-2`} />
                        </TouchableOpacity>
                    </Pressable>

                    {/* The Complete Story Card */}
                    <Pressable
                        onPress={() => setSelectedCard('story')}
                        style={[
                            styles.card,
                            {
                                backgroundColor: isDarkMode ? "#111111" : "#FFFFFF",
                                borderColor: selectedCard === 'story' ? (isDarkMode ? "#FFFFFF" : "#000000") : "#e5e7eb",
                                borderWidth: selectedCard === 'story' ? 1.5 : 1
                            }
                        ]}
                    >
                        <View style={[styles.recommendedBadge, { backgroundColor: "#10b981" }]}>
                            <Text style={styles.badgeText}>RECOMMENDED</Text>
                        </View>

                        <View style={tw`flex-row items-center mb-4`}>
                            <View style={[styles.iconBox, { backgroundColor: isDarkMode ? "#111111" : "#0f172a", borderColor: isDarkMode ? "#FFFFFF" : "#0f172a", borderWidth: 1 }]}>
                                <Ionicons name="sparkles" size={scale(18)} color="#ffffff" />
                            </View>
                            <View style={tw`ml-4`}>
                                <Text style={[styles.cardTitle, { color: theme.text, fontSize: scale(17) }]}>The Complete Story</Text>
                            </View>
                        </View>

                        <View style={tw`flex-row items-center mb-4`}>
                            <Ionicons name="time-outline" size={scale(12)} color="#10b981" />
                            <Text style={[styles.metaText, { color: "#10b981", fontSize: scale(9), marginLeft: 4, marginRight: 12 }]}>15 MINS</Text>
                            <Ionicons name="layers-outline" size={scale(12)} color="#94a3b8" />
                            <Text style={[styles.metaText, { color: "#94a3b8", fontSize: scale(9), marginLeft: 4 }]}>3 PARTS</Text>
                        </View>

                        <Text style={[styles.cardDescription, { color: "#94a3b8", fontSize: scale(11), marginBottom: 16 }]}>
                            Every detail and luxury amenity for maximum impact.
                        </Text>

                        <View style={tw`mb-8`}>
                            <View style={tw`flex-row items-center mb-1.5`}>
                                <Text style={{ fontSize: scale(11), fontFamily: FONTS.medium, color: "#10b981", marginRight: scale(6) }}>—</Text>
                                <Text style={{ fontSize: scale(11), fontFamily: FONTS.bold, color: "#000000" }}>Everything in Fast Track</Text>
                            </View>
                            <BulletPoint text="Detailed specifications" theme={theme} scale={scale} />
                            <BulletPoint text="Amenities & Extras" theme={theme} scale={scale} />
                            <BulletPoint text="Local secrets & Places" theme={theme} scale={scale} />
                        </View>

                        <TouchableOpacity
                            onPress={onStartCompleteStory}
                            activeOpacity={0.9}
                            style={[styles.btn, { backgroundColor: "#0f172a" }]}>
                            <Text style={[styles.btnText, { color: "#ffffff" }]}>START THE STORY</Text>
                            <Ionicons name="sparkles" size={scale(14)} color="#10b981" style={tw`ml-2`} />
                        </TouchableOpacity>
                    </Pressable>

                </View>

                {/* Footer Text */}
                <View style={[tw`mt-10 mb-6 items-center px-10`, containerStyle]}>
                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        style={[styles.footerText, { color: theme.subtext, fontSize: scale(9) }]}
                    >
                        YOU CAN ALWAYS ADD MORE TO YOUR STORY LATER.
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontFamily: FONTS.serif,
        textAlign: "center",
        fontStyle: "italic",
    },
    subtitle: {
        fontFamily: FONTS.medium,
        textAlign: "center",
        marginTop: 4,
    },
    card: {
        padding: 24,
        borderRadius: 2, // Very sharp corners as per "box" feedback
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 1,
        position: 'relative',
        overflow: 'hidden',
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 4, // Match the boxy theme
        alignItems: "center",
        justifyContent: "center",
    },
    cardTitle: {
        fontFamily: FONTS.serif,
    },
    metaText: {
        fontFamily: FONTS.bold,
        letterSpacing: 0.5,
        textTransform: "uppercase",
    },
    cardDescription: {
        fontFamily: FONTS.medium,
        marginBottom: 16,
        lineHeight: 18,
    },
    btn: {
        height: 52,
        borderRadius: 2, // Match the boxy theme
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    btnText: {
        fontFamily: FONTS.bold,
        fontSize: 12,
        letterSpacing: 1.5,
    },
    recommendedBadge: {
        position: "absolute",
        top: 0,
        right: 0,
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    badgeText: {
        color: "#fff",
        fontFamily: FONTS.bold,
        fontSize: 8,
        letterSpacing: 0.5,
    },
    footerText: {
        fontFamily: FONTS.medium,
        textAlign: "center",
        letterSpacing: 2, // Wider spacing as seen in image
        lineHeight: 16,
    }
});
