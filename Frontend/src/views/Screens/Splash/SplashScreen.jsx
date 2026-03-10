import React, { useEffect, useRef } from "react";
import {
    View,
    StatusBar,
    Animated,
    Text,
    Platform,
    StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import tw from "twrnc";
import { FONTS } from "../../../components/Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export default function SplashScreen() {
    const { scale, verticalScale } = useResponsiveScale();
    const shimmerAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.timing(shimmerAnim, {
                toValue: 1,
                duration: 2000,
                useNativeDriver: true,
            })
        ).start();
    }, []);

    const translateX = shimmerAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-scale(300), scale(300)],
    });

    return (
        <SafeAreaView style={tw`flex-1 bg-white`} edges={["top", "bottom"]}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#ffffff"
                translucent={Platform.OS === "android"}
            />

            <View style={tw`flex-1 justify-center items-center`}>
                <View style={[tw`justify-center items-center`, { paddingHorizontal: scale(32) }]}>
                    {/* Content Wrapper for Shimmer */}
                    <View style={{ alignItems: "center", position: "relative", overflow: "hidden" }}>

                        {/* Logo & Text Content */}
                        <View style={{ alignItems: "center" }}>
                            {/* House Icon Box */}
                            <View
                                style={{
                                    width: scale(64),
                                    height: scale(64),
                                    borderRadius: scale(16),
                                    backgroundColor: "#000000",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    marginBottom: verticalScale(24),
                                }}
                            >
                                <Svg width={scale(32)} height={scale(32)} viewBox="0 0 32 32" fill="white">
                                    <Path d="M16 4L4 12v16h8v-8h8v8h8V12L16 4z" />
                                </Svg>
                            </View>

                            {/* Title */}
                            <Text
                                style={{
                                    fontSize: scale(36),
                                    fontFamily: FONTS.regular,
                                    color: "#000000",
                                    letterSpacing: scale(-0.9),
                                    marginBottom: verticalScale(12),
                                    textAlign: "center",
                                }}
                            >
                                URBAN SHELTER
                            </Text>

                            {/* Tagline */}
                            <Text
                                style={{
                                    fontSize: scale(16),
                                    fontFamily: FONTS.regular,
                                    color: "#8A8A8E",
                                    textAlign: "center",
                                }}
                            >
                                Video‑first homes marketplace
                            </Text>
                        </View>

                        {/* Shimmer Overlay (The Shine) */}
                        <AnimatedLinearGradient
                            colors={["transparent", "rgba(255,255,255,0.0)", "rgba(255,255,255,0.6)", "rgba(255,255,255,0.0)", "transparent"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={[
                                StyleSheet.absoluteFill,
                                {
                                    transform: [{ translateX }],
                                    width: scale(300),
                                    // Make it look like a diagonal slice
                                    zIndex: 1,
                                }
                            ]}
                        />
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}
