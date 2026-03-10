import { useWindowDimensions } from "react-native";

const MAX_CONTENT_WIDTH = 480;

export default function useResponsiveScale() {
    const { width, height } = useWindowDimensions();
    const isTablet = width >= 768;

    const scale = (size) => {
        const baseScale = (width / 375) * size;
        return isTablet ? Math.min(baseScale, size * 1.3) : baseScale;
    };

    const verticalScale = (size) => {
        const baseScale = (height / 812) * size;
        return isTablet ? Math.min(baseScale, size * 1.2) : baseScale;
    };

    const containerStyle = {
        alignSelf: "center",
        width: "100%",
        maxWidth: isTablet ? MAX_CONTENT_WIDTH : "100%",
    };

    return { scale, verticalScale, isTablet, width, height, MAX_CONTENT_WIDTH, containerStyle };
}
