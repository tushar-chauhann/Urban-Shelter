import React, { useContext, useEffect } from "react";
import {
    View,
    Text,
    StatusBar,
    Platform,
    ScrollView,
    TouchableOpacity,
    Image,
    FlatList,
    BackHandler,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Circle } from "react-native-svg";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

// ── Icons ──

const BackIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M19 12H5M12 19l-7-7 7-7"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);


const HeartIcon = ({ size, color, filled }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"}>
        <Path
            d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

const PlayIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5" />
        <Path d="M10 8l6 4-6 4V8z" fill={color} />
    </Svg>
);

const EyeIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.5" />
    </Svg>
);

/**
 * ViewAllScreen — Displays all properties for a category.
 * Matches Figma: list layout with horizontal cards, filter chips at top.
 *
 * Props:
 *  - section: { title, count, priceRange, properties }
 *  - category: "buy" | "rent" | "discover"
 *  - onBack: function to go back
 */
import { useViewAllLogic } from "../../../hooks/useViewAllLogic";

export default function ViewAllScreen({ section, category = "buy", onBack, navigate }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);

    // ── Hardware back button ──
    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (onBack) { onBack(); return true; }
            return false;
        });
        return () => sub.remove();
    }, [onBack]);

    const {
        filters,
        activeFilter,
        wishlist,
        handleFilterPress,
        toggleWishlist,
        handlePropertyPress,
        filteredProperties
    } = useViewAllLogic(section, category, navigate);

    const renderPropertyCard = ({ item: property, index }) => {
        const isLast = index === section.properties.length - 1;
        return (
            <View style={{ backgroundColor: theme.background }}>
                {/* Card row: thumbnail | details | heart */}
                <View
                    style={{
                        flexDirection: "row",
                        marginHorizontal: scale(24),
                        marginTop: verticalScale(16),
                        paddingBottom: verticalScale(15),
                        gap: scale(16),
                    }}
                >
                    {/* Thumbnail — Portrait, clickable → video reel */}
                    <TouchableOpacity
                        activeOpacity={0.9}
                        onPress={() => handlePropertyPress(property)}
                        style={{
                            width: scale(120),
                            height: scale(160),
                            backgroundColor: theme.card,
                            borderRadius: scale(16),
                            overflow: "hidden",
                            flexShrink: 0,
                        }}
                    >
                        <Image
                            source={{ uri: property.image }}
                            style={{ width: "100%", height: "100%" }}
                            contentFit="cover"
                            transition={200}
                        />
                        {/* Glassmorphism play button */}
                        <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, alignItems: "center", justifyContent: "center" }}>
                            <View
                                style={{
                                    width: scale(32),
                                    height: scale(32),
                                    borderRadius: scale(16),
                                    backgroundColor: "rgba(255,255,255,0.25)",
                                    borderWidth: 1.5,
                                    borderColor: "rgba(255,255,255,0.55)",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <PlayIcon size={scale(13)} color="#ffffff" />
                            </View>
                        </View>
                    </TouchableOpacity>

                    {/* Details panel — top-aligned, flex-1 */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => handlePropertyPress(property)}
                        style={{ flex: 1, paddingTop: verticalScale(2) }}
                    >
                        {/* Price */}
                        <Text
                            style={{
                                fontSize: scale(18),
                                fontFamily: FONTS.serif,
                                color: theme.text,
                                marginBottom: verticalScale(2),
                            }}
                        >
                            {property.price}
                        </Text>

                        {/* Title */}
                        <Text
                            style={{
                                fontSize: scale(11),
                                fontFamily: FONTS.bold,
                                color: theme.text,
                                letterSpacing: scale(0.5),
                                textTransform: "uppercase",
                                marginBottom: verticalScale(2),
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
                                color: "#9ca3af",
                                letterSpacing: scale(0.5),
                                textTransform: "uppercase",
                                marginBottom: verticalScale(12),
                            }}
                            numberOfLines={1}
                        >
                            {property.location}
                        </Text>

                        {/* Views + Separator + EXQUISITE */}
                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <EyeIcon size={scale(11)} color="#9ca3af" />
                            <Text
                                style={{
                                    fontSize: scale(9),
                                    fontFamily: FONTS.medium,
                                    color: "#9ca3af",
                                    marginLeft: scale(3),
                                }}
                            >
                                {property.views}
                            </Text>

                            {/* Separator line */}
                            <View
                                style={{
                                    width: 1,
                                    height: scale(10),
                                    backgroundColor: "#d1d5db",
                                    marginHorizontal: scale(8),
                                }}
                            />

                            <Text
                                style={{
                                    fontSize: scale(9),
                                    fontFamily: FONTS.bold,
                                    color: "#00A859",
                                    letterSpacing: scale(1),
                                    textTransform: "uppercase",
                                }}
                            >
                                EXQUISITE
                            </Text>
                        </View>
                    </TouchableOpacity>

                    {/* Heart icon — separate, self-start */}
                    <TouchableOpacity
                        onPress={() => toggleWishlist(property.id)}
                        activeOpacity={0.7}
                        style={{ paddingTop: verticalScale(2) }}
                    >
                        <HeartIcon
                            size={scale(20)}
                            color={wishlist[property.id] ? "#ef4444" : "#d1d5db"}
                            filled={wishlist[property.id]}
                        />
                    </TouchableOpacity>
                </View>

                {/* Full-width divider, skip last */}
                {!isLast && (
                    <View style={{ height: 0.5, backgroundColor: theme.border, width: "100%" }} />
                )}
            </View>
        );
    };


    return (
        <SafeAreaView style={[tw`flex-1`, { backgroundColor: theme.background }]} edges={["top"]}>
            <StatusBar
                barStyle={isDarkMode ? "light-content" : "dark-content"}
                backgroundColor={theme.background}
                translucent={Platform.OS === "android"}
            />

            {/* Header — back arrow + title */}
            <View
                style={{
                    paddingHorizontal: scale(24),
                    paddingTop: verticalScale(8),
                    paddingBottom: verticalScale(4),
                }}
            >
                <TouchableOpacity
                    onPress={onBack}
                    activeOpacity={0.7}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    style={{ marginBottom: verticalScale(8) }}
                >
                    <BackIcon size={scale(20)} color="#000000" />
                </TouchableOpacity>
                <Text
                    style={{
                        fontSize: scale(22),
                        fontFamily: FONTS.serif,
                        color: theme.text,
                        marginBottom: verticalScale(16),
                        letterSpacing: scale(-0.5),
                    }}
                >
                    {section.title}
                </Text>


            </View>

            {/* Filter Chips — horizontal scroll, fixed height to prevent stretching */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ flexGrow: 0, flexShrink: 0, marginBottom: verticalScale(12) }}
                contentContainerStyle={{
                    paddingHorizontal: scale(24),
                    paddingVertical: verticalScale(6),
                    gap: scale(8),
                    alignItems: "center",   // ← prevents vertical stretching of children
                }}
            >
                {filters.map((filter) => {
                    const isActive = activeFilter === filter;
                    return (
                        <TouchableOpacity
                            key={filter}
                            onPress={() => handleFilterPress(filter)}
                            activeOpacity={0.8}
                            style={{
                                paddingHorizontal: scale(16),
                                paddingVertical: verticalScale(8),
                                borderRadius: scale(25),
                                backgroundColor: isActive ? theme.text : theme.background,
                                borderWidth: 1,
                                borderColor: isActive ? theme.text : theme.border,
                                alignSelf: "flex-start",   // ← key fix: don't stretch vertically
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: scale(9),
                                    fontFamily: FONTS.bold,
                                    color: isActive ? theme.background : theme.text,
                                    letterSpacing: scale(1.5),
                                    textTransform: "uppercase",
                                }}
                            >
                                {filter}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>

            {/* Divider line after capsules */}
            <View style={{ height: 0.5, backgroundColor: theme.border, width: '100%' }} />



            {/* Property List */}
            <FlatList
                data={filteredProperties}
                renderItem={renderPropertyCard}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{
                    paddingTop: verticalScale(8),
                    paddingBottom: Math.max(insets.bottom + verticalScale(16), verticalScale(40)),
                }}
                showsVerticalScrollIndicator={false}
            />

        </SafeAreaView>
    );
}
