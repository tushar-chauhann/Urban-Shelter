import React, { useContext, useState } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Image,
    StatusBar,
    Switch,
    Alert,
    Animated,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import SellerNavbar from "../Dashboard/SellerNavbar";

// ── Custom Animated Switch ──────────────────────────────────────────────────────
function CustomSwitch({ value, onValueChange, theme, isDarkMode }) {
    const { scale } = useResponsiveScale();
    const [animatedValue] = useState(new Animated.Value(value ? 1 : 0));

    React.useEffect(() => {
        Animated.timing(animatedValue, {
            toValue: value ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [value]);

    const translateX = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [scale(2), scale(22)],
    });

    const backgroundColor = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [
            isDarkMode ? "#2A2A2A" : "#e5e7eb",
            isDarkMode ? "#2A2A2A" : "#000000"   // active: subtle dark surface; light: black
        ],
    });

    const thumbColor = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [
            isDarkMode ? "#555555" : "#ffffff",
            isDarkMode ? "#ffffff" : "#ffffff"    // active thumb always white
        ],
    });

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => onValueChange(!value)}
        >
            <Animated.View
                style={{
                    width: scale(44),
                    height: scale(24),
                    borderRadius: scale(12),
                    backgroundColor,
                    justifyContent: "center",
                    borderWidth: isDarkMode ? 1 : 0,
                    borderColor: value && isDarkMode ? "#666666" : (isDarkMode ? "#333333" : "transparent"),
                }}
            >
                <Animated.View
                    style={{
                        width: scale(20),
                        height: scale(20),
                        borderRadius: scale(10),
                        backgroundColor: thumbColor,
                        transform: [{ translateX }],
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.1,
                        shadowRadius: 1,
                        elevation: 1,
                    }}
                />
            </Animated.View>
        </TouchableOpacity>
    );
}

// ── Preference Row ──────────────────────────────────────────────────────────────
function PrefRow({ label, sub, value, onToggle, theme, isDarkMode, scale }) {
    return (
        <View style={[tw`flex-row items-center justify-between`, { paddingVertical: scale(12) }]}>
            <View style={{ flex: 1, marginRight: scale(16) }}>
                <Text style={{ fontFamily: FONTS.medium, fontSize: scale(13), color: theme.text }}>{label}</Text>
                {sub ? <Text style={{ fontFamily: FONTS.regular, fontSize: scale(11), color: theme.subtext, marginTop: scale(2) }}>{sub}</Text> : null}
            </View>
            <CustomSwitch value={value} onValueChange={onToggle} theme={theme} isDarkMode={isDarkMode} />
        </View>
    );
}

// ── Section Header ──────────────────────────────────────────────────────────────
function SectionHeader({ title, theme, scale }) {
    return (
        <View style={{ borderBottomWidth: 0.5, borderBottomColor: theme.border, paddingBottom: scale(8), marginBottom: scale(16) }}>
            <Text style={{ fontFamily: FONTS.bold, fontSize: scale(12), color: theme.text }}>{title}</Text>
        </View>
    );
}

// ── Field ────────────────────────────────────────────────────────────────────────
function Field({ label, value, onChangeText, disabled, theme, isDarkMode, scale }) {
    return (
        <View style={{ marginBottom: scale(16) }}>
            <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10.5), color: theme.text, textTransform: "uppercase", letterSpacing: 1.2, marginBottom: scale(6) }}>
                {label}
            </Text>
            <View style={{ position: "relative" }}>
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    editable={!disabled}
                    style={{
                        fontFamily: FONTS.regular,
                        fontSize: scale(13),
                        color: disabled ? theme.subtext : theme.text,
                        backgroundColor: disabled
                            ? (isDarkMode ? "#111111" : "#F3F4F6")
                            : (isDarkMode ? "#111111" : "#F9FAFB"),
                        borderWidth: 1,
                        borderColor: theme.border,
                        borderRadius: scale(10),
                        paddingHorizontal: scale(14),
                        paddingVertical: scale(12),
                        paddingRight: disabled ? scale(40) : scale(14),
                    }}
                    placeholderTextColor={theme.subtext}
                />
                {disabled && (
                    <Ionicons
                        name="lock-closed-outline"
                        size={scale(14)}
                        color={theme.subtext}
                        style={{ position: "absolute", right: scale(12), top: "50%", marginTop: -scale(7) }}
                    />
                )}
            </View>
            {disabled && (
                <Text style={{ fontFamily: FONTS.regular, fontSize: scale(8.5), color: theme.subtext, marginTop: scale(4) }}>
                    Verified residency email cannot be changed
                </Text>
            )}
        </View>
    );
}

