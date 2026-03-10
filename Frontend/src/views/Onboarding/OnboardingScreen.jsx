import React, { useRef, useState, useEffect } from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StatusBar,
    Platform,
    BackHandler,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Path, Rect, Circle } from "react-native-svg";
import tw from "twrnc";
import { FONTS } from "../../components/Common/Fonts";
import useResponsiveScale from "../../hooks/useResponsiveScale";

/**
 * OnboardingScreen — 2 slides matching Figma exactly.
 *
 * Figma specs (390×844 frame):
 *  Slide 1 — "Discover homes through video"
 *    • Illustration: house SVG (256×256 container)
 *    • Title: text-3xl (30px), text-center, mb-4 (16px)
 *    • Subtitle: text-gray-600 (#555555), mb-12 (48px), px-4 (16px)
 *    • Button: "Next", bg-black, py-4 (16px), rounded-xl (12px)
 *    • Skip: text-gray-600, py-2 (8px)
 *    • Dots: 8×8, gap-2 (8px), active=black, inactive=gray-300
 *
 *  Slide 2 — "Search by area, budget & more"
 *    • Illustration: map/chart SVG with location pins
 *    • Button: "Get started" (no Skip)
 *    • Dots: reversed active state
 */

const slides = [
    {
        id: "1",
        title: "Discover homes through \nvideo",
        subtitle: "Watch short, honest tours before you \nvisit.",
        illustration: "home",
    },
    {
        id: "2",
        title: "Search by area, budget \n& more",
        subtitle: "Filter like Zillow, with a feed that feels like\nReels.",
        illustration: "map",
    },
];

