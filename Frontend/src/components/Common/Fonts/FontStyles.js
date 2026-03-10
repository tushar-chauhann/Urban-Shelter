import { StyleSheet, Dimensions, Platform, PixelRatio } from "react-native";
import { FONTS } from "./FontConfig";

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Responsive font scale helper
const scaleFont = (size) => {
    const scale = SCREEN_WIDTH / 375;
    const newSize = size * scale;
    if (Platform.OS === 'ios') {
        return Math.round(PixelRatio.roundToNearestPixel(newSize));
    } else {
        return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
    }
};

const fontSizes = {
    xs: scaleFont(12),
    s: scaleFont(13),
    m: scaleFont(14),
    l: scaleFont(16),
    xl: scaleFont(18),
    xxl: scaleFont(22),
    xxxl: scaleFont(26),
    display: scaleFont(30),
};

export const FontStyles = StyleSheet.create({
    // Headings
    headingXL: {
        fontFamily: FONTS.bold,
        fontSize: fontSizes.display,
        color: "#1a1a1a",
    },
    headingL: {
        fontFamily: FONTS.bold,
        fontSize: fontSizes.xxxl,
        color: "#1a1a1a",
    },
    headingM: {
        fontFamily: FONTS.bold,
        fontSize: fontSizes.xxl,
        color: "#1a1a1a",
    },
    headingS: {
        fontFamily: FONTS.semiBold, // or bold
        fontSize: fontSizes.xl,
        color: "#1a1a1a",
    },

    // Body
    body: {
        fontFamily: FONTS.regular,
        fontSize: fontSizes.m,
        color: "#1a1a1a",
    },
    bodyMedium: {
        fontFamily: FONTS.medium,
        fontSize: fontSizes.m,
        color: "#1a1a1a",
    },
    bodyBold: {
        fontFamily: FONTS.bold,
        fontSize: fontSizes.m,
        color: "#1a1a1a",
    },

    // Small / Caption
    small: {
        fontFamily: FONTS.regular,
        fontSize: fontSizes.s,
        color: "#1a1a1a",
    },
    smallMedium: {
        fontFamily: FONTS.medium,
        fontSize: fontSizes.s,
        color: "#1a1a1a",
    },
    caption: {
        fontFamily: FONTS.regular,
        fontSize: fontSizes.xs,
        color: "#6B7280",
    },
    label: {
        fontFamily: FONTS.medium,
        fontSize: fontSizes.s,
        color: "#1a1a1a",
    },
});

export const sizes = fontSizes;
