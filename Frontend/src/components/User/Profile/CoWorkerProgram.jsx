import React, { useContext, useEffect } from "react";
import { View, Text, TouchableOpacity, StatusBar, BackHandler, ImageBackground, StyleSheet, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import Svg, { Path, Rect, Circle } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

const { width } = Dimensions.get("window");

const GridIcon = ({ size, color }) => (
    <View style={{
        width: size * 1.5,
        height: size * 1.5,
        borderRadius: (size * 1.5) / 2,
        borderWidth: 1,
        borderColor: "rgba(22, 163, 74, 0.3)",
        backgroundColor: "#002211",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#16a34a",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.15,
        shadowRadius: 15,
        elevation: 10,
    }}>
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
            <Rect x="3" y="3" width="7" height="7" rx="1" />
            <Rect x="14" y="3" width="7" height="7" rx="1" />
            <Rect x="14" y="14" width="7" height="7" rx="1" />
            <Rect x="3" y="14" width="7" height="7" rx="1" />
        </Svg>
    </View>
);

const ShieldIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </Svg>
);

const GlobalIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <Circle cx="12" cy="12" r="10" />
        <Path d="M2 12h20" />
        <Path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </Svg>
);

const ArrowRightIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5">
        <Path d="M5 12h14" />
        <Path d="m12 5 7 7-7 7" />
    </Svg>
);

const FeatureCard = ({ icon, title, description, scale, verticalScale }) => (
    <View style={{
        backgroundColor: "rgba(0,0,0,0.4)",
        borderColor: "rgba(255,255,255,0.1)",
        borderWidth: 1,
        borderRadius: scale(8),
        padding: scale(16),
        flex: 1,
        minHeight: verticalScale(180),
    }}>
        <View style={{ marginBottom: verticalScale(12) }}>
            {icon}
        </View>
        <Text style={{
            fontSize: scale(12),
            fontFamily: FONTS.bold, // Using bold Poppins to match Montserrat appearance
            color: "#fff",
            textTransform: "uppercase",
            letterSpacing: 1.2,
            marginBottom: verticalScale(8),
        }}>
            {title}
        </Text>
        <Text style={{
            fontSize: scale(10),
            fontFamily: FONTS.regular,
            color: "#9CA3AF",
            lineHeight: scale(15),
            fontWeight: "300",
        }}>
            {description}
        </Text>
    </View>
);

export default function CoWorkerProgram({ onBack, navigate }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme } = useContext(ThemeContext);

    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (onBack) { onBack(); return true; }
            return false;
        });
        return () => sub.remove();
    }, [onBack]);

    return (
        <View style={[tw`flex-1`, { backgroundColor: "#000" }]}>
            <StatusBar barStyle="light-content" translucent={true} backgroundColor="transparent" />

            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1608298575771-ac3f133f90e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwbHV4dXJ5JTIwY2l0eSUyMHNreWxpbmUlMjBuaWdodCUyMGFlc3RoZXRpYyUyMGhpZ2glMjByaXNlJTIwYnVpbGRpbmdzfGVufDF8fHx8MTc2ODMwMzgwM3ww&ixlib=rb-4.1.0&q=80&w=1080' }}
                style={StyleSheet.absoluteFill}
                resizeMode="cover"
            >
                <View style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(0,0,0,0.7)" }]} />
                <LinearGradient
                    colors={["rgba(0,0,0,0.2)", "transparent", "rgba(0,0,0,0.9)"]}
                    style={StyleSheet.absoluteFill}
                />

                <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(24), paddingTop: insets.top }}>
                    {/* Top Icon */}
                    <View style={{ alignItems: "center", marginBottom: verticalScale(32) }}>
                        <GridIcon size={scale(24)} color="#16a34a" />
                    </View>

                    {/* Title & Subtitle */}
                    <View style={{ alignItems: "center", marginBottom: verticalScale(40) }}>
                        <Text style={{
                            fontSize: scale(36),
                            fontFamily: FONTS.serif,
                            color: "#fff",
                            textAlign: "center",
                            marginBottom: verticalScale(12),
                            letterSpacing: 0.5,
                        }}>
                            Entering the Suite
                        </Text>
                        <Text style={{
                            fontSize: scale(10),
                            fontFamily: FONTS.medium,
                            color: "#9CA3AF",
                            textTransform: "uppercase",
                            letterSpacing: 4.5,
                            textAlign: "center",
                        }}>
                            Transitioning to your professional seller registry
                        </Text>
                    </View>

                    {/* Feature Cards Loop */}
                    <View style={{ flexDirection: "row", gap: scale(12), marginBottom: verticalScale(40) }}>
                        <FeatureCard
                            icon={<ShieldIcon size={scale(20)} color="#16a34a" />}
                            title="Secure Registry"
                            description="Your professional documents and financial records are protected by global encryption standards."
                            scale={scale}
                            verticalScale={verticalScale}
                        />
                        <FeatureCard
                            icon={<GlobalIcon size={scale(20)} color="#16a34a" />}
                            title="Global Exposure"
                            description="Syncing your listings across the luxury Urban Shelter network for maximum high-net-worth visibility."
                            scale={scale}
                            verticalScale={verticalScale}
                        />
                    </View>

                    {/* Action Buttons */}
                    <View style={{ flexDirection: "row", gap: scale(12), marginBottom: verticalScale(32) }}>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => navigate?.('sellerMode', { initialScreen: 'dashboard' })}
                            style={{
                                flex: 1,
                                height: verticalScale(52),
                                backgroundColor: "#00A859",
                                borderRadius: scale(4),
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: scale(8),
                                shadowColor: "#00A859",
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: 0.3,
                                shadowRadius: 10,
                                elevation: 5,
                            }}
                        >
                            <Text style={{
                                fontSize: scale(10),
                                fontFamily: FONTS.bold,
                                color: "#fff",
                                textTransform: "uppercase",
                                letterSpacing: 2,
                            }}>
                                Continue to Dashboard
                            </Text>
                            <ArrowRightIcon size={scale(14)} color="#fff" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={onBack}
                            style={{
                                width: scale(100),
                                height: verticalScale(52),
                                backgroundColor: "rgba(0,0,0,0.4)",
                                borderColor: "rgba(255,255,255,0.1)",
                                borderWidth: 1,
                                borderRadius: scale(4),
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <Text style={{
                                fontSize: scale(10),
                                fontFamily: FONTS.bold,
                                color: "#fff",
                                textTransform: "uppercase",
                                letterSpacing: 2,
                            }}>
                                Go Back
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Footer */}
                    <View style={{ alignItems: "center" }}>
                        <Text style={{
                            fontSize: scale(8),
                            fontFamily: FONTS.medium,
                            color: "#374151",
                            textTransform: "uppercase",
                            letterSpacing: 2.5,
                        }}>
                            Urban Shelter • Professional Services
                        </Text>
                    </View>
                </View>
            </ImageBackground>
        </View>
    );
}
