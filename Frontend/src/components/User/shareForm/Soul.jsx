import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    TextInput,
    StatusBar,
    StyleSheet,
    Platform,
    KeyboardAvoidingView,
    Switch,
    BackHandler,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";

// ── Step breadcrumb data ──
const STEPS = [
    { key: "foundation", label: "FOUNDATION" },
    { key: "essence", label: "ESSENCE" },
    { key: "soul", label: "SOUL" },
];

// ── THE HORIZON (VIEWS) options ──
const VIEW_OPTIONS = [
    "CITY SKYLINE",
    "SEA VIEW",
    "GARDEN / PARK",
    "POOL VIEW",
    "MAIN ROAD",
    "CLUBHOUSE",
    "HILL VIEW",
    "OPEN GREEN",
];

// ── THE LUXURIES & UTILITIES amenities ──
const AMENITIES = [
    { key: "pool", icon: "water-outline", label: "POOL" },
    { key: "gym", icon: "barbell-outline", label: "GYM" },
    { key: "garden", icon: "leaf-outline", label: "GARDEN" },
    { key: "security", icon: "shield-checkmark-outline", label: "SECURITY" },
    { key: "parking", icon: "car-outline", label: "PARKING" },
    { key: "vaastu", icon: "compass-outline", label: "VAASTU" },
    { key: "fiber", icon: "wifi-outline", label: "FIBER" },
    { key: "club", icon: "people-outline", label: "CLUB" },
    { key: "backup", icon: "battery-charging-outline", label: "BACKUP" },
    { key: "water", icon: "rainy-outline", label: "24/7 WATER" },
    { key: "intercom", icon: "call-outline", label: "INTERCOM" },
    { key: "lift", icon: "arrow-up-outline", label: "LIFT" },
];

// ── Reusable field label ──
const FieldLabel = ({ text, sublabel, labelRight, scale, theme, labelColor, labelRightColor }) => (
    <View style={tw`flex-row items-end justify-between mb-3`}>
        <View style={tw`flex-row items-end`}>
            <Text style={[styles.fieldLabel, { fontSize: scale(10), color: labelColor ?? (theme?.subtext ?? "#9ca3af") }]}>
                {text}
            </Text>
            {sublabel && (
                <Text style={[styles.fieldSublabel, { fontSize: scale(8), color: theme?.subtext ?? "#9ca3af", marginLeft: scale(4) }]}>
                    {sublabel}
                </Text>
            )}
        </View>
        {labelRight && (
            <TouchableOpacity hitSlop={10}>
                <Text style={[styles.labelRight, { fontSize: scale(9), color: labelRightColor ?? "#00A859" }]}>
                    {labelRight}
                </Text>
            </TouchableOpacity>
        )}
    </View>
);

// ── Reusable underline input ──
const UnderlineInput = ({ placeholder, value, onChangeText, scale, theme, keyboardType, autoCapitalize }) => (
    <View style={[styles.inputRow, { borderBottomColor: theme.border ?? "#e5e7eb" }]}>
        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={theme.subtext ?? "#9ca3af"}
            keyboardType={keyboardType ?? "default"}
            autoCapitalize={autoCapitalize ?? "sentences"}
            style={[styles.input, { color: theme.text, fontSize: scale(14), fontFamily: FONTS.regular }]}
        />
    </View>
);

