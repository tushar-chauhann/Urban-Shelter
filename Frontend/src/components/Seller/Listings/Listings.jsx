import React, { useContext, useState } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    FlatList,
    Image,
    Modal,
    TextInput,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Path } from "react-native-svg";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

// ── SVG Icons ──────────────────────────────────────────────────────────────────
const EyeIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
        <Path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
    </Svg>
);
const UsersIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <Path d="M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
        <Path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </Svg>
);
const MapPinIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <Path d="M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
    </Svg>
);

// ── Status Config ──────────────────────────────────────────────────────────────
const STATUS_CONFIG = {
    active: { label: "ACTIVE", bg: "rgba(255,255,255,0.95)", color: "#000000" },
    featured: { label: "FEATURED", bg: "rgba(0,168,89,0.9)", color: "#FFFFFF" },
    draft: { label: "DRAFT", bg: "rgba(0,0,0,0.55)", color: "#FFFFFF" },
    shadow: { label: "SHADOW", bg: "rgba(59,130,246,0.85)", color: "#FFFFFF" },
};

// ── Default Properties Data ─────────────────────────────────────────────────────
const INITIAL_PROPERTIES = [
    {
        id: "1",
        title: "The Oberoi Sky City",
        location: "Borivali East, Mumbai",
        price: "₹3.45 Cr",
        status: "active",
        type: "Apartment",
        beds: "3 BHK",
        baths: "3 Baths",
        area: "1,800 sq.ft",
        reach: "12.4k",
        leads: "42",
        listedAgo: "2d ago",
        image: "https://images.unsplash.com/photo-1600596542815-2a4d04774c13?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: "2",
        title: "Rustomjee Crown",
        location: "Borivali East, Mumbai",
        price: "₹5.20 Cr",
        status: "featured",
        type: "Apartment",
        beds: "4 BHK",
        baths: "4 Baths",
        area: "2,200 sq.ft",
        reach: "8.1k",
        leads: "29",
        listedAgo: "5d ago",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    },
    {
        id: "3",
        title: "Lodha World One",
        location: "Worli, Mumbai",
        price: "₹8.50 Cr",
        status: "draft",
        type: "Penthouse",
        beds: "4 BHK",
        baths: "4 Baths",
        area: "2,800 sq.ft",
        reach: "0",
        leads: "0",
        listedAgo: "Not listed",
        image: "https://images.unsplash.com/photo-1600566753086-00f18cf27f43?auto=format&fit=crop&w=800&q=80",
    },
];

// ── Shared Field Component (Outside Modal to maintain focus) ──────────────────
const Field = ({ label, field, value, onChange, theme, isDarkMode, scale, keyboardType = "default" }) => {
    const inputStyle = {
        fontFamily: FONTS.regular,
        fontSize: scale(13),
        color: theme.text,
        backgroundColor: isDarkMode ? "#111111" : "#F9FAFB",
        borderWidth: 1,
        borderColor: theme.border,
        borderRadius: scale(10),
        paddingHorizontal: scale(14),
        paddingVertical: scale(11),
        marginBottom: scale(12),
    };

    const labelStyle = {
        fontFamily: FONTS.bold,
        fontSize: scale(9),
        color: theme.subtext,
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: scale(5),
    };

    return (
        <View>
            <Text style={labelStyle}>{label}</Text>
            <TextInput
                value={value}
                onChangeText={onChange}
                style={inputStyle}
                placeholderTextColor={theme.subtext}
                keyboardType={keyboardType}
            />
        </View>
    );
};

