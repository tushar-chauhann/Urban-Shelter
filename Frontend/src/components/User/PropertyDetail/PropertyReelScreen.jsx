import React, { useState, useRef, useCallback, useContext, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    StatusBar,
    Dimensions,
    Animated,
    FlatList,
    StyleSheet,
    Easing,
    BackHandler,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Rect, Defs, LinearGradient, Stop } from "react-native-svg";
import * as Haptics from "expo-haptics";
import { Video } from "expo-av";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import PropertyFullDetails from "./PropertyFullDetails";
import { ThemeContext } from "../../../context/ThemeContext";
import { usePropertyReel } from "../../../hooks/usePropertyReel";
import SearchFilterScreen from "../Filter/SearchFilterScreen";

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get("window");

// ── Icons ──────────────────────────────────────────────────────────────────────

// ── Icons ──────────────────────────────────────────────────────────────────────


const HeartIcon = ({ size, color, filled }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"}>
        <Path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const ShareIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98M21 7a3 3 0 11-6 0 3 3 0 016 0zM7 12a3 3 0 11-6 0 3 3 0 016 0zM21 17a3 3 0 11-6 0 3 3 0 016 0z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const SearchIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const CloseIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M18 6L6 18M6 6l12 12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const PhoneIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M22 16.92v3a2 2 0 01-2.18 2 19.86 19.86 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.86 19.86 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const InfoIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M12 16v-4m0-4h.01M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const WhatsAppIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" fill={color} />
    </Svg>
);

const BedIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M3 7v10M21 7v10M2 11h20M7 7v7M17 7v7M7 11h10" />
    </Svg>
);

const BathIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M9 6a3 3 0 013 3v1M6 10v7a2 2 0 002 2h8a2 2 0 002-2v-7M6 10H5a1 1 0 01-1-1v-1a1 1 0 011-1h1M18 10h1a1 1 0 001-1v-1a1 1 0 00-1-1h-1M10 21v-2M14 21v-2" />
    </Svg>
);

const AreaIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18" />
    </Svg>
);

const MuteIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const UnmuteIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

// ── Flying Heart Animation Component ────────────────────────────────────────
function FlyingHeart({ x, y, heartIconX, heartIconY, onDone }) {
    const scale = useRef(new Animated.Value(0)).current;
    const opacity = useRef(new Animated.Value(1)).current;
    const translateX = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        const dx = heartIconX - x;
        const dy = heartIconY - y;
        Animated.sequence([
            // 1. Pop in at tap position
            Animated.spring(scale, {
                toValue: 1,
                friction: 4,
                tension: 80,
                useNativeDriver: true,
            }),
            // 2. Pause briefly
            Animated.delay(300),
            // 3. Fly toward the heart icon while fading
            Animated.parallel([
                Animated.timing(translateX, {
                    toValue: dx,
                    duration: 600,
                    easing: Easing.in(Easing.quad),
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: dy,
                    duration: 600,
                    easing: Easing.in(Easing.quad),
                    useNativeDriver: true,
                }),
                Animated.timing(scale, {
                    toValue: 0.3,
                    duration: 600,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 600,
                    useNativeDriver: true,
                }),
            ]),
        ]).start(() => onDone());
    }, []);

    return (
        <Animated.View
            pointerEvents="none"
            style={{
                position: "absolute",
                left: x - 40,
                top: y - 40,
                width: 80,
                height: 80,
                alignItems: "center",
                justifyContent: "center",
                transform: [{ scale }, { translateX }, { translateY }],
                opacity,
                zIndex: 99,
            }}
        >
            <Svg width={80} height={80} viewBox="0 0 24 24" fill="#ff3b5c">
                <Path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="#ff3b5c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
        </Animated.View>
    );
}

// ── Single Reel Item ──────────────────────────────────────────────────────────
// All overlay UI is INSIDE this component so it scrolls with the video.

