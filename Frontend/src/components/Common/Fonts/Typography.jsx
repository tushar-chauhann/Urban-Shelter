import React from "react";
import { Text, useWindowDimensions } from "react-native";
import { FONTS } from "./FontConfig";
import { fontStyles } from "./FontStyles"; // This might not be needed if we just use FONTS directly, but keeping consistent

// ... implementation ...
// Actually, let me check Typography.jsx content again.
// Use FONTS from FontConfig. 

const variantSizes = {
    body: 14,
    caption: 12,
    label: 13,
};

export default function Typography({
    children,
    variant = "body",
    weight = "regular",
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

    const baseFontSize = variantSizes[variant] || 14;

    return (
        <Text
            style={[
                {
                    fontFamily: FONTS[weight] || FONTS.regular,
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
