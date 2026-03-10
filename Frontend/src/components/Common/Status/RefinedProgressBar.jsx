import React from "react";
import { View, Text, Animated, StyleSheet } from "react-native";
import tw from "twrnc";
import useResponsiveScale from "../../../hooks/useResponsiveScale";

/**
 * RefinedProgressBar - A clean, premium progress indicator.
 * Displays progress as a slim bar with optional step indicators.
 */
export default function RefinedProgressBar({ currentStep, totalSteps = 5, color = "#0F172A" }) {
    const { scale } = useResponsiveScale();
    const progress = (currentStep / totalSteps) * 100;

    return (
        <View style={[tw`w-full`, { height: scale(4), backgroundColor: "#F1F5F9", overflow: "hidden" }]}>
            <View
                style={[
                    tw`h-full`,
                    {
                        width: `${progress}%`,
                        backgroundColor: color,
                        borderRadius: scale(2),
                    }
                ]}
            />
            {/* Subtle Step Markers */}
            <View style={[tw`absolute flex-row justify-between w-full h-full`, { paddingHorizontal: 2 }]}>
                {[...Array(totalSteps)].map((_, i) => (
                    <View
                        key={i}
                        style={{
                            width: 1,
                            height: "100%",
                            backgroundColor: i + 1 < currentStep ? "rgba(255,255,255,0.3)" : "rgba(148,163,184,0.1)"
                        }}
                    />
                ))}
            </View>
        </View>
    );
}