function ReelItem({ item, index, activeIndex, totalCount, insets, scale, verticalScale, onBack, onOpenDetails, detailsVisible, globalMuted, setGlobalMuted, setSearchVisible }) {
    const isActive = index === activeIndex && !detailsVisible;
    const [isFavorite, setIsFavorite] = useState(false);
    const [flyingHearts, setFlyingHearts] = useState([]);
    const [isPaused, setIsPaused] = useState(false);
    const [showMuteIndicator, setShowMuteIndicator] = useState(false);
    const indicatorFade = useRef(new Animated.Value(0)).current;
    const indicatorScale = useRef(new Animated.Value(0.5)).current;
    const videoRef = useRef(null);
    const lastTapRef = useRef(0);
    // Ref to the position of the heart icon (top-left action stack, first icon)
    const heartIconRef = useRef({ x: 40, y: 80 });
    const prop = item.property;

    const toggleFavorite = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setIsFavorite(f => !f);
    };

    const handleVideoPress = (evt) => {
        const now = Date.now();
        const DOUBLE_TAP_DELAY = 300;
        if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
            // Double tap detected
            const { locationX, locationY } = evt.nativeEvent;
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            if (!isFavorite) setIsFavorite(true);
            const id = now;
            setFlyingHearts(prev => [...prev, { id, x: locationX, y: locationY }]);
        } else {
            // Single tap: toggle mute after a short debounce
            setTimeout(() => {
                if (Date.now() - lastTapRef.current >= DOUBLE_TAP_DELAY) {
                    setGlobalMuted(prevMuted => {
                        const newMuted = !prevMuted;
                        // Visual Feedback
                        setShowMuteIndicator(true);
                        indicatorFade.setValue(1);
                        indicatorScale.setValue(0.7);

                        // Pop animation
                        Animated.parallel([
                            Animated.spring(indicatorScale, {
                                toValue: 1,
                                friction: 5,
                                useNativeDriver: true,
                            }),
                            Animated.timing(indicatorFade, {
                                toValue: 0,
                                duration: 800,
                                delay: 600,
                                useNativeDriver: true,
                            })
                        ]).start(() => setShowMuteIndicator(false));

                        return newMuted;
                    });
                }
            }, DOUBLE_TAP_DELAY);
        }
        lastTapRef.current = now;
    };

    const removeHeart = (id) => {
        setFlyingHearts(prev => prev.filter(h => h.id !== id));
    };

    return (
        <View style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT, backgroundColor: "black" }}>
            {/* ── VIDEO ── */}
            <TouchableOpacity
                activeOpacity={1}
                onPress={handleVideoPress}
                onLongPress={() => setIsPaused(true)}
                onPressOut={() => setIsPaused(false)}
                delayLongPress={250}
                style={StyleSheet.absoluteFill}
            >
                <Video
                    ref={videoRef}
                    source={{ uri: item.videoUri }}
                    style={StyleSheet.absoluteFill}
                    resizeMode="cover"
                    isLooping
                    shouldPlay={isActive && !isPaused}
                    isMuted={globalMuted}
                    posterSource={{ uri: prop?.image }}
                    usePoster={true}
                    posterStyle={{ resizeMode: "cover" }}
                />
            </TouchableOpacity>

            {/* ── PAUSE INDICATOR ── */}
            {isPaused && (
                <View
                    pointerEvents="none"
                    style={{
                        position: "absolute",
                        top: SCREEN_HEIGHT / 2 - scale(22.5),
                        left: SCREEN_WIDTH / 2 - scale(22.5),
                        width: scale(45),
                        height: scale(45),
                        borderRadius: scale(22.5),
                        backgroundColor: "rgba(0,0,0,0.5)",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 100,
                        borderWidth: 1,
                        borderColor: "rgba(255,255,255,0.1)",
                    }}
                >
                    <Svg width={scale(18)} height={scale(18)} viewBox="0 0 24 24" fill="none">
                        <Path d="M10 4H6v16h4V4zM18 4h-4v16h4V4z" fill="#ffffff" />
                    </Svg>
                </View>
            )}

            {/* ── MUTE INDICATOR ── */}
            {showMuteIndicator && (
                <Animated.View
                    pointerEvents="none"
                    style={{
                        position: "absolute",
                        top: SCREEN_HEIGHT / 2 - scale(22.5),
                        left: SCREEN_WIDTH / 2 - scale(22.5),
                        width: scale(45),
                        height: scale(45),
                        borderRadius: scale(22.5),
                        backgroundColor: "rgba(0,0,0,0.5)",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: indicatorFade,
                        transform: [{ scale: indicatorScale }],
                        zIndex: 100,
                        borderWidth: 1,
                        borderColor: "rgba(255,255,255,0.1)",
                    }}
                >
                    {globalMuted ? (
                        <MuteIcon size={scale(18)} color="#ffffff" />
                    ) : (
                        <UnmuteIcon size={scale(18)} color="#ffffff" />
                    )}
                </Animated.View>
            )}

            {/* ── FLYING HEARTS ── */}
            {flyingHearts.map(h => (
                <FlyingHeart
                    key={h.id}
                    x={h.x}
                    y={h.y}
                    heartIconX={heartIconRef.current.x}
                    heartIconY={heartIconRef.current.y}
                    onDone={() => removeHeart(h.id)}
                />
            ))}
            {/* ── BOTTOM GRADIENT ── */}
            <View style={[StyleSheet.absoluteFill, { justifyContent: "flex-end", pointerEvents: "none" }]}>
                <View style={{ height: "60%" }}>
                    <Svg height="100%" width="100%">
                        <Defs>
                            <LinearGradient id={`grad_${index}`} x1="0" y1="0" x2="0" y2="1">
                                <Stop offset="0" stopColor="transparent" stopOpacity="0" />
                                <Stop offset="0.6" stopColor="#000000" stopOpacity="0.5" />
                                <Stop offset="1" stopColor="#000000" stopOpacity="0.95" />
                            </LinearGradient>
                        </Defs>
                        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#grad_${index})`} />
                    </Svg>
                </View>
            </View>

            {/* ── TOP ACTION BUTTONS (Left Stack) ── */}
            <View
                style={{
                    position: "absolute",
                    top: insets.top + verticalScale(20),
                    left: scale(20),
                    gap: verticalScale(15),
                    zIndex: 20,
                }}
                onLayout={(e) => {
                    const { x, y, width, height } = e.nativeEvent.layout;
                    heartIconRef.current = { x: x + width / 2, y: y + height / 6 };
                }}
            >
                {[
                    { icon: HeartIcon, onPress: toggleFavorite, active: isFavorite },
                    { icon: SearchIcon, onPress: () => setSearchVisible(true) },
                    { icon: ShareIcon, onPress: () => { } },
                ].map((action, i) => (
                    <TouchableOpacity
                        key={i}
                        onPress={action.onPress}
                        style={{
                            width: scale(45),
                            height: scale(45),
                            borderRadius: scale(22.5),
                            backgroundColor: "rgba(0,0,0,0.5)",
                            alignItems: "center",
                            justifyContent: "center",
                            borderWidth: 1,
                            borderColor: "rgba(255,255,255,0.1)",
                        }}
                    >
                        <action.icon size={scale(18)} color="#ffffff" filled={action.active} />
                    </TouchableOpacity>
                ))}
            </View>

            {/* ── CLOSE BUTTON (Right) ── */}
            <View
                style={{
                    position: "absolute",
                    top: insets.top + verticalScale(20),
                    right: scale(20),
                    zIndex: 20,
                }}
            >
                <TouchableOpacity
                    onPress={onBack}
                    style={{
                        width: scale(38),
                        height: scale(38),
                        borderRadius: scale(19),
                        backgroundColor: "rgba(0,0,0,0.5)",
                        alignItems: "center",
                        justifyContent: "center",
                        borderWidth: 1,
                        borderColor: "rgba(255,255,255,0.1)",
                    }}
                >
                    <CloseIcon size={scale(20)} color="#ffffff" />
                </TouchableOpacity>
            </View>



            {/* ── PROPERTY INFO AND ACTION BAR ── */}
            <View
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    paddingBottom: Math.max(insets.bottom + verticalScale(15), verticalScale(25)),
                    paddingHorizontal: scale(20),
                    zIndex: 20,
                }}
            >
                {/* Info Text Row */}
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: verticalScale(25) }}>
                    <View style={{ flex: 1, marginRight: scale(10) }}>
                        <Text style={{ fontSize: scale(11), color: "#ffffff", opacity: 0.8, fontFamily: FONTS.medium, marginBottom: verticalScale(-0.1), marginLeft: scale(10) }}>
                            Intelligence Active
                        </Text>
                        <Text style={{ fontSize: scale(26), color: "#ffffff", fontFamily: FONTS.serifBold, marginBottom: verticalScale(4) }}>
                            {prop?.title || "Property Title"}
                        </Text>
                        <Text style={{ fontSize: scale(13), color: "#ffffff", opacity: 0.8, fontFamily: FONTS.regular }}>
                            {prop?.location || "Mumbai"} · 0.0K views
                        </Text>
                    </View>
                    <View style={{ alignItems: "flex-end" }}>
                        <Text style={{ fontSize: scale(22), color: "#ffffff", fontFamily: FONTS.bold }}>
                            {prop?.price || "₹0.00 Cr"}
                        </Text>
                        <Text style={{ fontSize: scale(9.5), color: "#22c55e", fontFamily: FONTS.bold, marginTop: verticalScale(4), marginBottom: verticalScale(2), letterSpacing: 0.5 }}>
                            EXCLUSIVE ACCESS
                        </Text>
                    </View>
                </View>

                {/* Bottom Action Bar */}
                <View style={{ flexDirection: "row", gap: scale(8) }}>
                    <TouchableOpacity
                        onPress={() => onOpenDetails(prop)}
                        style={{
                            flex: 1,
                            height: verticalScale(55),
                            borderWidth: 0.3,
                            borderColor: "rgba(255,255,255,0.15)",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "rgba(255,255,255,0.05)",
                            gap: scale(6),
                        }}
                    >
                        <InfoIcon size={scale(16)} color="#ffffff" />
                        <Text style={{ color: "white", fontSize: scale(10), fontFamily: FONTS.semiBold }}>DETAILS</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={{
                            flex: 1,
                            height: verticalScale(55),
                            borderWidth: 0.3,
                            borderColor: "rgba(255,255,255,0.15)",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "rgba(255,255,255,0.05)",
                            gap: scale(6),
                        }}
                    >
                        <PhoneIcon size={scale(16)} color="#ffffff" />
                        <Text style={{ color: "white", fontSize: scale(10), fontFamily: FONTS.semiBold }}>DIRECT LINE</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={{
                            flex: 1,
                            height: verticalScale(55),
                            backgroundColor: "#00d856",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: scale(6),
                        }}
                    >
                        <WhatsAppIcon size={scale(16)} color="#000000" />
                        <Text style={{ color: "black", fontSize: scale(10), fontFamily: FONTS.semiBold }}>WHATSAPP</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