// ── Edit Suite Modal ────────────────────────────────────────────────────────────
function EditModal({ property, visible, onClose, onSave, theme, isDarkMode }) {
    const { scale } = useResponsiveScale();
    const [form, setForm] = useState(property ? { ...property } : {});

    // Re-sync form whenever the target property changes (e.g. editing a different card)
    React.useEffect(() => {
        if (property) {
            setForm({ ...property });
        }
    }, [property?.id]);

    if (!visible || !property) return null;

    const handleFieldChange = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1, justifyContent: "flex-end" }}
            >
                {/* Backdrop */}
                <Pressable
                    style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.6)" }}
                    onPress={onClose}
                />

                {/* Bottom Sheet */}
                <View style={{
                    backgroundColor: theme.background,
                    borderTopLeftRadius: scale(24),
                    borderTopRightRadius: scale(24),
                    maxHeight: "85%",
                }}>
                    {/* Handle */}
                    <View style={{ alignItems: "center", paddingTop: scale(12), marginBottom: scale(4) }}>
                        <View style={{ width: scale(36), height: 4, borderRadius: 2, backgroundColor: theme.border }} />
                    </View>

                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ padding: scale(24), paddingBottom: scale(40) }}
                    >
                        {/* Header */}
                        <View style={[tw`flex-row items-center justify-between`, { marginBottom: scale(20) }]}>
                            <View>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: theme.subtext, textTransform: "uppercase", letterSpacing: 2, marginBottom: scale(4) }}>
                                    EDIT SUITE
                                </Text>
                                <Text style={{ fontFamily: FONTS.medium, fontSize: scale(20), color: theme.text }} numberOfLines={1}>
                                    {property.title}
                                </Text>
                            </View>
                            <TouchableOpacity onPress={onClose} style={{ padding: scale(8) }}>
                                <Ionicons name="close" size={scale(20)} color={theme.subtext} />
                            </TouchableOpacity>
                        </View>

                        {/* Image Preview */}
                        <View style={{ width: "100%", aspectRatio: 16 / 9, borderRadius: scale(12), overflow: "hidden", marginBottom: scale(20) }}>
                            <Image source={{ uri: form.image }} style={{ width: "100%", height: "100%" }} resizeMode="cover" />
                        </View>

                        <Field label="Property Title" field="title" value={form.title} onChange={(v) => handleFieldChange("title", v)} theme={theme} isDarkMode={isDarkMode} scale={scale} />
                        <Field label="Location" field="location" value={form.location} onChange={(v) => handleFieldChange("location", v)} theme={theme} isDarkMode={isDarkMode} scale={scale} />
                        <Field label="Price" field="price" value={form.price} onChange={(v) => handleFieldChange("price", v)} theme={theme} isDarkMode={isDarkMode} scale={scale} />
                        <Field label="Property Type" field="type" value={form.type} onChange={(v) => handleFieldChange("type", v)} theme={theme} isDarkMode={isDarkMode} scale={scale} />
                        <Field label="Bedrooms" field="beds" value={form.beds} onChange={(v) => handleFieldChange("beds", v)} theme={theme} isDarkMode={isDarkMode} scale={scale} />
                        <Field label="Bathrooms" field="baths" value={form.baths} onChange={(v) => handleFieldChange("baths", v)} theme={theme} isDarkMode={isDarkMode} scale={scale} />
                        <Field label="Area (sq.ft)" field="area" value={form.area} onChange={(v) => handleFieldChange("area", v)} theme={theme} isDarkMode={isDarkMode} scale={scale} />

                        {/* Save Button */}
                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={() => { onSave(property.id, form); onClose(); }}
                            style={{
                                width: "100%",
                                height: scale(52),
                                backgroundColor: isDarkMode ? "#1A1A1A" : "#111111",
                                borderRadius: scale(14),
                                alignItems: "center",
                                justifyContent: "center",
                                borderWidth: isDarkMode ? 1 : 0,
                                borderColor: isDarkMode ? "#333333" : "transparent",
                                marginTop: scale(4),
                            }}
                        >
                            <Text style={{ fontFamily: FONTS.bold, fontSize: scale(12), color: "#FFFFFF", textTransform: "uppercase", letterSpacing: 2 }}>
                                Save Changes
                            </Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

