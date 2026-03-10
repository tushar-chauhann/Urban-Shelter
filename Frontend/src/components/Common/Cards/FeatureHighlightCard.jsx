import React from "react";
import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { FONTS } from "../Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";

/**
 * FeatureHighlightCard
 *
 * A reusable dark-gradient card that displays a titled list of features.
 *
 * Props:
 *  - title       {string}   Header text shown at the top (uppercase)
 *  - features    {string[]} Array of feature strings to render as bullet items
 *  - style       {object}   Optional outer style override
 *  - dotColor    {string}   Color of the bullet dot (default: "#22C55E")
 *  - gradientColors {string[]} Gradient start/end colors (default: dark navy)
 */
export default function FeatureHighlightCard({
    title = "Value Included With Plan",
    features = [],
    style,
    dotColor = "#22C55E",
    gradientColors = ["#0F172A", "#020617"],
}) {
    const { scale } = useResponsiveScale();

    return (
        <LinearGradient
            colors={gradientColors}
            style={[
                {
                    borderRadius: scale(24),
                    paddingHorizontal: scale(28),
                    paddingVertical: scale(20),
                },
                style,
            ]}
        >
            {/* Card Header */}
            <Text
                style={{
                    color: "white",
                    fontFamily: FONTS.bold,
                    fontSize: scale(13),
                    textTransform: "uppercase",
                    letterSpacing: 2,
                    marginBottom: scale(16),
                    borderBottomWidth: 1,
                    borderBottomColor: "rgba(255,255,255,0.1)",
                    paddingBottom: scale(8),
                }}
            >
                {title}
            </Text>

            {/* Feature List */}
            {features.map((feat, i) => (
                <View
                    key={i}
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginBottom: scale(12),
                    }}
                >
                    {/* Bullet Dot */}
                    <View
                        style={{
                            width: scale(6),
                            height: scale(6),
                            borderRadius: scale(3),
                            backgroundColor: dotColor,
                            marginRight: scale(16),
                        }}
                    />
                    <Text
                        style={{
                            color: "#E2E8F0",
                            fontSize: scale(12.5),
                            fontFamily: FONTS.medium,
                            flex: 1,
                        }}
                    >
                        {feat}
                    </Text>
                </View>
            ))}
        </LinearGradient>
    );
}
