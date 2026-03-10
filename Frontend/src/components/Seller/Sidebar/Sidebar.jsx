import React, { useEffect, useRef, useState, useContext } from "react";
import {
    View,
    Text,
    Animated,
    Dimensions,
    TouchableOpacity,
    Pressable,
    StyleSheet,
    ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import tw from "twrnc";

const { width } = Dimensions.get("window");
const SIDEBAR_WIDTH = width * 0.82;

// ── Menu Item Component ───────────────────────────────────────────────────────
const MenuItem = ({ icon, label, onPress, active = false, scale, theme }) => (
    <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        style={[
            tw`flex-row items-center`,
            {
                paddingHorizontal: scale(24),
                paddingVertical: scale(11),
                borderLeftWidth: 4,
                borderLeftColor: active ? "#22C55E" : "transparent",
                backgroundColor: active ? "#22C55E18" : "transparent",
            }
        ]}
    >
        <Ionicons
            name={icon}
            size={scale(18)}
            color={active ? "#22C55E" : theme.subtext}
            style={{ width: scale(22), marginRight: scale(10) }}
        />
        <Text
            style={{
                fontFamily: active ? FONTS.medium : FONTS.regular,
                fontSize: scale(13.5),
                color: active ? "#22C55E" : theme.subtext,
            }}
        >
            {label}
        </Text>
    </TouchableOpacity>
);

export default function Sidebar({ isOpen, onClose, activeScreen = "plan", onNavigate, onExit, onLogout }) {
    const insets = useSafeAreaInsets();
    const { scale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const slideAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
    const backdropOpacity = useRef(new Animated.Value(0)).current;
    const [visible, setVisible] = useState(isOpen);

    useEffect(() => {
        if (isOpen) {
            setVisible(true);
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(backdropOpacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: -SIDEBAR_WIDTH,
                    duration: 260,
                    useNativeDriver: true,
                }),
                Animated.timing(backdropOpacity, {
                    toValue: 0,
                    duration: 260,
                    useNativeDriver: true,
                }),
            ]).start(() => setVisible(false));
        }
    }, [isOpen]);

    if (!visible) return null;

    const navItems = [
        { id: "dashboard", label: "Dashboard", icon: "grid-outline" },
        { id: "listings", label: "My Listings", icon: "home-outline" },
        { id: "performance", label: "Performance", icon: "stats-chart-outline" },
        { id: "growth", label: "My Growth", icon: "trending-up-outline" },
        { id: "reports", label: "Reports", icon: "document-text-outline" },
        { id: "plan", label: "My Plan", icon: "wallet-outline" },
        { id: "wallet", label: "My Wallet", icon: "card-outline" },
        { id: "verification", label: "Verification", icon: "shield-checkmark-outline" },
    ];

    return (
        <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
            {/* Backdrop */}
            <Animated.View
                style={[StyleSheet.absoluteFill, { opacity: backdropOpacity }]}
                pointerEvents={isOpen ? "auto" : "none"}
            >
                <Pressable
                    style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(0,0,0,0.4)" }]}
                    onPress={onClose}
                />
            </Animated.View>

            {/* Sidebar Content */}
            <Animated.View
                style={[
                    tw`h-full`,
                    {
                        width: SIDEBAR_WIDTH,
                        paddingTop: insets.top,
                        transform: [{ translateX: slideAnim }],
                        backgroundColor: theme.background,
                    },
                ]}
            >
                {/* ── Header (Fixed) ─────────────────────────────────────────── */}
                <View style={{ paddingHorizontal: scale(24), paddingTop: scale(20) }}>
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(20), color: theme.text, letterSpacing: 0.5 }}>
                        URBANSHELTER
                    </Text>
                    <Text style={{ fontFamily: FONTS.regular, fontSize: scale(11), color: theme.subtext, marginTop: 0, letterSpacing: 1 }}>
                        SELLER PORTAL
                    </Text>

                    {/* Profile Section */}
                    <View style={[tw`flex-row items-center`, { marginTop: scale(25) }]}>
                        <View style={[tw`rounded-full items-center justify-center`, { width: scale(42), height: scale(42), backgroundColor: theme.primary }]}>
                            <Text style={{ color: theme.background, fontSize: scale(14), fontFamily: FONTS.bold }}>JB</Text>
                        </View>
                        <View style={{ marginLeft: scale(16) }}>
                            <Text style={{ fontFamily: FONTS.medium, fontSize: scale(15), color: theme.text }}>
                                Jatin Bhatt
                            </Text>
                            <View style={[tw`flex-row items-center rounded-full mt-1`, { backgroundColor: isDarkMode ? "rgba(34, 197, 94, 0.15)" : "#F0FDF4", paddingHorizontal: scale(8), paddingVertical: scale(2), alignSelf: "flex-start" }]}>
                                <Ionicons name="checkmark-circle" size={scale(10)} color="#22C55E" />
                                <Text style={{ fontFamily: FONTS.medium, fontSize: scale(8.5), color: "#22C55E", marginLeft: scale(4) }}>
                                    VERIFIED SELLER
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Notifications Row */}
                    <View style={[
                        tw`flex-row items-center justify-between rounded-2xl`,
                        {
                            marginTop: scale(12),
                            padding: scale(8),
                            backgroundColor: theme.card,
                            borderWidth: 1,
                            borderColor: theme.border,
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.03,
                            shadowRadius: 8,
                            elevation: 2,
                        }
                    ]}>
                        <View style={tw`flex-row items-center`}>
                            {/* Icon Box */}
                            <View style={[
                                tw`items-center justify-center rounded-xl`,
                                {
                                    width: scale(36),
                                    height: scale(36),
                                    backgroundColor: theme.background,
                                    borderWidth: 1,
                                    borderColor: theme.border,
                                    shadowColor: "#000",
                                    shadowOffset: { width: 0, height: 1 },
                                    shadowOpacity: 0.05,
                                    shadowRadius: 3,
                                    elevation: 1,
                                }
                            ]}>
                                <Ionicons name="notifications-outline" size={scale(18)} color={theme.icon} />
                            </View>

                            <Text style={{
                                fontFamily: FONTS.medium,
                                fontSize: scale(14),
                                color: theme.text,
                                marginLeft: scale(12)
                            }}>
                                Notifications
                            </Text>
                        </View>

                        {/* Badge */}
                        <View style={[
                            tw`bg-red-500 rounded-lg items-center justify-center`,
                            { paddingHorizontal: scale(6), height: scale(20), minWidth: scale(20) }
                        ]}>
                            <Text style={{ color: "#FFF", fontSize: scale(11), fontFamily: FONTS.bold }}>3</Text>
                        </View>
                    </View>

                    {/* Separator */}
                    <View style={{
                        height: 1,
                        backgroundColor: theme.border,
                        marginTop: scale(25),
                        marginHorizontal: -scale(24)
                    }} />
                </View>

                {/* ── Scrollable Content ──────────────────────────────────────── */}
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    style={{ flex: 1 }}
                    contentContainerStyle={{ flexGrow: 1, paddingTop: scale(12) }}
                >
                    {/* ── Main Menu ──────────────────────────────────────── */}
                    <View style={{ marginTop: scale(12) }}>
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: theme.subtext, letterSpacing: 1, paddingHorizontal: scale(24), marginBottom: scale(8) }}>
                            MAIN MENU
                        </Text>
                        {navItems.map((item) => (
                            <MenuItem
                                key={item.id}
                                icon={item.icon}
                                label={item.label}
                                active={activeScreen === item.id}
                                onPress={() => {
                                    onNavigate?.(item.id);
                                }}
                                scale={scale}
                                theme={theme}
                            />
                        ))}

                        {/* Settings */}
                        <MenuItem
                            icon="settings-outline"
                            label="Settings"
                            active={activeScreen === "settings"}
                            onPress={() => {
                                onNavigate?.("settings");
                            }}
                            scale={scale}
                            theme={theme}
                        />
                    </View>

                    {/* ── Separator ──────────────────────────────────────── */}
                    <View style={{ height: 1, backgroundColor: theme.border, marginHorizontal: scale(24), marginVertical: scale(10) }} />

                    {/* ── Language ──────────────────────────────────────── */}
                    <View style={{ marginBottom: scale(6) }}>
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: theme.subtext, letterSpacing: 1, paddingHorizontal: scale(24), marginBottom: scale(4) }}>
                            LANGUAGE
                        </Text>
                        <TouchableOpacity
                            style={[
                                tw`flex-row items-center justify-between`,
                                { paddingHorizontal: scale(24), paddingVertical: scale(11) }
                            ]}
                        >
                            <View style={tw`flex-row items-center`}>
                                <Ionicons name="globe-outline" size={scale(18)} color={theme.subtext} style={{ width: scale(22), marginRight: scale(10) }} />
                                <Text style={{ fontFamily: FONTS.regular, fontSize: scale(13.5), color: theme.subtext }}>English</Text>
                            </View>
                            <Ionicons name="chevron-down-outline" size={scale(14)} color={theme.subtext} />
                        </TouchableOpacity>
                    </View>

                    {/* ── Separator ──────────────────────────────────────── */}
                    <View style={{ height: 1, backgroundColor: theme.border, marginHorizontal: scale(24), marginVertical: scale(6) }} />

                    {/* ── Support ──────────────────────────────────────── */}
                    <View style={{ marginBottom: scale(12) }}>
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: theme.subtext, letterSpacing: 1, paddingHorizontal: scale(24), marginBottom: scale(4) }}>
                            SUPPORT
                        </Text>
                        <MenuItem
                            icon="help-circle-outline"
                            label="Help Center"
                            active={activeScreen === "helpCenter"}
                            onPress={() => {
                                onClose();
                                onNavigate?.("helpCenter");
                            }}
                            scale={scale}
                            theme={theme}
                        />
                        <MenuItem
                            icon="chatbubble-outline"
                            label="Live Chat"
                            active={activeScreen === "liveChat"}
                            onPress={() => {
                                onClose();
                                onNavigate?.("liveChat");
                            }}
                            scale={scale}
                            theme={theme}
                        />
                    </View>

                </ScrollView>

                {/* ── Footer Actions (Sticky at bottom) ─────────────────── */}
                <View style={{
                    paddingHorizontal: scale(24),
                    paddingBottom: insets.bottom + scale(12),
                    paddingTop: scale(12),
                    backgroundColor: theme.background,
                    borderTopWidth: 1,
                    borderTopColor: theme.border,
                }}>
                    <TouchableOpacity
                        onPress={() => {
                            onClose();
                            onExit?.();
                        }}
                        style={[tw`flex-row items-center justify-center rounded-xl`, { paddingVertical: scale(8), marginBottom: scale(12), borderWidth: 1, borderColor: theme.border }]}
                    >
                        <Ionicons name="home-outline" size={scale(18)} color={theme.subtext} />
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(15), color: theme.subtext, marginLeft: scale(10) }}>
                            Go Home
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => {
                            onClose();
                            onLogout?.();
                        }}
                        style={[tw`flex-row items-center justify-center`, { paddingVertical: scale(4) }]}
                    >
                        <Ionicons name="log-out-outline" size={scale(18)} color="#EF4444" />
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(15), color: "#EF4444", marginLeft: scale(10) }}>
                            Log Out
                        </Text>
                    </TouchableOpacity>
                </View>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({});