// ── Illustration for Slide 1: House SVG ──
function HouseIllustration({ scale }) {
    const containerSz = scale(256);
    // Figma SVG is 200x200 viewBox. We scale it up via styling or transform if needed,
    // or just let it center in the 256 box. The Figma code had it in a w-64 h-64 (256px) flex container.
    // We'll render it at scale(200) size to match the viewBox 1:1 scaling relative to screen width.

    return (
        <View
            style={{
                width: containerSz,
                height: containerSz,
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <Svg width={scale(200)} height={scale(200)} viewBox="0 0 200 200" fill="none">
                {/* House body */}
                <Rect x="40" y="80" width="120" height="100" stroke="black" strokeWidth="3" fill="none" />
                {/* Roof */}
                <Path d="M30 80L100 20L170 80" stroke="black" strokeWidth="3" fill="none" />
                {/* Left Door - solid black */}
                <Rect x="70" y="120" width="25" height="35" fill="black" />
                {/* Right Door - solid black */}
                <Rect x="105" y="120" width="25" height="35" fill="black" />
                {/* Left Window - white fill with black stroke */}
                <Rect x="70" y="95" width="25" height="20" stroke="black" strokeWidth="2" fill="white" />
                {/* Right Window - white fill with black stroke */}
                <Rect x="105" y="95" width="25" height="20" stroke="black" strokeWidth="2" fill="white" />
                {/* Chimney dot */}
                <Circle cx="100" cy="50" r="4" fill="black" />
            </Svg>
        </View>
    );
}

// ── Generic MapPin SVG Component (Matches user image: Black pin, White dot) ──
function MapPinIcon({ size = 24 }) {
    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            {/* Pin Body - Black */}
            <Path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                fill="black"
            />
            {/* Inner White Circle */}
            <Circle cx="12" cy="9" r="4" fill="white" />
            {/* Inner Black Dot - Change r="2.5" to make it bigger/smaller */}
            <Circle cx="12" cy="9" r="2.5" fill="black" />
        </Svg>
    );
}

// ── Illustration for Slide 2: Map SVG with Location Pins ──
function MapIllustration({ scale }) {
    const containerSz = scale(256);

    return (
        <View
            style={{
                width: containerSz,
                height: containerSz,
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <View style={{ position: "relative", width: scale(200), height: scale(200) }}>
                <Svg width="100%" height="100%" viewBox="0 0 200 200" fill="none">
                    {/* Map rectangle background */}
                    <Rect x="20" y="20" width="160" height="160" rx="8" stroke="black" strokeWidth="3" fill="white" />
                    {/* Chart Line Path */}
                    <Path d="M20 50L60 90L100 60L140 100L180 70" stroke="black" strokeWidth="2" fill="none" />
                    {/* Data Points */}
                    <Circle cx="60" cy="90" r="6" fill="black" stroke="white" strokeWidth="1" />
                    <Circle cx="100" cy="60" r="6" fill="black" stroke="white" strokeWidth="1" />
                    <Circle cx="140" cy="100" r="6" fill="black" stroke="white" strokeWidth="1" />
                </Svg>

                {/* Location Pins - overlaid absolutely matching Figma coordinates */}
                {/* Pin 1: positioned "outside the box" per user request */}
                <View style={{ position: "absolute", top: scale(-5), left: scale(-4) }}>
                    <MapPinIcon size={scale(30)} />
                </View>
                {/* Removed extra pins per user request to match single-location visual */}
            </View>
        </View>
    );
}

export default function OnboardingScreen({ onFinish }) {
    const { scale, verticalScale, width } = useResponsiveScale();

    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef(null);

    useEffect(() => {
        const backAction = () => {
            if (currentIndex > 0) {
                const prevIndex = currentIndex - 1;
                flatListRef.current?.scrollToIndex({ index: prevIndex });
                setCurrentIndex(prevIndex);
                return true;
            }
            return false;
        };

        const backHandler = BackHandler.addEventListener(
            "hardwareBackPress",
            backAction
        );

        return () => backHandler.remove();
    }, [currentIndex]);

    const handleNext = () => {
        if (currentIndex < slides.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
            setCurrentIndex(currentIndex + 1);
        } else {
            onFinish();
        }
    };

    const handleSkip = () => {
        onFinish();
    };

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    const viewabilityConfig = useRef({
        viewAreaCoveragePercentThreshold: 50,
    }).current;

    const renderSlide = ({ item, index }) => (
        <View
            style={{
                width,
                flex: 1,
                backgroundColor: "#ffffff",
                paddingTop: verticalScale(64), // Figma: pt-16 = 64px
                paddingHorizontal: scale(32), // Figma: px-8 = 32px
            }}
        >
            {/* Illustration + Text — centered vertically in the flex-1 area */}
            <View style={tw`flex-1 items-center justify-center`}>
                {/* Illustration — Figma: w-64 h-64 mb-12 */}
                <View style={{ marginBottom: verticalScale(48) }}>
                    {item.illustration === "home" ? (
                        <HouseIllustration scale={scale} />
                    ) : (
                        <MapIllustration scale={scale} />
                    )}
                </View>

                {/* Title — Figma: text-3xl text-center mb-4 */}
                <Text
                    style={{
                        fontSize: scale(25), // Decreased from 30px
                        fontFamily: FONTS.regular,
                        color: "#000000",
                        textAlign: "center",
                        marginBottom: verticalScale(16), // mb-4 = 16px
                    }}
                >
                    {item.title}
                </Text>

                {/* Subtitle — Figma: text-center text-gray-600 mb-12 px-4 */}
                <Text
                    style={{
                        fontSize: scale(13.5), // Decreased from 16px
                        fontFamily: FONTS.regular,
                        color: "#555555", // gray-600
                        textAlign: "center",
                        marginBottom: verticalScale(48), // mb-12 = 48px
                        paddingHorizontal: scale(16), // px-4 = 16px
                    }}
                >
                    {item.subtitle}
                </Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={tw`flex-1 bg-white`} edges={["top", "bottom"]}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#ffffff"
                translucent={Platform.OS === "android"}
            />

            {/* Slides */}
            <View style={tw`flex-1`}>
                <FlatList
                    ref={flatListRef}
                    data={slides}
                    renderItem={renderSlide}
                    keyExtractor={(item) => item.id}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onViewableItemsChanged={onViewableItemsChanged}
                    viewabilityConfig={viewabilityConfig}
                    bounces={false}
                />
            </View>

            {/* Bottom Section — Figma: pb-8 space-y-4 */}
            <View
                style={{
                    paddingHorizontal: scale(32), // Figma: px-8
                    paddingBottom: verticalScale(32), // Figma: pb-8 = 32px
                }}
            >
                {/* Next / Get Started Button — Figma: bg-black py-4 rounded-xl */}
                <TouchableOpacity
                    onPress={handleNext}
                    style={{
                        backgroundColor: "#000000",
                        paddingVertical: verticalScale(16), // py-4 = 16px
                        borderRadius: scale(12), // rounded-xl = 12px
                        alignItems: "center",
                        marginBottom: verticalScale(16), // space-y-4 = 16px
                    }}
                    activeOpacity={0.8}
                >
                    <Text
                        style={{
                            color: "#ffffff",
                            fontSize: scale(16),
                            fontFamily: FONTS.medium,
                        }}
                    >
                        {currentIndex < slides.length - 1 ? "Next" : "Get started"}
                    </Text>
                </TouchableOpacity>

                {/* Skip — Figma: text-gray-600 py-2 (only on slide 1) */}
                {currentIndex < slides.length - 1 && (
                    <TouchableOpacity
                        onPress={handleSkip}
                        style={{
                            alignItems: "center",
                            paddingVertical: verticalScale(8), // py-2 = 8px
                        }}
                    >
                        <Text
                            style={{
                                color: "#555555", // gray-600
                                fontSize: scale(16),
                                fontFamily: FONTS.regular,
                            }}
                        >
                            Skip
                        </Text>
                    </TouchableOpacity>
                )}

                {/* Pagination Dots — Figma: gap-2 pt-2, w-2 h-2 */}
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: scale(8), // gap-2 = 8px
                        paddingTop: verticalScale(8), // pt-2 = 8px
                    }}
                >
                    {slides.map((_, index) => (
                        <View
                            key={index}
                            style={{
                                width: scale(8), // w-2 = 8px (fixed size in Figma)
                                height: scale(8), // h-2 = 8px
                                borderRadius: scale(4),
                                backgroundColor:
                                    currentIndex === index
                                        ? "#000000" // bg-black
                                        : "#d1d5db", // bg-gray-300
                            }}
                        />
                    ))}
                </View>
            </View>
        </SafeAreaView>
    );
}