// ── My Profile Tab ───────────────────────────────────────────────────────────────
function ProfileTab({ theme, isDarkMode, scale }) {
    const [form, setForm] = useState({
        name: "Arjun Sharma",
        email: "arjun.sharma@urbanshelter.com",
        phone: "+91 98765 43210",
        agency: "Urban Luxury Partners",
        location: "Mumbai, MH",
    });

    const handleSave = () => {
        // Profile changes saved logic would go here
    };

    const handleDiscard = () => {
        Alert.alert(
            "Discard Changes",
            "Are you sure you want to discard your changes?",
            [{ text: "Cancel", style: "cancel" }, { text: "Discard", style: "destructive", onPress: () => { } }]
        );
    };

    return (
        <View style={{ paddingHorizontal: scale(20), paddingTop: scale(24), paddingBottom: scale(40) }}>
            {/* Avatar Section */}
            <View style={{ alignItems: "center", marginBottom: scale(36) }}>
                <View style={{
                    width: scale(110),
                    height: scale(110),
                    borderRadius: scale(55),
                    backgroundColor: "#0A121E",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: scale(24),
                    overflow: "hidden",
                    borderWidth: 1,
                    borderColor: theme.border,
                }}>
                    <Text style={{ fontFamily: FONTS.medium, fontSize: scale(42), color: "#FFFFFF" }}>
                        {form.name.charAt(0)}
                    </Text>
                </View>

                {/* Vertical Stacked Buttons */}
                <View style={{ gap: scale(12), width: "100%", alignItems: "center" }}>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        style={{
                            width: scale(200),
                            paddingVertical: scale(13),
                            backgroundColor: "#111111",
                            borderRadius: scale(10),
                            alignItems: "center",
                        }}
                    >
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: "#FFFFFF", textTransform: "uppercase", letterSpacing: 1.5 }}>
                            Update Image
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        style={{
                            width: scale(200),
                            paddingVertical: scale(13),
                            backgroundColor: "#FFFFFF",
                            borderWidth: 1,
                            borderColor: theme.border,
                            borderRadius: scale(10),
                            alignItems: "center",
                        }}
                    >
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: "#111111", textTransform: "uppercase", letterSpacing: 1.5 }}>
                            Remove
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Personal Info */}
            <View style={{ gap: scale(4) }}>
                <Field label="Full Name" value={form.name} onChangeText={(v) => setForm(f => ({ ...f, name: v }))} theme={theme} isDarkMode={isDarkMode} scale={scale} />
                <Field label="Email Address" value={form.email} disabled theme={theme} isDarkMode={isDarkMode} scale={scale} />
                <Field label="Phone Number" value={form.phone} onChangeText={(v) => setForm(f => ({ ...f, phone: v }))} theme={theme} isDarkMode={isDarkMode} scale={scale} />
                <Field label="Agency / Company" value={form.agency} onChangeText={(v) => setForm(f => ({ ...f, agency: v }))} theme={theme} isDarkMode={isDarkMode} scale={scale} />
            </View>

            <View style={{ marginBottom: scale(24), marginTop: scale(4) }}>
                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10.5), color: theme.text, textTransform: "uppercase", letterSpacing: 1.2, marginBottom: scale(6) }}>
                    Primary Location
                </Text>
                <View style={{ position: "relative" }}>
                    <TextInput
                        value={form.location}
                        onChangeText={(v) => setForm(f => ({ ...f, location: v }))}
                        style={{
                            fontFamily: FONTS.regular,
                            fontSize: scale(13),
                            color: theme.text,
                            backgroundColor: isDarkMode ? "#111111" : "#F9FAFB",
                            borderWidth: 1,
                            borderColor: theme.border,
                            borderRadius: scale(10),
                            paddingHorizontal: scale(14),
                            paddingVertical: scale(14),
                            paddingRight: scale(40),
                        }}
                        placeholderTextColor={theme.subtext}
                    />
                    <Ionicons name="location-outline" size={scale(16)} color={theme.subtext} style={{ position: "absolute", right: scale(12), top: "50%", marginTop: -scale(8) }} />
                </View>
            </View>

            {/* Actions */}
            <View style={{ gap: scale(12), marginTop: scale(12) }}>
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={handleSave}
                    style={{
                        width: "100%",
                        height: scale(46),
                        backgroundColor: isDarkMode ? "#FFFFFF" : "#111111",
                        borderRadius: scale(12),
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(11), color: isDarkMode ? "#000000" : "#FFFFFF", textTransform: "uppercase", letterSpacing: 2 }}>
                        Save Profile Changes
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={handleDiscard}
                    style={{
                        width: "100%",
                        height: scale(46),
                        backgroundColor: isDarkMode ? "#0A0A0A" : "#FFFFFF",
                        borderWidth: 1,
                        borderColor: "#EF4444",
                        borderRadius: scale(12),
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(11), color: "#EF4444", textTransform: "uppercase", letterSpacing: 2 }}>
                        Discard
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

