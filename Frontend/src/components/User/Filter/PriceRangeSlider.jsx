import React, { useState, useRef, useEffect } from "react";
import {
    View,
    Text,
    Animated,
    PanResponder,
    TextInput,
    StyleSheet,
} from "react-native";
import * as Haptics from "expo-haptics";
import { FONTS } from "../../Common/Fonts/FontConfig";

// ── Constants ───────────────────────────────────────────────────────────────
const HISTOGRAM_BARS = [5, 12, 25, 40, 55, 85, 100, 80, 60, 45, 30, 20, 15, 10, 5];
const STEPS = HISTOGRAM_BARS.length;
const PRICE_MIN = 0;
const PRICE_MAX = 100000000;

const stepToPrice = (step) => Math.round(PRICE_MIN + (step / (STEPS - 1)) * (PRICE_MAX - PRICE_MIN));
const priceToStep = (price) => Math.round(((price - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * (STEPS - 1));
const stepToPos = (step, totalWidth) => (step + 0.5) * (totalWidth / STEPS);
const barInRange = (i, minPrice, maxPrice) => {
    const s_min = priceToStep(minPrice);
    const s_max = priceToStep(maxPrice);
    return i >= s_min && i <= s_max;
};

export default function PriceRangeSlider({
    minPrice,
    maxPrice,
    onMinChange,
    onMaxChange,
    isDarkMode,
    scale,
    verticalScale
}) {
    const [trackWidth, setTrackWidth] = useState(280);

    const minStep = priceToStep(minPrice);
    const maxStep = priceToStep(maxPrice);

    const minAnim = useRef(new Animated.Value(stepToPos(minStep, trackWidth))).current;
    const maxAnim = useRef(new Animated.Value(stepToPos(maxStep, trackWidth))).current;

    useEffect(() => {
        minAnim.setValue(stepToPos(minStep, trackWidth));
        maxAnim.setValue(stepToPos(maxStep, trackWidth));
    }, [trackWidth]);

    const animateTo = (anim, toValue) => {
        Animated.spring(anim, {
            toValue,
            useNativeDriver: false,
            tension: 200,
            friction: 20,
        }).start();
    };

    const barAnims = useRef(
        HISTOGRAM_BARS.map((_, i) =>
            new Animated.Value(barInRange(i, minPrice, maxPrice) ? 1 : 0)
        )
    ).current;

    const updateBarAnims = (newMin, newMax) => {
        HISTOGRAM_BARS.forEach((_, i) => {
            const inRange = i >= newMin && i <= newMax;
            Animated.timing(barAnims[i], {
                toValue: inRange ? 1 : 0,
                duration: 100,
                useNativeDriver: false,
            }).start();
        });
    };

    const minStepRef = useRef(minStep);
    const maxStepRef = useRef(maxStep);
    const minStartRef = useRef(0);
    const maxStartRef = useRef(0);

    const minPan = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                minStartRef.current = minStepRef.current;
            },
            onPanResponderMove: (_, gs) => {
                const stepWidth = trackWidth / STEPS;
                const deltaSteps = gs.dx / stepWidth;
                const rawStep = minStartRef.current + Math.round(deltaSteps);
                const newStep = Math.max(0, Math.min(maxStepRef.current - 1, rawStep));
                if (newStep !== minStepRef.current) {
                    minStepRef.current = newStep;
                    animateTo(minAnim, stepToPos(newStep, trackWidth));
                    updateBarAnims(newStep, maxStepRef.current);
                    onMinChange(stepToPrice(newStep));
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }
            },
        })
    ).current;

    const maxPan = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                maxStartRef.current = maxStepRef.current;
            },
            onPanResponderMove: (_, gs) => {
                const stepWidth = trackWidth / STEPS;
                const deltaSteps = gs.dx / stepWidth;
                const rawStep = maxStartRef.current + Math.round(deltaSteps);
                const newStep = Math.max(minStepRef.current + 1, Math.min(STEPS - 1, rawStep));
                if (newStep !== maxStepRef.current) {
                    maxStepRef.current = newStep;
                    animateTo(maxAnim, stepToPos(newStep, trackWidth));
                    updateBarAnims(minStepRef.current, newStep);
                    onMaxChange(stepToPrice(newStep));
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }
            },
        })
    ).current;

    useEffect(() => {
        const newMinStep = priceToStep(minPrice);
        if (newMinStep !== minStepRef.current) {
            minStepRef.current = newMinStep;
            animateTo(minAnim, stepToPos(newMinStep, trackWidth));
            updateBarAnims(newMinStep, maxStepRef.current);
        }
    }, [minPrice]);

    useEffect(() => {
        const newMaxStep = priceToStep(maxPrice);
        if (newMaxStep !== maxStepRef.current) {
            maxStepRef.current = newMaxStep;
            animateTo(maxAnim, stepToPos(newMaxStep, trackWidth));
            updateBarAnims(minStepRef.current, newMaxStep);
        }
    }, [maxPrice]);

    const THUMB_SIZE = scale(15);
    const TRACK_HEIGHT = verticalScale(16);

    return (
        <View>
            <View
                style={{
                    flexDirection: "row",
                    alignItems: "flex-end",
                    height: verticalScale(44),
                    marginBottom: verticalScale(6),
                    width: '100%',
                }}
                onLayout={(e) => {
                    setTrackWidth(e.nativeEvent.layout.width);
                }}
            >
                {HISTOGRAM_BARS.map((h, i) => {
                    const animatedColor = barAnims[i].interpolate({
                        inputRange: [0, 1],
                        outputRange: [
                            isDarkMode ? "#111111" : "#f3f4f6",
                            isDarkMode ? "#E5E5E5" : "#111111",
                        ],
                    });
                    return (
                        <Animated.View
                            key={i}
                            style={{
                                flex: 1,
                                height: `${(h / 70) * 100}%`,
                                backgroundColor: animatedColor,
                                borderTopLeftRadius: 2,
                                borderTopRightRadius: 2,
                                marginHorizontal: 1,
                            }}
                        />
                    );
                })}
            </View>

            <View
                style={{
                    height: Math.max(THUMB_SIZE, TRACK_HEIGHT),
                    marginTop: verticalScale(-4),
                    marginBottom: verticalScale(20),
                    width: '100%',
                }}
            >
                <View
                    style={{
                        position: 'absolute',
                        top: (Math.max(THUMB_SIZE, TRACK_HEIGHT) - TRACK_HEIGHT) / 2,
                        left: 0,
                        right: 0,
                        height: TRACK_HEIGHT,
                        borderRadius: TRACK_HEIGHT / 2,
                        backgroundColor: isDarkMode ? "#2A2A2A" : "#e2e8f0",
                    }}
                />

                <Animated.View
                    style={{
                        position: 'absolute',
                        top: (Math.max(THUMB_SIZE, TRACK_HEIGHT) - TRACK_HEIGHT) / 2,
                        left: minAnim,
                        width: Animated.subtract(maxAnim, minAnim),
                        height: TRACK_HEIGHT,
                        backgroundColor: isDarkMode ? "#e2e8f0" : "#1A1A1A",
                    }}
                />

                <Animated.View
                    {...minPan.panHandlers}
                    style={{
                        position: 'absolute',
                        top: (Math.max(THUMB_SIZE, TRACK_HEIGHT) - THUMB_SIZE) / 2,
                        width: THUMB_SIZE,
                        height: THUMB_SIZE,
                        borderRadius: THUMB_SIZE / 2,
                        backgroundColor: '#ffffff',
                        borderWidth: 0.5,
                        borderColor: isDarkMode ? '#2A2A2A' : '#e2e8f0',
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.2,
                        shadowRadius: 4,
                        elevation: 5,
                        left: Animated.subtract(minAnim, THUMB_SIZE / 2),
                    }}
                />

                <Animated.View
                    {...maxPan.panHandlers}
                    style={{
                        position: 'absolute',
                        top: (Math.max(THUMB_SIZE, TRACK_HEIGHT) - THUMB_SIZE) / 2,
                        width: THUMB_SIZE,
                        height: THUMB_SIZE,
                        borderRadius: THUMB_SIZE / 2,
                        backgroundColor: '#ffffff',
                        borderWidth: 0.5,
                        borderColor: isDarkMode ? '#2A2A2A' : '#e2e8f0',
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.2,
                        shadowRadius: 4,
                        elevation: 5,
                        left: Animated.subtract(maxAnim, THUMB_SIZE / 2),
                    }}
                />
            </View>

            <View style={{ flexDirection: "row", gap: scale(12) }}>
                <View
                    style={{
                        flex: 1,
                        borderWidth: 1,
                        borderColor: isDarkMode ? "#2A2A2A" : "#e2e8f0",
                        borderRadius: scale(10),
                        paddingHorizontal: scale(12),
                        paddingVertical: verticalScale(10),
                        backgroundColor: isDarkMode ? "#111111" : "#ffffff",
                    }}
                >
                    <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: "#94a3b8", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: verticalScale(4) }}>Min Price</Text>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <Text style={{ fontSize: scale(14), fontFamily: FONTS.semiBold, color: isDarkMode ? "#e2e8f0" : "#1A1A1A", marginRight: scale(4) }}>₹</Text>
                        <TextInput
                            value={String(minPrice)}
                            onChangeText={(t) => {
                                const v = parseInt(t, 10);
                                if (!isNaN(v) && v >= PRICE_MIN && v < maxPrice) onMinChange(v);
                                if (t === "") onMinChange(PRICE_MIN);
                            }}
                            keyboardType="number-pad"
                            style={{ flex: 1, fontSize: scale(14), fontFamily: FONTS.semiBold, color: isDarkMode ? "#e2e8f0" : "#1A1A1A", padding: 0 }}
                        />
                    </View>
                </View>

                <View
                    style={{
                        flex: 1,
                        borderWidth: 1,
                        borderColor: isDarkMode ? "#2A2A2A" : "#e2e8f0",
                        borderRadius: scale(10),
                        paddingHorizontal: scale(12),
                        paddingVertical: verticalScale(10),
                        backgroundColor: isDarkMode ? "#111111" : "#ffffff",
                    }}
                >
                    <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: "#94a3b8", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: verticalScale(4) }}>Max Price</Text>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <Text style={{ fontSize: scale(14), fontFamily: FONTS.semiBold, color: isDarkMode ? "#e2e8f0" : "#1A1A1A", marginRight: scale(4) }}>₹</Text>
                        <TextInput
                            value={String(maxPrice)}
                            onChangeText={(t) => {
                                const v = parseInt(t, 10);
                                if (!isNaN(v) && v <= PRICE_MAX && v > minPrice) onMaxChange(v);
                                if (t === "") onMaxChange(PRICE_MAX);
                            }}
                            keyboardType="number-pad"
                            style={{ flex: 1, fontSize: scale(14), fontFamily: FONTS.semiBold, color: isDarkMode ? "#e2e8f0" : "#1A1A1A", padding: 0 }}
                        />
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({});