export default function Soul({ onBack, onPreview, onPublish, theme, isDarkMode }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();

    // ── Hardware back button ──
    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (onBack) { onBack(); return true; }
            return false;
        });
        return () => sub.remove();
    }, [onBack]);

    // Form state
    const [story, setStory] = useState("");
    const [selectedViews, setSelectedViews] = useState([]);
    const [selectedAmenities, setSelectedAmenities] = useState([]);
    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [website, setWebsite] = useState("");
    const [instagram, setInstagram] = useState("");
    const [linkedin, setLinkedin] = useState("");
    const [rememberSignature, setRememberSignature] = useState(false);

    const toggleView = (item) => {
        setSelectedViews((prev) =>
            prev.includes(item) ? prev.filter((v) => v !== item) : [...prev, item]
        );
    };

    const toggleAmenity = (key) => {
        setSelectedAmenities((prev) =>
            prev.includes(key) ? prev.filter((a) => a !== key) : [...prev, key]
        );
    };

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar
                barStyle={isDarkMode ? "light-content" : "dark-content"}
                backgroundColor={theme.background}
                translucent={false}
            />

            {/* ── Top Nav Bar ── */}
            <View style={[styles.navbar, { paddingTop: insets.top + verticalScale(12), backgroundColor: theme.background }]}>
                <TouchableOpacity onPress={onBack} hitSlop={10} style={styles.navBtn}>
                    <Ionicons name="arrow-back" size={scale(20)} color={theme.text} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => console.log("Save Draft")} hitSlop={10} style={styles.navBtn}>
                    <Ionicons name="save-outline" size={scale(16)} color={theme.subtext} />
                    <Text style={[styles.saveText, { color: theme.subtext, fontSize: scale(10) }]}>  SAVE DRAFT</Text>
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={tw`flex-1`}
                keyboardVerticalOffset={insets.top + verticalScale(56)}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    style={tw`flex-1`}
                    contentContainerStyle={[styles.scrollContent, { paddingBottom: verticalScale(24) }]}
                    stickyHeaderIndices={[0]}
                >
                    {/* ── Sticky Header ── */}
                    <View style={{ backgroundColor: theme.background, paddingBottom: scale(10) }}>
                        {/* ── Title ── */}
                        <Text style={[styles.title, { color: theme.text, fontSize: scale(22) }]}>
                            The Soul
                        </Text>

                        {/* ── Step Breadcrumb ── */}
                        <View style={[tw`flex-row items-center`, { gap: scale(40) }]}>
                            {STEPS.map((step, i) => {
                                const isActive = i === 2;
                                const isCompleted = i < 2;
                                return (
                                    <View key={step.key} style={tw`flex-row items-center`}>
                                        <Text style={[
                                            styles.stepDot,
                                            { color: isActive || isCompleted ? "#00A859" : (isDarkMode ? "#2A2A2A" : "#D1D5DB"), fontSize: scale(8) }
                                        ]}>● </Text>
                                        <Text style={[
                                            styles.stepLabel,
                                            {
                                                color: isActive ? "#00A859" : (isDarkMode ? "#8A8A8E" : "#D1D5DB"),
                                                fontSize: scale(9.5),
                                                fontFamily: isActive ? FONTS.bold : FONTS.medium,
                                                letterSpacing: 0.5,
                                                textTransform: "uppercase",
                                            }
                                        ]}>
                                            {step.label}
                                        </Text>
                                        {i < STEPS.length - 1 && (
                                            <Text style={[tw`ml-8`, { color: isDarkMode ? "#111111" : "#F3F4F6", fontSize: scale(9) }]}>—</Text>
                                        )}
                                    </View>
                                );
                            })}
                        </View>

                        {/* ── Divider ── */}
                        <View style={[tw`w-full mt-4`, { height: 1, backgroundColor: isDarkMode ? "#111111" : "#F9FAFB" }]} />
                    </View>

                    {/* ── Content Spacer ── */}
                    <View style={tw`mt-4`} />

                    {/* ── Section: THE STORY (DESCRIPTION) ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel
                            text="THE STORY (DESCRIPTION)"
                            scale={scale}
                            theme={theme}
                        />
                        <View style={[
                            styles.textAreaWrapper,
                            {
                                borderColor: isDarkMode ? "#2A2A2A" : "#E8ECF0",
                                backgroundColor: isDarkMode ? "#111111" : "#FFFFFF",
                            }
                        ]}>
                            <TextInput
                                value={story}
                                onChangeText={setStory}
                                placeholder={"Describe the cinematic views, the morning light, and the lifestyle this home offers..."}
                                placeholderTextColor={isDarkMode ? "#555555" : "#C5CDD8"}
                                multiline
                                textAlignVertical="top"
                                style={[
                                    styles.textArea,
                                    {
                                        color: theme.text,
                                        fontSize: scale(13),
                                        fontFamily: FONTS.regular,
                                        minHeight: verticalScale(148),
                                    }
                                ]}
                            />
                        </View>
                    </View>

                    {/* ── Section: THE HORIZON (VIEWS) ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text="THE HORIZON (VIEWS)" scale={scale} theme={theme} />
                        {/* 2-column grid of standalone rounded cards */}
                        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: scale(10) }}>
                            {VIEW_OPTIONS.map((view) => {
                                const isSelected = selectedViews.includes(view);
                                return (
                                    <TouchableOpacity
                                        key={view}
                                        onPress={() => toggleView(view)}
                                        style={[
                                            styles.viewCard,
                                            {
                                                width: "47.5%",
                                                paddingVertical: verticalScale(22),
                                                borderRadius: isSelected ? scale(12) : scale(10),
                                                borderWidth: isSelected ? 0 : 0.8,
                                                borderColor: isDarkMode ? "#2A2A2A" : "#EBEBEB",
                                                backgroundColor: isSelected
                                                    ? (isDarkMode ? "#1E293B" : "#0F172A")
                                                    : (isDarkMode ? "#111111" : "#FFFFFF"),
                                            }
                                        ]}
                                    >
                                        <Text style={{
                                            fontFamily: FONTS.bold,
                                            fontSize: scale(10),
                                            letterSpacing: 1.2,
                                            textTransform: "uppercase",
                                            textAlign: "center",
                                            color: isSelected
                                                ? "#FFFFFF"
                                                : (isDarkMode ? "#8A8A8E" : "#6B85A0"),
                                        }}>
                                            {view}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>

                    {/* ── Section: THE LUXURIES & UTILITIES ── */}
                    <View style={[tw`mb-10 pt-8 border-t`, { borderColor: isDarkMode ? "#111111" : "#F3F4F6" }]}>
                        <FieldLabel
                            text="THE LUXURIES & UTILITIES"
                            labelRight="Select all that apply"
                            scale={scale}
                            theme={theme}
                            labelRightColor={isDarkMode ? "#FFFFFF" : "#000000"}
                        />
                        {/* 3-column grid of standalone rounded cards */}
                        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: scale(10) }}>
                            {AMENITIES.map((amenity) => {
                                const isSelected = selectedAmenities.includes(amenity.key);
                                return (
                                    <TouchableOpacity
                                        key={amenity.key}
                                        onPress={() => toggleAmenity(amenity.key)}
                                        style={{
                                            width: "30%",
                                            paddingVertical: verticalScale(20),
                                            alignItems: "center",
                                            justifyContent: "center",
                                            borderRadius: scale(12),
                                            // Selected = white card + visible dark border
                                            // Unselected = no card, no border
                                            borderWidth: 1.2,
                                            borderColor: isSelected
                                                ? (isDarkMode ? "#FFFFFF" : "#0F172A")
                                                : (isDarkMode ? "#2A2A2A" : "#EBEBEB"),
                                            backgroundColor: isSelected
                                                ? (isDarkMode ? "#1A1A1A" : "#FFFFFF")
                                                : (isDarkMode ? "#111111" : "#FFFFFF"),
                                        }}
                                    >
                                        <Ionicons
                                            name={amenity.icon}
                                            size={scale(22)}
                                            color={isSelected
                                                ? (isDarkMode ? "#FFFFFF" : "#0F172A")
                                                : (isDarkMode ? "#444444" : "#C0C8D2")}
                                        />
                                        <Text style={{
                                            fontFamily: FONTS.bold,
                                            fontSize: scale(9),
                                            letterSpacing: 1,
                                            textTransform: "uppercase",
                                            textAlign: "center",
                                            marginTop: verticalScale(8),
                                            color: isSelected
                                                ? (isDarkMode ? "#FFFFFF" : "#0F172A")
                                                : (isDarkMode ? "#444444" : "#C0C8D2"),
                                        }}>
                                            {amenity.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>

                    {/* ── Section: MY SIGNATURE (CONTACT) ── */}
                    <View style={[tw`mb-6 pt-8 border-t`, { borderColor: isDarkMode ? "#111111" : "#F3F4F6" }]}>
                        <FieldLabel
                            text="MY SIGNATURE (CONTACT)"
                            labelRight="Use saved profile"
                            scale={scale}
                            theme={theme}
                            labelRightColor={isDarkMode ? "#FFFFFF" : "#000000"}
                        />

                        <UnderlineInput
                            placeholder="Full Name"
                            value={fullName}
                            onChangeText={setFullName}
                            scale={scale}
                            theme={theme}
                        />
                        <View style={tw`mb-6`} />
                        <UnderlineInput
                            placeholder="Phone Number"
                            value={phone}
                            onChangeText={setPhone}
                            scale={scale}
                            theme={theme}
                            keyboardType="phone-pad"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* ── Section: DIGITAL PRESENCE (OPTIONAL) ── */}
                    <View style={tw`mb-6`}>
                        <FieldLabel text="DIGITAL PRESENCE (OPTIONAL)" scale={scale} theme={theme} />

                        <UnderlineInput
                            placeholder="Website (e.g. www.studio.com)"
                            value={website}
                            onChangeText={setWebsite}
                            scale={scale}
                            theme={theme}
                            keyboardType="url"
                            autoCapitalize="none"
                        />
                        <View style={tw`mb-4`} />
                        <UnderlineInput
                            placeholder="Instagram Handle (e.g. @urban.living)"
                            value={instagram}
                            onChangeText={setInstagram}
                            scale={scale}
                            theme={theme}
                            autoCapitalize="none"
                        />
                        <View style={tw`mb-4`} />
                        <UnderlineInput
                            placeholder="LinkedIn Profile URL"
                            value={linkedin}
                            onChangeText={setLinkedin}
                            scale={scale}
                            theme={theme}
                            keyboardType="url"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* ── Remember Signature Checkbox ── */}
                    <TouchableOpacity
                        onPress={() => setRememberSignature((prev) => !prev)}
                        style={[tw`flex-row items-center mb-8`, { gap: scale(10) }]}
                        activeOpacity={0.7}
                    >
                        <View style={[
                            styles.checkbox,
                            {
                                backgroundColor: rememberSignature ? (isDarkMode ? "#FFFFFF" : "#000000") : "transparent",
                                borderColor: rememberSignature ? (isDarkMode ? "#FFFFFF" : "#000000") : (isDarkMode ? "#555555" : "#d1d5db"),
                            }
                        ]}>
                            {rememberSignature && (
                                <Ionicons name="checkmark" size={scale(12)} color={isDarkMode ? "#000000" : "#FFFFFF"} />
                            )}
                        </View>
                        <Text style={[styles.checkboxLabel, { fontSize: scale(12), color: theme.text }]}>
                            Remember my signature for later
                        </Text>
                    </TouchableOpacity>

                </ScrollView>

                {/* ── Bottom Action Bar ── */}
                <View style={[
                    styles.bottomBar,
                    {
                        paddingBottom: (insets.bottom || verticalScale(16)) + verticalScale(20),
                        backgroundColor: theme.background,
                        borderTopColor: isDarkMode ? "#111111" : "#F3F4F6",
                        paddingTop: verticalScale(20),
                    }
                ]}>
                    <TouchableOpacity
                        onPress={onBack}
                        style={[styles.actionBtn, styles.backBtn, { backgroundColor: isDarkMode ? "#111111" : "#FFFFFF", borderColor: isDarkMode ? "#333333" : "#E5E7EB" }]}
                    >
                        <Text style={[styles.actionBtnText, { color: theme.text, fontSize: scale(10) }]}>BACK</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={onPreview}
                        style={[styles.actionBtn, styles.previewBtn, { backgroundColor: isDarkMode ? "#111111" : "#FFFFFF", borderColor: isDarkMode ? "#333333" : "#E5E7EB" }]}
                    >
                        <Text style={[styles.actionBtnText, { color: theme.text, fontSize: scale(10) }]}>PREVIEW</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={onPublish}
                        style={[styles.actionBtn, styles.publishBtn, { backgroundColor: isDarkMode ? "#1A1A1A" : "#000000", borderWidth: isDarkMode ? 1 : 0, borderColor: "#333333" }]}
                    >
                        <Ionicons name="checkmark" size={scale(12)} color="#FFFFFF" style={{ marginRight: scale(4) }} />
                        <Text style={[styles.actionBtnText, { color: "#FFFFFF", fontSize: scale(10) }]}>PUBLISH</Text>
                    </TouchableOpacity>
                </View>

            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    navbar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingBottom: 8,
    },
    navBtn: {
        flexDirection: "row",
        alignItems: "center",
    },
    saveText: {
        fontFamily: FONTS.bold,
        letterSpacing: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: 12,
    },
    title: {
        fontFamily: FONTS.serifBold,
        marginBottom: 20,
    },
    stepDot: {
        fontFamily: FONTS.regular,
    },
    stepLabel: {
        letterSpacing: 0.5,
    },
    fieldLabel: {
        fontFamily: FONTS.bold,
        letterSpacing: 2,
        color: "#9ca3af",
        textTransform: "uppercase",
    },
    fieldSublabel: {
        fontFamily: FONTS.medium,
        letterSpacing: 0.5,
        textTransform: "uppercase",
    },
    labelRight: {
        fontFamily: FONTS.medium,
        fontSize: 11,
    },
    // ── Description Textarea ──
    textAreaWrapper: {
        borderWidth: 1,
        borderRadius: 10,
        backgroundColor: "#FFFFFF",
        // iOS shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.10,
        shadowRadius: 8,
        // Android shadow
        elevation: 4,
    },
    textArea: {
        padding: 14,
        lineHeight: 22,
    },
    // ── View Grid Card ──
    viewCard: {
        alignItems: "center",
        justifyContent: "center",
    },
    // ── Amenity Grid Cell ──
    amenityCell: {
        alignItems: "center",
        justifyContent: "center",
    },
    amenityLabel: {
        letterSpacing: 1,
        textTransform: "uppercase",
        textAlign: "center",
    },
    // ── Input Row ──
    inputRow: {
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 1,
        paddingVertical: 10,
    },
    input: {
        flex: 1,
        padding: 0,
    },
    // ── Remember Signature Checkbox ──
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 2,
        borderWidth: 1.5,
        alignItems: "center",
        justifyContent: "center",
    },
    checkboxLabel: {
        fontFamily: FONTS.medium,
    },
    // ── Bottom Action Bar ──
    bottomBar: {
        flexDirection: "row",
        paddingHorizontal: 20,
        borderTopWidth: 1,
        gap: 8,
    },
    actionBtn: {
        flex: 1,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 2,
        flexDirection: "row",
    },
    backBtn: {
        borderWidth: 1,
    },
    previewBtn: {
        borderWidth: 1,
    },
    publishBtn: {
        backgroundColor: "#00A859",
    },
    actionBtnText: {
        fontFamily: FONTS.bold,
        letterSpacing: 1.5,
        textTransform: "uppercase",
    },
});
