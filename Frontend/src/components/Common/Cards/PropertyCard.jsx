import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import Svg, { Path, Circle, Defs, LinearGradient, Stop, Rect } from "react-native-svg";
import tw from "twrnc";
import { FONTS } from "../Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { useContext } from "react";

// ── Inline SVG Icons (Figma: w-3 h-3, strokeWidth 1.5) ──

const BedIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
    </Svg>
);

const BathIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M2 13v2a7 7 0 0 0 7 7h6a7 7 0 0 0 7-7v-2" />
        <Path d="M1 11h22a1 1 0 0 1 1 1v1H0v-1" />
        <Path d="M4 11V4a3 3 0 0 1 3-3h3" />
    </Svg>
);

const AreaIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
    </Svg>
);

const EyeIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
        <Circle cx="12" cy="12" r="3" />
    </Svg>
);

const PhoneIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M22 16.92v3a2 2 0 01-2.18 2 19.86 19.86 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.86 19.86 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </Svg>
);

import FavoriteToggle from "../../User/Saved/FavoriteToggle";

export default function PropertyCard({ property, onPressThumbnail, onPressDetails, onEnquire, style }) {
    const { scale, verticalScale } = useResponsiveScale();
    const { theme } = useContext(ThemeContext);

    const iconSmall = scale(10);
    const specIconColor = theme.subtext;

    return (
        <View
            style={[{ width: scale(160) }, style]}
        >
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => onPressThumbnail?.(property)}
            >
                <View
                    style={{
                        width: "100%",
                        aspectRatio: 9 / 16,
                        borderRadius: scale(12),
                        overflow: "hidden",
                        backgroundColor: theme.card,
                        marginBottom: verticalScale(12),
                        position: "relative",
                    }}
                >
                    <Image
                        source={{ uri: property.image }}
                        style={{ width: "100%", height: "100%" }}
                        contentFit="cover"
                        transition={200}
                        cachePolicy="memory-disk"
                    />

                    {/* Gradient Overlay - Smooth fade from transparent to black */}
                    <Svg
                        height="100%"
                        width="100%"
                        style={tw`absolute inset-0`}
                    >
                        <Defs>
                            <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                                <Stop offset="0.65" stopColor="#000000" stopOpacity="0" />
                                <Stop offset="0.85" stopColor="#000000" stopOpacity="0.3" />
                                <Stop offset="1" stopColor="#000000" stopOpacity="0.8" />
                            </LinearGradient>
                        </Defs>
                        <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
                    </Svg>

                    {/* Top Right Badges */}
                    <View style={tw`absolute top-2 right-2 flex-row gap-1.5`}>
                        <FavoriteToggle
                            property={property}
                            size={16}
                        />
                    </View>

                    {/* Top Left Tag */}
                    {property.tag && (
                        <View
                            style={[
                                tw`absolute`,
                                {
                                    top: scale(12),
                                    left: scale(12),
                                    backgroundColor: "#00A859",
                                    paddingHorizontal: scale(8),
                                    paddingVertical: verticalScale(4),
                                },
                            ]}
                        >
                            <Text
                                style={{
                                    fontSize: scale(7),
                                    fontFamily: FONTS.bold,
                                    color: "#ffffff",
                                    letterSpacing: scale(1.2),
                                    textTransform: "uppercase",
                                }}
                            >
                                {property.tag}
                            </Text>
                        </View>
                    )}
                    {/* Video Indicator — Centered Play Button (Cinematic Glassmorphism) */}
                    {property.videos && property.videos.length > 0 && (
                        <View
                            style={[
                                tw`absolute inset-0 items-center justify-center`,
                            ]}
                        >
                            <View
                                style={{
                                    width: scale(36),
                                    height: scale(36),
                                    borderRadius: scale(18),
                                    backgroundColor: "rgba(255, 255, 255, 0.25)",
                                    borderWidth: 1.5,
                                    borderColor: "rgba(255, 255, 255, 0.4)",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    shadowColor: "#000",
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.2,
                                    shadowRadius: 8,
                                    elevation: 5,
                                }}
                            >
                                <Svg width={scale(18)} height={scale(18)} viewBox="0 0 24 24" fill="white" style={{ marginLeft: scale(2) }}>
                                    <Path d="M8 5v14l11-7z" />
                                </Svg>
                            </View>
                        </View>
                    )}

                    {/* Bottom overlay — Views + Enquire sitting ON gradient */}
                    <View
                        style={[
                            tw`absolute bottom-0 left-0 right-0`,
                            {
                                paddingHorizontal: scale(10), // Figma: p-3
                                paddingVertical: verticalScale(10),
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                            },
                        ]}
                    >
                        {/* Views */}
                        <View style={tw`flex-row items-center`}>
                            <EyeIcon size={iconSmall} color="#ffffff" />
                            <Text
                                style={{
                                    fontSize: scale(9),
                                    fontFamily: FONTS.regular,
                                    color: "#ffffff",
                                    marginLeft: scale(4),
                                }}
                            >
                                {property.views}
                            </Text>
                        </View>

                        {/* Enquire Button */}
                        <TouchableOpacity
                            onPress={() => onEnquire?.(property)}
                            style={{
                                paddingHorizontal: scale(8),
                                paddingVertical: verticalScale(4),
                                flexDirection: "row",
                                alignItems: "center",
                            }}
                        >
                            <PhoneIcon size={iconSmall} color="#ffffff" />
                            <Text
                                style={{
                                    fontSize: scale(9),
                                    fontFamily: FONTS.bold,
                                    color: "#ffffff",
                                    marginLeft: scale(4),
                                    textTransform: "uppercase",
                                    letterSpacing: scale(0.5),
                                }}
                            >
                                Enquire
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>

            {/* Card Details — below thumbnail - CLICK INTERACTION: Open Full Details */}
            <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onPressDetails?.(property)}
                style={{ paddingHorizontal: scale(4) }}
            >
                {/* Price — serif style */}
                <Text
                    style={{
                        fontSize: scale(18),
                        fontFamily: FONTS.serif,
                        color: theme.text,
                        marginBottom: verticalScale(4),
                        letterSpacing: scale(-0.5),
                    }}
                >
                    {property.price}
                </Text>

                <View
                    style={[
                        tw`flex-row items-center`,
                        { marginBottom: verticalScale(10), gap: scale(12) },
                    ]}
                >
                    <View style={tw`flex-row items-center`}>
                        <BedIcon size={iconSmall} color="#d1d5db" />
                        <Text
                            style={{
                                fontSize: scale(10),
                                fontFamily: FONTS.regular,
                                color: "#9ca3af",
                                marginLeft: scale(5),
                            }}
                        >
                            {property.beds}
                        </Text>
                    </View>

                    <View style={tw`flex-row items-center`}>
                        <BathIcon size={iconSmall} color="#d1d5db" />
                        <Text
                            style={{
                                fontSize: scale(10),
                                fontFamily: FONTS.regular,
                                color: "#9ca3af",
                                marginLeft: scale(5),
                            }}
                        >
                            {property.baths}
                        </Text>
                    </View>

                    <View style={tw`flex-row items-center`}>
                        <AreaIcon size={iconSmall} color="#d1d5db" />
                        <Text
                            style={{
                                fontSize: scale(10),
                                fontFamily: FONTS.regular,
                                color: "#9ca3af",
                                marginLeft: scale(5),
                            }}
                        >
                            {property.area}
                        </Text>
                    </View>
                </View>

                {/* Title */}
                <Text
                    style={{
                        fontSize: scale(11),
                        fontFamily: FONTS.bold,
                        color: theme.text,
                        letterSpacing: scale(0.5),
                        textTransform: "uppercase",
                        marginBottom: verticalScale(3),
                        lineHeight: scale(15),
                    }}
                    numberOfLines={2}
                >
                    {property.title}
                </Text>

                {/* Location */}
                <Text
                    style={{
                        fontSize: scale(9),
                        fontFamily: FONTS.regular,
                        color: theme.subtext,
                        letterSpacing: scale(0.5),
                        textTransform: "uppercase",
                    }}
                    numberOfLines={1}
                >
                    {property.location}
                </Text>
            </TouchableOpacity>
        </View >
    );
}