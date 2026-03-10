import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Image } from "expo-image";
import Svg, { Path, Defs, LinearGradient, Stop, Rect, Circle } from "react-native-svg";
import { Ionicons } from "@expo/vector-icons";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { useContext } from "react";

const BedIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
    </Svg>
);

const BathIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M2 13v2a7 7 0 0 0 7 7h6a7 7 0 0 0 7-7v-2" />
        <Path d="M1 11h22a1 1 0 0 1 1 1v1H0v-1" />
        <Path d="M4 11V4a3 3 0 0 1 3-3h3" />
    </Svg>
);

const AreaIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
    </Svg>
);

export default function MapPropertyCard({ property, onPressThumbnail, onPressDetails, onEnquire }) {
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);

    const iconSmall = scale(10);
    const specIconColor = isDarkMode ? "#8A8A8E" : "#8A8A8E";

    return (
        <View style={[styles.container, { backgroundColor: theme.card }]}>
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => onPressThumbnail?.(property)}
                style={tw`flex-1`}
            >
                {/* Background Image */}
                <View style={tw`absolute inset-0`}>
                    <Image
                        source={{ uri: property.image }}
                        style={tw`w-full h-full`}
                        contentFit="cover"
                        transition={200}
                    />
                    {/* Dark gradient for top badges readability */}
                    <Svg height="40%" width="100%" style={tw`absolute top-0`}>
                        <Defs>
                            <LinearGradient id="topGrad" x1="0" y1="0" x2="0" y2="1">
                                <Stop offset="0" stopColor="#000000" stopOpacity="0.5" />
                                <Stop offset="1" stopColor="#000000" stopOpacity="0" />
                            </LinearGradient>
                        </Defs>
                        <Rect x="0" y="0" width="100%" height="100%" fill="url(#topGrad)" />
                    </Svg>
                    {/* Bottom gradient for better contrast */}
                    <Svg height="50%" width="100%" style={tw`absolute bottom-0`}>
                        <Defs>
                            <LinearGradient id="bottomGrad" x1="0" y1="1" x2="0" y2="0">
                                <Stop offset="0" stopColor="#000000" stopOpacity="0.3" />
                                <Stop offset="1" stopColor="#000000" stopOpacity="0" />
                            </LinearGradient>
                        </Defs>
                        <Rect x="0" y="0" width="100%" height="100%" fill="url(#bottomGrad)" />
                    </Svg>
                </View>

                {/* Top Badges */}
                <View style={styles.topBadges}>
                    <View style={styles.forSaleBadge}>
                        <Text style={styles.badgeText}>FOR SALE</Text>
                    </View>
                    <View style={styles.videoBadge}>
                        <Ionicons name="play" size={scale(8)} color="white" />
                        <Text style={styles.videoLabel}>0:45</Text>
                    </View>
                </View>

                {/* Center Play Button Overlay - More engaging glass effect */}
                <View style={tw`absolute inset-0 items-center justify-center`}>
                    <View style={styles.playButtonWrapper}>
                        <Ionicons name="play" size={scale(18)} color="white" style={{ marginLeft: 3 }} />
                    </View>
                </View>

                {/* Bottom Content Card - Premium Glass Design */}
                <View style={[styles.infoCard, { backgroundColor: isDarkMode ? 'rgba(17, 17, 17, 0.85)' : 'rgba(255, 255, 255, 0.92)' }]}>
                    <View style={tw`flex-row items-center justify-between mb-2`}>
                        <View style={tw`flex-1`}>
                            <Text
                                style={[styles.price, { color: isDarkMode ? '#fff' : '#000', fontSize: scale(14) }]}
                                numberOfLines={1}
                                adjustsFontSizeToFit
                            >
                                {property.price}
                            </Text>
                            <View style={tw`flex-row items-center mt-0.5`}>
                                <Ionicons name="location" size={scale(9)} color="#3b82f6" />
                                <Text style={styles.location} numberOfLines={1}>
                                    {property.location}
                                </Text>
                            </View>
                        </View>
                        {/* Compact Actions pushed to far right */}
                        <View style={tw`flex-row gap-1.5 ml-2`}>
                            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: isDarkMode ? '#2A2A2A' : '#000', width: scale(26), height: scale(26) }]}>
                                <Ionicons name="chatbubble" size={scale(10)} color="white" />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: isDarkMode ? '#111111' : '#f3f4f6', width: scale(26), height: scale(26) }]}>
                                <Ionicons name="heart-outline" size={scale(10)} color={isDarkMode ? '#fff' : '#000'} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Specs Divider & Info */}
                    <View style={[styles.specsRow, { borderTopColor: isDarkMode ? '#2A2A2A' : '#f3f4f6' }]}>
                        <View style={styles.specItem}>
                            <BedIcon size={scale(11)} color={specIconColor} />
                            <Text style={[styles.specText, { color: theme.text }]}>{property.beds}</Text>
                        </View>
                        <View style={styles.specItem}>
                            <BathIcon size={scale(11)} color={specIconColor} />
                            <Text style={[styles.specText, { color: theme.text }]}>{property.baths}</Text>
                        </View>
                        <View style={styles.specItem}>
                            <AreaIcon size={scale(11)} color={specIconColor} />
                            <Text style={[styles.specText, { color: theme.text }]}>{property.area}</Text>
                        </View>
                    </View>
                </View>

                {/* Verified Badge - Adds engagement */}
                {property.verified && (
                    <View style={styles.verifiedBadge}>
                        <Ionicons name="checkmark-circle" size={scale(14)} color="#3b82f6" />
                    </View>
                )}
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '48%',
        aspectRatio: 3 / 4.6, // Slightly shorter for tighter layout
        borderRadius: 24,
        overflow: 'hidden',
        position: 'relative',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 3,
    },
    topBadges: {
        position: 'absolute',
        top: 12,
        left: 12,
        right: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    forSaleBadge: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 8,
        fontFamily: FONTS.bold,
        color: '#000',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    videoBadge: {
        flexDirection: 'row',
        itemsPosition: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    videoLabel: {
        fontSize: 8,
        fontFamily: FONTS.bold,
        color: 'white',
        marginLeft: 4,
    },
    playButtonWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    infoCard: {
        position: 'absolute',
        bottom: 10,
        left: 10,
        right: 10,
        padding: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    price: {
        fontSize: 18,
        fontFamily: FONTS.serif,
        fontWeight: '700',
    },
    location: {
        fontSize: 9,
        fontFamily: FONTS.bold,
        color: '#8A8A8E',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginLeft: 4,
        flex: 1,
    },
    actionBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    specsRow: {
        marginTop: 4,
        paddingTop: 6,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
    },
    specItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    specText: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        marginLeft: 6,
    },
    verifiedBadge: {
        position: 'absolute',
        bottom: 12,
        right: 12,
        zIndex: 10,
    },
});