// ── Preferences Tab ──────────────────────────────────────────────────────────────
function PreferencesTab({ theme, isDarkMode, scale, onApplyTheme }) {
    const [localDarkMode, setLocalDarkMode] = useState(isDarkMode);
    const [prefs, setPrefs] = useState({
        emailNotifications: true,
        smsAlerts: true,
        leadNotifications: true,
        performanceAlerts: true,
        twoFactor: false,
        autoRenew: true,
    });

    const toggle = (key) => setPrefs(p => ({ ...p, [key]: !p[key] }));

    const handleApply = () => {
        if (localDarkMode !== isDarkMode) {
            onApplyTheme(localDarkMode);
        }
    };

    return (
        <View style={{ paddingHorizontal: scale(20), paddingTop: scale(24), paddingBottom: scale(40) }}>

            {/* Alert Preferences */}
            <View style={{ marginBottom: scale(32) }}>
                <SectionHeader title="Alert Preferences" theme={theme} scale={scale} />
                <View>
                    {[
                        { key: "emailNotifications", label: "Email Notifications" },
                        { key: "smsAlerts", label: "SMS Alerts" },
                        { key: "leadNotifications", label: "Lead Notifications" },
                        { key: "performanceAlerts", label: "Performance Alerts" },
                    ].map((item, i, arr) => (
                        <View key={item.key}>
                            <PrefRow
                                label={item.label}
                                value={prefs[item.key]}
                                onToggle={() => toggle(item.key)}
                                theme={theme}
                                isDarkMode={isDarkMode}
                                scale={scale}
                            />
                        </View>
                    ))}
                </View>
            </View>

            {/* Account Security */}
            <View style={{ marginBottom: scale(32) }}>
                <SectionHeader title="Account Security" theme={theme} scale={scale} />
                <View>
                    <PrefRow
                        label="Two-Factor Authentication"
                        value={prefs.twoFactor}
                        onToggle={() => toggle("twoFactor")}
                        theme={theme}
                        isDarkMode={isDarkMode}
                        scale={scale}
                    />
                </View>
                <TouchableOpacity
                    activeOpacity={0.85}
                    style={{
                        marginTop: scale(12),
                        height: scale(48),
                        borderWidth: 1,
                        borderColor: theme.border,
                        borderRadius: scale(12),
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: isDarkMode ? "#0A0A0A" : "#FFFFFF",
                    }}
                >
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(11), color: theme.text, textTransform: "uppercase", letterSpacing: 1.5 }}>
                        Update Password
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Plan & Billing */}
            <View style={{ marginBottom: scale(32) }}>
                <SectionHeader title="Plan & Billing" theme={theme} scale={scale} />

                {/* Current Plan Card */}
                <View style={{
                    backgroundColor: "#111111",
                    borderRadius: scale(14),
                    padding: scale(20),
                    marginBottom: scale(16),
                    overflow: "hidden",
                    position: "relative",
                }}>
                    <View style={{
                        position: "absolute",
                        top: -scale(20),
                        right: -scale(20),
                        width: scale(80),
                        height: scale(80),
                        borderRadius: scale(40),
                        backgroundColor: "rgba(255,255,255,0.05)",
                    }} />
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: "#6B7280", textTransform: "uppercase", letterSpacing: 2, marginBottom: scale(8) }}>
                        Current Plan
                    </Text>
                    <Text style={{ fontFamily: FONTS.regular, fontSize: scale(18), color: "#FFFFFF", marginBottom: scale(4) }}>
                        Bespoke Portfolio Plan
                    </Text>
                    <Text style={{ fontFamily: FONTS.regular, fontSize: scale(11), color: "#6B7280" }}>
                        20 Residencies • 6 Month Commitment
                    </Text>
                </View>

                <View>
                    <View style={{ paddingVertical: scale(12) }}>
                        <TouchableOpacity
                            activeOpacity={0.85}
                            style={{
                                height: scale(48),
                                borderWidth: 1,
                                borderColor: theme.border,
                                borderRadius: scale(12),
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: isDarkMode ? "#0A0A0A" : "#FFFFFF",
                            }}
                        >
                            <Text style={{ fontFamily: FONTS.bold, fontSize: scale(11), color: theme.text, textTransform: "uppercase", letterSpacing: 1.5 }}>
                                Manage Plan
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <PrefRow
                        label="Auto-Renew Subscription"
                        value={prefs.autoRenew}
                        onToggle={() => toggle("autoRenew")}
                        theme={theme}
                        isDarkMode={isDarkMode}
                        scale={scale}
                    />
                </View>
            </View>

            {/* Platform Settings */}
            <View style={{ marginBottom: scale(32) }}>
                <SectionHeader title="Platform Settings" theme={theme} scale={scale} />
                <View>
                    <TouchableOpacity
                        activeOpacity={0.75}
                        style={[tw`flex-row items-center justify-between`, { paddingVertical: scale(14) }]}
                    >
                        <Text style={{ fontFamily: FONTS.medium, fontSize: scale(13), color: theme.text }}>Language</Text>
                        <View style={tw`flex-row items-center`}>
                            <Text style={{ fontFamily: FONTS.regular, fontSize: scale(13), color: theme.subtext, marginRight: scale(4) }}>English</Text>
                            <Ionicons name="chevron-forward" size={scale(14)} color={theme.subtext} />
                        </View>
                    </TouchableOpacity>
                    <PrefRow
                        label="Display Mode (Dawn)"
                        sub="Enable dark / cinematic mode"
                        value={localDarkMode}
                        onToggle={() => setLocalDarkMode(!localDarkMode)}
                        theme={theme}
                        isDarkMode={localDarkMode}
                        scale={scale}
                    />
                </View>
            </View>

            {/* Bottom Actions */}
            <View style={{ gap: scale(12) }}>
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={handleApply}
                    style={{
                        width: "100%",
                        height: scale(46),
                        backgroundColor: "#10B981", // Emerald Green from image
                        borderRadius: scale(12),
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(11), color: "#FFFFFF", textTransform: "uppercase", letterSpacing: 2 }}>
                        Apply All Preferences
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => Alert.alert("Reset", "Reset all preferences to default?", [
                        { text: "Cancel", style: "cancel" },
                        { text: "Reset", style: "destructive", onPress: () => { } },
                    ])}
                    style={{
                        width: "100%",
                        height: scale(46),
                        backgroundColor: isDarkMode ? "#0A0A0A" : "#FFFFFF",
                        borderWidth: 1,
                        borderColor: "#EF4444",
                        borderRadius: scale(12),
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(11), color: "#EF4444", textTransform: "uppercase", letterSpacing: 2 }}>
                        Reset Registry
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

