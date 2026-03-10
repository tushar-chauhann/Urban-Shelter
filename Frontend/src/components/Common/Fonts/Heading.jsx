import React from "react";
import { Text, useWindowDimensions } from "react-native";
import { FONTS } from "./FontConfig";

// Reusable Heading component 
const levelSizes = {
    1: 26,
    2: 22,
    3: 18,
};

export default function Heading({
    children,
    level = 1,
    color = "#1a1a1a",
    center = false,
    style,
    ...props
}) {
    const { width } = useWindowDimensions();
    const isTablet = width >= 768;
    const scale = (size) => {
        const baseScale = (width / 375) * size;
        return isTablet ? Math.min(baseScale, size * 1.3) : baseScale;
    };

    const baseFontSize = levelSizes[level] || 26;

    return (
        <Text
            style={[
                {
                    fontFamily: FONTS.bold,
                    fontSize: scale(baseFontSize),
                    color,
                    textAlign: center ? "center" : "left",
                },
                style,
            ]}
            {...props}
        >
            {children}
        </Text>
    );
}