export default function PropertyReelScreen({ property, onBack }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme } = useContext(ThemeContext);
    const [globalMuted, setGlobalMuted] = useState(false);
    const [searchVisible, setSearchVisible] = useState(false);

    // ── Hardware back button ──
    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (onBack) { onBack(); return true; }
            return false;
        });
        return () => sub.remove();
    }, [onBack]);

    const {
        activeIndex,
        setActiveIndex,
        detailsVisible,
        detailProperty,
        slideAnim,
        reelData,
        viewabilityConfig,
        onViewableItemsChanged,
        openDetails,
        closeDetails
    } = usePropertyReel(property);

    // If NO video, render plain details
    const hasVideos = property?.videos && property.videos.length > 0;
    if (!hasVideos) {
        return <PropertyFullDetails property={property} onBack={onBack} />;
    }

    // ── Render each reel (ALL UI inside the item) ──
    const renderReelItem = useCallback(({ item, index }) => (
        <ReelItem
            key={item.id}
            item={item}
            index={index}
            activeIndex={activeIndex}
            totalCount={reelData.length}
            insets={insets}
            scale={scale}
            verticalScale={verticalScale}
            onBack={onBack}
            onOpenDetails={openDetails}
            detailsVisible={detailsVisible}
            globalMuted={globalMuted}
            setGlobalMuted={setGlobalMuted}
            setSearchVisible={setSearchVisible}
        />
    ), [activeIndex, reelData.length, insets, scale, verticalScale, onBack, openDetails, detailsVisible, globalMuted, setGlobalMuted]);

    return (
        <View style={tw`flex-1 bg-black`}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {/* ── FULL-SCREEN VERTICAL REEL SCROLL ── */}
            <FlatList
                data={reelData}
                renderItem={renderReelItem}
                keyExtractor={(item) => item.id}
                // ── Instagram-style paging ──
                pagingEnabled
                snapToInterval={SCREEN_HEIGHT}
                snapToAlignment="start"
                decelerationRate="fast"
                disableIntervalMomentum
                // ── Performance ──
                removeClippedSubviews={false}
                showsVerticalScrollIndicator={false}
                getItemLayout={(_, i) => ({
                    length: SCREEN_HEIGHT,
                    offset: SCREEN_HEIGHT * i,
                    index: i,
                })}
                // ── Auto-play / pause-on-scroll ──
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={viewabilityConfig}
            />

            {/* ── PROPERTY DETAILS BOTTOM SHEET ── */}
            {detailsVisible && (
                <View style={[tw`absolute inset-0 z-50`, { backgroundColor: "rgba(0,0,0,0.5)" }]}>
                    <TouchableOpacity style={{ flex: 1 }} onPress={closeDetails} activeOpacity={1} />
                    <Animated.View
                        style={{
                            transform: [{ translateY: slideAnim }],
                            flex: 1,
                        }}
                    >
                        <PropertyFullDetails property={detailProperty} onBack={closeDetails} />
                    </Animated.View>
                </View>
            )}

            {/* ── SEARCH FILTER OVERLAY ── */}
            <SearchFilterScreen
                visible={searchVisible}
                onClose={() => setSearchVisible(false)}
            />
        </View>
    );
}