// ── Main Settings Screen ─────────────────────────────────────────────────────────
export default function SellerSettingsScreen({ onMenuPress, onBack }) {
    const { scale } = useResponsiveScale();
    const insets = useSafeAreaInsets();
    const { theme, isDarkMode, toggleTheme } = useContext(ThemeContext);
    const [activeTab, setActiveTab] = useState("profile");

    const tabs = [
        { id: "profile", label: "My Profile" },
        { id: "preferences", label: "Preferences" },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            {/* Navbar remains sticky */}
            <View style={{ paddingTop: insets.top, backgroundColor: theme.background }}>
                <SellerNavbar
                    title="Settings"
                    onMenuPress={onMenuPress}
                    onProfilePress={() => setActiveTab("profile")}
                    theme={theme}
                />
            </View>

            <ScrollView
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: insets.bottom + scale(20) }}
                keyboardShouldPersistTaps="handled"
            >
                <View style={{ paddingHorizontal: scale(20), paddingTop: scale(10), marginBottom: scale(20) }}>
                    <Text style={{ fontSize: scale(26), fontFamily: FONTS.serif, color: theme.text }}>
                        Account Settings
                    </Text>
                </View>

                {/* Tab Bar now scrolls with content */}
                <View style={[tw`flex-row`, { borderBottomWidth: 0.5, borderBottomColor: theme.border, paddingHorizontal: scale(20), backgroundColor: theme.background }]}>
                    {tabs.map(tab => {
                        const isActive = activeTab === tab.id;
                        return (
                            <TouchableOpacity
                                key={tab.id}
                                activeOpacity={0.75}
                                onPress={() => setActiveTab(tab.id)}
                                style={{
                                    flex: 1,
                                    paddingBottom: scale(14),
                                    paddingTop: scale(12),
                                    alignItems: "center",
                                    borderBottomWidth: isActive ? 2 : 0,
                                    borderBottomColor: isActive ? "#111111" : "transparent",
                                    marginBottom: -1,
                                }}
                            >
                                <Text style={{
                                    fontFamily: isActive ? FONTS.medium : FONTS.regular,
                                    fontSize: scale(13),
                                    color: isActive ? theme.text : theme.subtext,
                                }}>
                                    {tab.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {activeTab === "profile" ? (
                    <ProfileTab theme={theme} isDarkMode={isDarkMode} scale={scale} />
                ) : (
                    <PreferencesTab theme={theme} isDarkMode={isDarkMode} scale={scale} onApplyTheme={toggleTheme} />
                )}
            </ScrollView>
        </View>
    );
}