// ── Listing Card ────────────────────────────────────────────────────────────────
function ListingCard({ property, onEdit, onShadowMode, onRelease, theme, isDarkMode }) {
    const { scale } = useResponsiveScale();
    const status = STATUS_CONFIG[property.status] || STATUS_CONFIG.active;
    const isShadow = property.status === "shadow";

    return (
        <View style={{
            backgroundColor: theme.card,
            borderRadius: scale(16),
            overflow: "hidden",
            borderWidth: 1,
            borderColor: isDarkMode ? (isShadow ? "rgba(59,130,246,0.3)" : theme.border) : (isShadow ? "rgba(59,130,246,0.2)" : theme.border),
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: isDarkMode ? 0.2 : 0.06,
            shadowRadius: 8,
            elevation: 2,
            opacity: isShadow ? 0.85 : 1,
        }}>
            {/* ── Image Header (16:9) ── */}
            <View style={{ width: "100%", aspectRatio: 16 / 9, backgroundColor: theme.border }}>
                <Image
                    source={{ uri: property.image }}
                    style={{ width: "100%", height: "100%" }}
                    resizeMode="cover"
                />
                {/* Overlay dimming for shadow mode */}
                {isShadow && (
                    <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.35)" }} />
                )}
                {/* Status badge */}
                <View style={{
                    position: "absolute",
                    top: scale(12),
                    left: scale(12),
                    backgroundColor: status.bg,
                    paddingHorizontal: scale(10),
                    paddingVertical: scale(5),
                    borderRadius: scale(6),
                    flexDirection: "row",
                    alignItems: "center",
                    gap: scale(4),
                }}>
                    {isShadow && (
                        <Ionicons name="eye-off-outline" size={scale(9)} color="#FFFFFF" />
                    )}
                    <Text style={{
                        fontFamily: FONTS.bold,
                        fontSize: scale(9),
                        color: status.color,
                        textTransform: "uppercase",
                        letterSpacing: 1.2,
                    }}>
                        {status.label}
                    </Text>
                </View>
            </View>

            {/* ── Content ── */}
            <View style={{ padding: scale(16) }}>
                {/* Title + Location + Price */}
                <View style={{ marginBottom: scale(14) }}>
                    <Text style={{ fontFamily: FONTS.medium, fontSize: scale(17), color: theme.text, lineHeight: scale(23), marginBottom: scale(6) }} numberOfLines={1}>
                        {property.title}
                    </Text>
                    <View style={tw`flex-row items-center justify-between`}>
                        <View style={tw`flex-row items-center flex-1`}>
                            <MapPinIcon size={scale(11)} color="#3b82f6" />
                            <Text style={{ fontFamily: FONTS.regular, fontSize: scale(11), color: theme.subtext, marginLeft: scale(4) }} numberOfLines={1}>
                                {property.location}
                            </Text>
                        </View>
                        <Text style={{ fontFamily: FONTS.semiBold, fontSize: scale(14), color: theme.text, marginLeft: scale(8) }}>
                            {property.price}
                        </Text>
                    </View>
                </View>

                {/* ── Details Grid 2×2 ── */}
                <View style={{ borderTopWidth: 1, borderTopColor: theme.border, paddingTop: scale(14), marginBottom: scale(14) }}>
                    <View style={tw`flex-row`}>
                        <View style={{ flex: 1, gap: scale(10) }}>
                            <View style={tw`flex-row items-center justify-between`}>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1 }}>TYPE</Text>
                                <Text style={{ fontFamily: FONTS.medium, fontSize: scale(11), color: theme.text }}>{property.type}</Text>
                            </View>
                            <View style={tw`flex-row items-center justify-between`}>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1 }}>BATHS</Text>
                                <Text style={{ fontFamily: FONTS.medium, fontSize: scale(11), color: "#f59e0b" }}>{property.baths}</Text>
                            </View>
                        </View>
                        <View style={{ width: scale(24) }} />
                        <View style={{ flex: 1, gap: scale(10) }}>
                            <View style={tw`flex-row items-center justify-between`}>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1 }}>BEDS</Text>
                                <Text style={{ fontFamily: FONTS.medium, fontSize: scale(11), color: "#3b82f6" }}>{property.beds}</Text>
                            </View>
                            <View style={tw`flex-row items-center justify-between`}>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1 }}>AREA</Text>
                                <Text style={{ fontFamily: FONTS.medium, fontSize: scale(11), color: "#f59e0b" }}>{property.area}</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* ── Engagement Row ── */}
                <View style={[tw`flex-row items-center`, { gap: scale(24), marginBottom: scale(16) }]}>
                    <View>
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1, marginBottom: scale(3) }}>REACH</Text>
                        <View style={tw`flex-row items-center`}>
                            <EyeIcon size={scale(12)} color={theme.subtext} />
                            <Text style={{ fontFamily: FONTS.semiBold, fontSize: scale(12), color: theme.text, marginLeft: scale(4) }}>{property.reach}</Text>
                        </View>
                    </View>
                    <View>
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1, marginBottom: scale(3) }}>LEADS</Text>
                        <View style={tw`flex-row items-center`}>
                            <UsersIcon size={scale(12)} color={theme.subtext} />
                            <Text style={{ fontFamily: FONTS.semiBold, fontSize: scale(12), color: theme.text, marginLeft: scale(4) }}>{property.leads}</Text>
                        </View>
                    </View>
                    <View>
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1, marginBottom: scale(3) }}>LISTED</Text>
                        <Text style={{ fontFamily: FONTS.semiBold, fontSize: scale(12), color: theme.text }}>{property.listedAgo}</Text>
                    </View>
                </View>

                {/* ── Actions ── */}
                <View style={{ gap: scale(10) }}>
                    {/* EDIT SUITE */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => onEdit?.(property)}
                        style={{
                            width: "100%",
                            height: scale(48),
                            backgroundColor: isDarkMode ? "#1A1A1A" : "#111111",
                            borderRadius: scale(12),
                            alignItems: "center",
                            justifyContent: "center",
                            borderWidth: isDarkMode ? 1 : 0,
                            borderColor: isDarkMode ? "#333333" : "transparent",
                        }}
                    >
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(11), color: "#FFFFFF", textTransform: "uppercase", letterSpacing: 1.8 }}>
                            Edit Suite
                        </Text>
                    </TouchableOpacity>

                    {/* SHADOW MODE + RELEASE */}
                    <View style={[tw`flex-row`, { gap: scale(10) }]}>
                        <TouchableOpacity
                            activeOpacity={0.75}
                            onPress={() => onShadowMode?.(property.id)}
                            style={{
                                flex: 1,
                                height: scale(48),
                                backgroundColor: isShadow
                                    ? (isDarkMode ? "rgba(59,130,246,0.15)" : "rgba(59,130,246,0.08)")
                                    : (isDarkMode ? "#0A0A0A" : "#F9FAFB"),
                                borderRadius: scale(12),
                                alignItems: "center",
                                justifyContent: "center",
                                borderWidth: 1,
                                borderColor: isShadow ? "rgba(59,130,246,0.4)" : (isDarkMode ? "#2A2A2A" : "#E5E7EB"),
                            }}
                        >
                            <Text style={{ fontFamily: FONTS.bold, fontSize: scale(11), color: isShadow ? "#3b82f6" : theme.text, textTransform: "uppercase", letterSpacing: 1.2 }}>
                                {isShadow ? "Reactivate" : "Shadow Mode"}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            activeOpacity={0.75}
                            onPress={() => onRelease?.(property.id, property.title)}
                            style={{
                                flex: 1,
                                height: scale(48),
                                backgroundColor: isDarkMode ? "#0A0A0A" : "#FFFFFF",
                                borderRadius: scale(12),
                                alignItems: "center",
                                justifyContent: "center",
                                borderWidth: 1,
                                borderColor: isDarkMode ? "#2A2A2A" : "#E5E7EB",
                            }}
                        >
                            <Text style={{ fontFamily: FONTS.bold, fontSize: scale(11), color: "#EF4444", textTransform: "uppercase", letterSpacing: 1.2 }}>
                                Release
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
}

// ── Stat Card ──────────────────────────────────────────────────────────────────
function StatCard({ label, value, trend, isDarkMode, theme, scale, verticalScale }) {
    const isNeutral = trend === "Stable" || trend === "--";
    return (
        <View style={{
            minWidth: scale(140),
            height: verticalScale(100),
            backgroundColor: theme.card,
            borderRadius: scale(12),
            padding: scale(16),
            borderWidth: 1,
            borderColor: theme.border,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.03,
            shadowRadius: 6,
            elevation: 1,
            justifyContent: "space-between",
        }}>
            <View>
                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1, marginBottom: scale(6) }}>
                    {label}
                </Text>
                <Text style={{ fontFamily: FONTS.regular, fontSize: scale(22), color: theme.text, letterSpacing: -0.5 }}>
                    {value}
                </Text>
            </View>
            <View style={{
                alignSelf: "flex-start",
                backgroundColor: isNeutral
                    ? (isDarkMode ? "rgba(255,255,255,0.05)" : "#F3F4F6")
                    : (isDarkMode ? "rgba(22,163,74,0.12)" : "#F0FDF4"),
                paddingHorizontal: scale(8),
                paddingVertical: scale(2),
                borderRadius: scale(20),
            }}>
                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: isNeutral ? theme.subtext : "#16A34A" }}>
                    {trend}
                </Text>
            </View>
        </View>
    );
}

// ── Main Listings Component ────────────────────────────────────────────────────
export default function Listings({ onAddListing }) {
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const insets = useSafeAreaInsets();

    // ── State ──────────────────────────────────────────────────────────────
    const [properties, setProperties] = useState(INITIAL_PROPERTIES);
    const [editTarget, setEditTarget] = useState(null);

    const stats = [
        { label: "Total Items", value: `${properties.length}`, trend: "+2" },
        { label: "Active Now", value: `${properties.filter(p => p.status === "active" || p.status === "featured").length}`, trend: "Stable" },
        { label: "Total Reach", value: "14.2k", trend: "+12%" },
        { label: "Direct Leads", value: "142", trend: "+5" },
    ];

    // ── Handlers ───────────────────────────────────────────────────────────
    const handleEdit = (property) => {
        setEditTarget(property);
    };

    const handleSave = (id, updatedForm) => {
        setProperties((prev) =>
            prev.map((p) => (p.id === id ? { ...p, ...updatedForm } : p))
        );
    };

    const handleShadowMode = (id) => {
        setProperties((prev) =>
            prev.map((p) => {
                if (p.id !== id) return p;
                return { ...p, status: p.status === "shadow" ? "active" : "shadow" };
            })
        );
    };

    const handleRelease = (id, title) => {
        Alert.alert(
            "Release Listing",
            `Remove "${title}" from your portfolio? This action cannot be undone.`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Release",
                    style: "destructive",
                    onPress: () => setProperties((prev) => prev.filter((p) => p.id !== id)),
                },
            ]
        );
    };

    return (
        <View style={{ flex: 1 }}>
            <ScrollView
                style={{ flex: 1, backgroundColor: theme.background }}
                contentContainerStyle={{ paddingBottom: insets.bottom + scale(40) }}
                showsVerticalScrollIndicator={false}
            >
                {/* ── Page Intro ── */}
                <View style={{
                    paddingHorizontal: scale(20),
                    paddingTop: scale(24),
                    paddingBottom: scale(8),
                    flexDirection: "row",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                }}>
                    <View style={{ flex: 1 }}>
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: theme.subtext, textTransform: "uppercase", letterSpacing: 2, marginBottom: scale(6) }}>
                            The Collection
                        </Text>
                        <Text style={{ fontFamily: FONTS.serif, fontSize: scale(28), color: theme.text, letterSpacing: -0.5, marginBottom: scale(4) }}>
                            My Residencies
                        </Text>
                        <Text style={{ fontFamily: FONTS.regular, fontSize: scale(13), color: theme.subtext }}>
                            Manage your exclusive portfolio
                        </Text>
                    </View>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={onAddListing}
                        style={{
                            width: scale(44),
                            height: scale(44),
                            borderRadius: scale(22),
                            backgroundColor: isDarkMode ? "#FFFFFF" : "#111111",
                            alignItems: "center",
                            justifyContent: "center",
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.15,
                            shadowRadius: 8,
                            elevation: 4,
                            marginBottom: scale(4),
                        }}
                    >
                        <Ionicons name="add" size={scale(20)} color={isDarkMode ? "#000000" : "#FFFFFF"} />
                    </TouchableOpacity>
                </View>

                {/* ── Stats Row ── */}
                <FlatList
                    horizontal
                    data={stats}
                    keyExtractor={(_, i) => i.toString()}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: scale(20), paddingVertical: scale(16), gap: scale(12) }}
                    renderItem={({ item }) => (
                        <StatCard
                            label={item.label}
                            value={item.value}
                            trend={item.trend}
                            isDarkMode={isDarkMode}
                            theme={theme}
                            scale={scale}
                            verticalScale={verticalScale}
                        />
                    )}
                />

                {/* ── Property Cards ── */}
                <View style={{ paddingHorizontal: scale(20), gap: scale(24) }}>
                    {properties.length === 0 ? (
                        <View style={{ alignItems: "center", paddingVertical: scale(60) }}>
                            <Ionicons name="home-outline" size={scale(48)} color={theme.border} />
                            <Text style={{ fontFamily: FONTS.medium, fontSize: scale(16), color: theme.subtext, marginTop: scale(16), textAlign: "center" }}>
                                No listings in your portfolio
                            </Text>
                            <Text style={{ fontFamily: FONTS.regular, fontSize: scale(13), color: theme.border, marginTop: scale(8), textAlign: "center" }}>
                                Tap the + button to add your first residency
                            </Text>
                        </View>
                    ) : (
                        properties.map((property) => (
                            <ListingCard
                                key={property.id}
                                property={property}
                                theme={theme}
                                isDarkMode={isDarkMode}
                                onEdit={handleEdit}
                                onShadowMode={handleShadowMode}
                                onRelease={handleRelease}
                            />
                        ))
                    )}
                </View>
            </ScrollView>

            {/* ── Edit Suite Modal ── */}
            <EditModal
                property={editTarget}
                visible={!!editTarget}
                onClose={() => setEditTarget(null)}
                onSave={handleSave}
                theme={theme}
                isDarkMode={isDarkMode}
            />
        </View>
    );
}