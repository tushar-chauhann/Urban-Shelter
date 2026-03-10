import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    TextInput,
    StatusBar,
    Modal,
    SafeAreaView,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    BackHandler,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";

const STEPS = [
    { key: "foundation", label: "FOUNDATION" },
    { key: "essence", label: "ESSENCE" },
    { key: "soul", label: "SOUL" },
];

const HOME_TYPES = [
    "APARTMENT",
    "VILLA",
    "INDEPENDENT HOUSE",
    "PLOT",
    "STUDIO",
    "PENTHOUSE",
    "FARMHOUSE",
];

const POSSESSION_STATUSES = [
    "READY",
    "UNDER CONSTRUCTION",
    "RESALE",
    "UPCOMING LAUNCH",
];

const LIVING_SPACES = ["1", "2", "3", "4", "5+"];

// ── Reusable form label ──
const FieldLabel = ({ text, scale, sublabel, theme }) => (
    <View style={tw`flex-row items-center mb-3`}>
        <Text style={[styles.fieldLabel, { fontSize: scale(10), color: theme?.subtext ?? "#9ca3af" }]}>{text}</Text>
        {sublabel && (
            <Text style={[styles.fieldSublabel, { fontSize: scale(8), color: theme?.subtext ?? "#9ca3af", marginLeft: 4 }]}>
                {sublabel}
            </Text>
        )}
    </View>
);

// ── Reusable underline text field ──
const UnderlineInput = ({ placeholder, value, onChangeText, scale, theme, keyboardType, prefix, isPrice }) => (
    <View style={[styles.inputRow, { borderBottomColor: theme.border ?? "#e5e7eb" }]}>
        {prefix ? (
            <Text style={[styles.inputPrefix, { color: theme.subtext, fontSize: scale(isPrice ? 24 : 13) }]}>{prefix}</Text>
        ) : null}
        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={theme.subtext ?? "#9ca3af"}
            keyboardType={keyboardType ?? "default"}
            style={[
                styles.input,
                {
                    color: theme.text,
                    fontSize: scale(isPrice ? 24 : 14),
                    fontFamily: isPrice ? FONTS.serif : FONTS.regular
                }
            ]}
        />
    </View>
);

// ── Upload Placeholder ──
const UploadBox = ({ title, subtext, labelRight, scale, theme, isDarkMode }) => (
    <View style={tw`mb-10`}>
        <View style={tw`flex-row justify-between mb-3`}>
            <Text style={[styles.fieldLabel, { fontSize: scale(10), color: theme.subtext }]}>{title}</Text>
            {labelRight && (
                <Text style={[styles.labelRight, { fontSize: scale(9), color: theme.subtext }]}>{labelRight}</Text>
            )}
        </View>
        <TouchableOpacity
            style={[
                styles.uploadBox,
                {
                    borderColor: isDarkMode ? "#2A2A2A" : "#d1d5db",
                    borderStyle: "dashed",
                    aspectRatio: 16 / 9,
                    backgroundColor: isDarkMode ? "#111111" : "#F9FAFB",
                },
            ]}
        >
            <View style={[styles.uploadCircle, { width: scale(48), height: scale(48), borderRadius: scale(24), backgroundColor: isDarkMode ? "#111111" : "white" }]}>
                <Ionicons name="cloud-upload-outline" size={scale(20)} color={isDarkMode ? "#9CA3AF" : "#9ca3af"} />
            </View>
            <Text style={[styles.uploadText, { fontSize: scale(10), color: theme.text, marginTop: scale(12) }]}>{subtext}</Text>
            {title === "VISUAL IDENTITY" && (
                <Text style={[styles.uploadSubtext, { fontSize: scale(9), color: theme.subtext, marginTop: 4 }]}>
                    MAX SIZE 500MB • MP4, MOV
                </Text>
            )}
        </TouchableOpacity>
    </View>
);

export default function Foundation({ onBack, onPreview, onNext, theme, isDarkMode }) {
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
    const [projectName, setProjectName] = useState("");
    const [reraId, setReraId] = useState("");
    const [intent, setIntent] = useState("sale"); // 'sale' | 'rent'
    const [homeType, setHomeType] = useState("APARTMENT");
    const [basePrice, setBasePrice] = useState("");
    const [livingSpaces, setLivingSpaces] = useState(["1", "2"]);
    const [possessionStatus, setPossessionStatus] = useState("READY");
    const [possessionDate, setPossessionDate] = useState("");
    const [showHomePicker, setShowHomePicker] = useState(false);

    // BHK Layout Details state
    const [layoutDetails, setLayoutDetails] = useState({});
    const [activeBhkForRoom, setActiveBhkForRoom] = useState(null);
    const [newRoom, setNewRoom] = useState({ name: "", length: "", width: "" });

    const COMMON_ROOMS = ["Living", "Kitchen", "Master Bed", "Bedroom 2", "Bath", "Balcony"];

    const addRoomDimension = (bhk) => {
        if (!newRoom.name || !newRoom.length || !newRoom.width) return;
        const area = (parseFloat(newRoom.length) * parseFloat(newRoom.width)).toFixed(2);
        const formattedSize = `${newRoom.length} x ${newRoom.width} ft (${area} Sq.Ft.)`;
        setLayoutDetails(prev => {
            const current = prev[bhk] || { dimensions: [] };
            return {
                ...prev,
                [bhk]: {
                    ...current,
                    dimensions: [...current.dimensions, { id: Date.now().toString(), name: newRoom.name, size: formattedSize }]
                }
            };
        });
        setNewRoom({ name: "", length: "", width: "" });
        setActiveBhkForRoom(null);
    };

    const removeRoomDimension = (bhk, id) => {
        setLayoutDetails(prev => ({
            ...prev,
            [bhk]: { ...prev[bhk], dimensions: prev[bhk].dimensions.filter(d => d.id !== id) }
        }));
    };

    const toggleLivingSpace = (item) => {
        if (livingSpaces.includes(item)) {
            setLivingSpaces(livingSpaces.filter((s) => s !== item));
        } else {
            setLivingSpaces([...livingSpaces, item]);
            // Initialize layout when a new BHK is selected
            if (!layoutDetails[item]) {
                setLayoutDetails(prev => ({ ...prev, [item]: { dimensions: [] } }));
            }
        }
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
                <TouchableOpacity onPress={onPreview} hitSlop={10} style={styles.navBtn}>
                    <Ionicons name="save-outline" size={scale(16)} color={theme.subtext} />
                    <Text style={[styles.saveText, { color: theme.subtext, fontSize: scale(10) }]}>  SAVE</Text>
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
                    {/* ── Sticky Header Part ── */}
                    <View style={{ backgroundColor: theme.background, paddingBottom: scale(10) }}>
                        {/* ── Title ── */}
                        <Text style={[styles.title, { color: theme.text, fontSize: scale(22) }]}>
                            The Foundation
                        </Text>

                        {/* ── Step Breadcrumb ── */}
                        <View style={[tw`flex-row items-center`, { gap: scale(40) }]}>
                            {STEPS.map((step, i) => {
                                const isActive = i === 0;
                                const label = i === 0 ? "FOUNDATION" : i === 1 ? "Essence" : "Soul";
                                return (
                                    <View key={step.key} style={tw`flex-row items-center`}>
                                        <Text style={[
                                            styles.stepDot,
                                            { color: isActive ? "#00A859" : (isDarkMode ? "#2A2A2A" : "#D1D5DB"), fontSize: scale(8) }
                                        ]}>● </Text>
                                        <Text style={[
                                            styles.stepLabel,
                                            {
                                                color: isActive ? "#00A859" : (isDarkMode ? "#8A8A8E" : "#D1D5DB"),
                                                fontSize: scale(9.5),
                                                fontFamily: isActive ? FONTS.bold : FONTS.medium,
                                                letterSpacing: 0.5,
                                            }
                                        ]}>
                                            {label}
                                        </Text>
                                        {i < STEPS.length - 1 && (
                                            <View style={tw`flex-row items-center`}>
                                                <Text style={[tw`ml-8`, { color: isDarkMode ? "#111111" : "#F3F4F6", fontSize: scale(9) }]}>—</Text>
                                            </View>
                                        )}
                                    </View>
                                );
                            })}
                        </View>

                        {/* ── Divider inside sticky header ── */}
                        <View style={[tw`w-full mt-4`, { height: 1, backgroundColor: isDarkMode ? "#111111" : "#F9FAFB" }]} />
                    </View>

                    {/* ── Content Spacer ── */}
                    <View style={tw`mt-4`} />

                    {/* ── Section: PROPERTY IDENTITY ── */}
                    <View style={tw`mb-6`}>
                        <FieldLabel text="PROPERTY IDENTITY" scale={scale} theme={theme} />
                        <UnderlineInput
                            placeholder="Name of the Project / Society"
                            value={projectName}
                            onChangeText={setProjectName}
                            scale={scale}
                            theme={theme}
                        />
                    </View>

                    {/* ── Section: RERA ID ── */}
                    <View style={tw`mb-6`}>
                        <FieldLabel text="RERA ID" scale={scale} theme={theme} />
                        <UnderlineInput
                            placeholder="Optional"
                            value={reraId}
                            onChangeText={setReraId}
                            scale={scale}
                            theme={theme}
                        />
                    </View>

                    {/* ── Section: INTENT ── */}
                    <View style={tw`mb-6`}>
                        <FieldLabel text="INTENT" scale={scale} theme={theme} />
                        <View style={[tw`flex-row mt-2`, { gap: scale(10) }]}>
                            {["sale", "rent"].map((type) => (
                                <TouchableOpacity
                                    key={type}
                                    onPress={() => setIntent(type)}
                                    style={[
                                        styles.pill,
                                        {
                                            backgroundColor: intent === type ? theme.text : "transparent",
                                            borderColor: intent === type ? theme.text : (isDarkMode ? "#2A2A2A" : "#d1d5db"),
                                            paddingHorizontal: scale(18),
                                            paddingVertical: verticalScale(6),
                                        }
                                    ]}
                                >
                                    <Text style={[
                                        styles.pillText,
                                        {
                                            color: intent === type ? theme.background : theme.subtext,
                                            fontSize: scale(9),
                                        }
                                    ]}>{type === "sale" ? "FOR SALE" : "FOR RENT"}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* ── Section: HOME TYPE ── */}
                    <View style={tw`mb-6`}>
                        <FieldLabel text="HOME TYPE" scale={scale} theme={theme} />
                        <TouchableOpacity
                            onPress={() => setShowHomePicker(true)}
                            style={[styles.inputRow, { borderBottomColor: theme.border ?? "#e5e7eb" }]}
                        >
                            <Text style={[styles.input, { color: theme.text, fontSize: scale(13), fontFamily: FONTS.regular }]}>
                                {homeType}
                            </Text>
                            <Ionicons name="chevron-down" size={scale(14)} color={theme.subtext} />
                        </TouchableOpacity>
                    </View>

                    {/* ── Section: BASE PRICE ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text={intent === "rent" ? "MONTHLY RENT (₹)" : "BASE PRICE (₹)"} scale={scale} theme={theme} />
                        <UnderlineInput
                            placeholder="0"
                            prefix=""
                            value={basePrice}
                            onChangeText={setBasePrice}
                            scale={scale}
                            theme={theme}
                            keyboardType="numeric"
                            isPrice
                        />
                    </View>

                    {/* ── Section: LIVING SPACES ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text="LIVING SPACES" sublabel="(SELECT MULTIPLES)" scale={scale} theme={theme} />
                        <View style={[tw`flex-row mt-3`, { gap: scale(12) }]}>
                            {LIVING_SPACES.map((item) => {
                                const selected = livingSpaces.includes(item);
                                return (
                                    <TouchableOpacity
                                        key={item}
                                        onPress={() => toggleLivingSpace(item)}
                                        style={[
                                            styles.circlePill,
                                            {
                                                width: scale(48),
                                                height: scale(48),
                                                borderRadius: scale(24),
                                                borderColor: selected ? theme.text : (isDarkMode ? "#111111" : "#E5E7EB"),
                                                backgroundColor: selected ? theme.text : "transparent",
                                                borderWidth: 1,
                                            }
                                        ]}
                                    >
                                        <Text style={[
                                            styles.pillText,
                                            {
                                                color: selected ? theme.background : theme.subtext,
                                                fontSize: scale(12),
                                            }
                                        ]}>{item}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>

                    {/* ── BHK Layout Cards ── */}
                    {[...livingSpaces].sort().map((bhk) => {
                        const details = layoutDetails[bhk] || { dimensions: [] };
                        const isAddingRoom = activeBhkForRoom === bhk;
                        const area = newRoom.length && newRoom.width
                            ? (parseFloat(newRoom.length) * parseFloat(newRoom.width)).toFixed(2)
                            : "0";
                        return (
                            <View key={bhk} style={{
                                backgroundColor: isDarkMode ? "#111111" : "#F9FAFB",
                                borderWidth: 1,
                                borderColor: isDarkMode ? "#111111" : "#F3F4F6",
                                padding: scale(20),
                                marginBottom: verticalScale(16),
                            }}>
                                {/* Card Header */}
                                <View style={[tw`flex-row justify-between items-center pb-3 mb-4`, { borderBottomWidth: 1, borderBottomColor: isDarkMode ? "#111111" : "#E5E7EB" }]}>
                                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, letterSpacing: 2, textTransform: "uppercase", color: theme.text }}>
                                        {bhk} BHK LAYOUT
                                    </Text>
                                </View>

                                {/* Floor Plan Upload */}
                                <View style={tw`mb-5`}>
                                    <Text style={[styles.fieldLabel, { fontSize: scale(9), marginBottom: verticalScale(8), color: theme.subtext }]}>FLOOR PLAN</Text>
                                    <TouchableOpacity style={{
                                        borderWidth: 1,
                                        borderStyle: "dashed",
                                        borderColor: isDarkMode ? "#2A2A2A" : "#D1D5DB",
                                        backgroundColor: isDarkMode ? "#111111" : "#FFFFFF",
                                        paddingVertical: verticalScale(16),
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexDirection: "row",
                                        gap: scale(8),
                                    }}>
                                        <Ionicons name="cloud-upload-outline" size={scale(12)} color={theme.subtext} />
                                        <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, letterSpacing: 1, textTransform: "uppercase", color: theme.subtext }}>UPLOAD PLAN</Text>
                                    </TouchableOpacity>
                                </View>

                                {/* Room Dimensions */}
                                <View>
                                    <Text style={[styles.fieldLabel, { fontSize: scale(9), marginBottom: verticalScale(8), color: theme.subtext }]}>ROOM DIMENSIONS</Text>

                                    {/* Existing dimensions list */}
                                    {details.dimensions.map((dim) => (
                                        <View key={dim.id} style={{
                                            flexDirection: "row",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            backgroundColor: isDarkMode ? "#111111" : "#FFFFFF",
                                            paddingHorizontal: scale(12),
                                            paddingVertical: verticalScale(10),
                                            borderWidth: 1,
                                            borderColor: isDarkMode ? "#2A2A2A" : "#F3F4F6",
                                            marginBottom: verticalScale(6),
                                        }}>
                                            <View>
                                                <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, textTransform: "uppercase", color: theme.text }}>{dim.name}</Text>
                                                <Text style={{ fontSize: scale(9), color: theme.subtext, marginTop: 2 }}>{dim.size}</Text>
                                            </View>
                                            <TouchableOpacity onPress={() => removeRoomDimension(bhk, dim.id)} hitSlop={10}>
                                                <Ionicons name="close" size={scale(12)} color={isDarkMode ? "#555555" : "#D1D5DB"} />
                                            </TouchableOpacity>
                                        </View>
                                    ))}

                                    {/* Expand form or show Add button */}
                                    {isAddingRoom ? (
                                        <View style={{
                                            backgroundColor: "#FFFFFF",
                                            padding: scale(12),
                                            borderWidth: 1,
                                            borderColor: "#E5E7EB",
                                            marginTop: verticalScale(4),
                                        }}>
                                            {/* Quick-add chips */}
                                            <View style={[tw`flex-row flex-wrap mb-3`, { gap: scale(6) }]}>
                                                {COMMON_ROOMS.map(room => (
                                                    <TouchableOpacity
                                                        key={room}
                                                        onPress={() => setNewRoom(prev => ({ ...prev, name: room }))}
                                                        style={{
                                                            paddingHorizontal: scale(8),
                                                            paddingVertical: verticalScale(4),
                                                            borderRadius: scale(50),
                                                            borderWidth: 1,
                                                            borderColor: newRoom.name === room ? theme.text : (isDarkMode ? "#2A2A2A" : "#E5E7EB"),
                                                            backgroundColor: newRoom.name === room ? theme.text : (isDarkMode ? "#111111" : "#FFFFFF"),
                                                        }}
                                                    >
                                                        <Text style={{ fontSize: scale(8), fontFamily: FONTS.bold, textTransform: "uppercase", color: newRoom.name === room ? theme.background : theme.subtext }}>
                                                            {room}
                                                        </Text>
                                                    </TouchableOpacity>
                                                ))}
                                            </View>

                                            {/* Room name input */}
                                            <TextInput
                                                value={newRoom.name}
                                                onChangeText={v => setNewRoom(prev => ({ ...prev, name: v }))}
                                                placeholder="Room (e.g. Master)"
                                                placeholderTextColor={isDarkMode ? "#555555" : "#D1D5DB"}
                                                style={{
                                                    fontSize: scale(10),
                                                    fontFamily: FONTS.regular,
                                                    paddingVertical: verticalScale(8),
                                                    paddingHorizontal: scale(10),
                                                    borderWidth: 1,
                                                    borderColor: isDarkMode ? "#2A2A2A" : "#F3F4F6",
                                                    backgroundColor: isDarkMode ? "#0A0A0A" : "#F9FAFB",
                                                    color: theme.text,
                                                    marginBottom: verticalScale(10),
                                                    textTransform: "uppercase",
                                                }}
                                            />

                                            {/* Length & Width inputs */}
                                            <View style={[tw`flex-row`, { gap: scale(10), marginBottom: verticalScale(10) }]}>
                                                <View style={tw`flex-1`}>
                                                    <Text style={{ fontSize: scale(8), fontFamily: FONTS.bold, color: theme.subtext, textTransform: "uppercase", marginBottom: 4 }}>Length (ft)</Text>
                                                    <TextInput
                                                        value={newRoom.length}
                                                        onChangeText={v => setNewRoom(prev => ({ ...prev, length: v }))}
                                                        placeholder="0"
                                                        placeholderTextColor={isDarkMode ? "#555555" : "#D1D5DB"}
                                                        keyboardType="numeric"
                                                        style={{
                                                            fontSize: scale(10),
                                                            fontFamily: FONTS.regular,
                                                            paddingVertical: verticalScale(8),
                                                            paddingHorizontal: scale(10),
                                                            borderWidth: 1,
                                                            borderColor: isDarkMode ? "#2A2A2A" : "#F3F4F6",
                                                            backgroundColor: isDarkMode ? "#0A0A0A" : "#F9FAFB",
                                                            color: theme.text,
                                                        }}
                                                    />
                                                </View>
                                                <View style={tw`flex-1`}>
                                                    <Text style={{ fontSize: scale(8), fontFamily: FONTS.bold, color: theme.subtext, textTransform: "uppercase", marginBottom: 4 }}>Width (ft)</Text>
                                                    <TextInput
                                                        value={newRoom.width}
                                                        onChangeText={v => setNewRoom(prev => ({ ...prev, width: v }))}
                                                        placeholder="0"
                                                        placeholderTextColor={isDarkMode ? "#555555" : "#D1D5DB"}
                                                        keyboardType="numeric"
                                                        style={{
                                                            fontSize: scale(10),
                                                            fontFamily: FONTS.regular,
                                                            paddingVertical: verticalScale(8),
                                                            paddingHorizontal: scale(10),
                                                            borderWidth: 1,
                                                            borderColor: isDarkMode ? "#2A2A2A" : "#F3F4F6",
                                                            backgroundColor: isDarkMode ? "#0A0A0A" : "#F9FAFB",
                                                            color: theme.text,
                                                        }}
                                                    />
                                                </View>
                                            </View>

                                            {/* Auto-calc area display */}
                                            <View style={[tw`flex-row justify-between items-center px-3 py-2 mb-3`, { backgroundColor: isDarkMode ? "#0A0A0A" : "#F9FAFB", borderWidth: 1, borderStyle: "dashed", borderColor: isDarkMode ? "#111111" : "#E5E7EB" }]}>
                                                <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.subtext, textTransform: "uppercase" }}>Total Area</Text>
                                                <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.text }}>{area} Sq. Ft.</Text>
                                            </View>

                                            {/* Cancel / Add buttons */}
                                            <View style={[tw`flex-row`, { gap: scale(8) }]}>
                                                <TouchableOpacity
                                                    onPress={() => { setActiveBhkForRoom(null); setNewRoom({ name: "", length: "", width: "" }); }}
                                                    style={[tw`flex-1 items-center py-2`, { borderWidth: 1, borderColor: isDarkMode ? "#111111" : "#E5E7EB" }]}
                                                >
                                                    <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, textTransform: "uppercase", color: theme.subtext }}>Cancel</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity
                                                    onPress={() => addRoomDimension(bhk)}
                                                    style={[tw`flex-1 items-center py-2`, { backgroundColor: theme.text }]}
                                                >
                                                    <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, textTransform: "uppercase", color: theme.background }}>Add</Text>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                    ) : (
                                        <TouchableOpacity
                                            onPress={() => setActiveBhkForRoom(bhk)}
                                            style={{
                                                borderWidth: 1,
                                                borderColor: isDarkMode ? "#111111" : "#E5E7EB",
                                                backgroundColor: isDarkMode ? "#111111" : "#FFFFFF",
                                                paddingVertical: verticalScale(12),
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexDirection: "row",
                                                gap: scale(6),
                                            }}
                                        >
                                            <Ionicons name="add" size={scale(12)} color={theme.subtext} />
                                            <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, letterSpacing: 1, textTransform: "uppercase", color: theme.subtext }}>
                                                ADD ROOM DIMENSION
                                            </Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>
                        );
                    })}

                    {/* ── Section: POSSESSION STATUS ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text="POSSESSION STATUS" scale={scale} theme={theme} />
                        <View style={[tw`flex-row flex-wrap mt-3`, { gap: scale(16) }]}>
                            {POSSESSION_STATUSES.map((status) => (
                                <TouchableOpacity
                                    key={status}
                                    onPress={() => setPossessionStatus(status)}
                                    style={[
                                        styles.rectPill,
                                        {
                                            borderColor: possessionStatus === status ? theme.text : (isDarkMode ? "#111111" : "#F3F4F6"),
                                            borderWidth: 1,
                                            paddingHorizontal: scale(16),
                                            paddingVertical: verticalScale(16),
                                            width: "47%",
                                            backgroundColor: possessionStatus === status ? (isDarkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)") : theme.background,
                                        }
                                    ]}
                                >
                                    <Text style={[
                                        styles.pillText,
                                        {
                                            color: possessionStatus === status ? theme.text : theme.subtext,
                                            fontSize: scale(10),
                                            textAlign: "center",
                                        }
                                    ]}>{status}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* ── Section: POSSESSION DATE ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text="POSSESSION DATE" scale={scale} theme={theme} />
                        <UnderlineInput
                            placeholder="MM/DD/YYYY"
                            value={possessionDate}
                            onChangeText={setPossessionDate}
                            scale={scale}
                            theme={theme}
                        />
                    </View>

                    {/* ── Section: VISUAL IDENTITY ── */}
                    <UploadBox
                        title="VISUAL IDENTITY"
                        subtext="UPLOAD CINEMATIC VIDEO"
                        scale={scale}
                        theme={theme}
                        isDarkMode={isDarkMode}
                    />

                    {/* ── Section: COVER PHOTO ── */}
                    <UploadBox
                        title="COVER PHOTO"
                        subtext="UPLOAD CUSTOM COVER"
                        labelRight="AUTO-GENERATED IF SKIPPED"
                        scale={scale}
                        theme={theme}
                        isDarkMode={isDarkMode}
                    />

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
                    <TouchableOpacity onPress={onBack} style={[styles.actionBtn, styles.backBtn, { backgroundColor: isDarkMode ? "#111111" : "#FFFFFF", borderColor: isDarkMode ? "#333333" : "#E5E7EB" }]}>
                        <Text style={[styles.actionBtnText, { color: theme.text, fontSize: scale(10) }]}>BACK</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onPreview} style={[styles.actionBtn, styles.previewBtn, { backgroundColor: isDarkMode ? "#111111" : "#FFFFFF", borderColor: isDarkMode ? "#333333" : "#E5E7EB" }]}>
                        <Text style={[styles.actionBtnText, { color: theme.text, fontSize: scale(10) }]}>PREVIEW</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onNext} style={[styles.actionBtn, styles.nextBtn, { backgroundColor: isDarkMode ? "#1A1A1A" : "#000000", borderWidth: isDarkMode ? 1 : 0, borderColor: "#333333" }]}>
                        <Text style={[styles.actionBtnText, { color: "#FFFFFF", fontSize: scale(10) }]}>NEXT STEP</Text>
                    </TouchableOpacity>
                </View>

            </KeyboardAvoidingView>

            {/* ── Home Type Picker Modal ── */}
            <Modal
                visible={showHomePicker}
                transparent
                animationType="slide"
                onRequestClose={() => setShowHomePicker(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowHomePicker(false)}
                />
                <View style={[styles.modalSheet, { backgroundColor: theme.background, paddingBottom: insets.bottom + 16 }]}>
                    <Text style={[styles.modalTitle, { color: theme.text, fontSize: scale(12) }]}>SELECT HOME TYPE</Text>
                    <FlatList
                        data={HOME_TYPES}
                        keyExtractor={(item) => item}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                onPress={() => { setHomeType(item); setShowHomePicker(false); }}
                                style={[
                                    styles.modalItem,
                                    {
                                        borderBottomColor: isDarkMode ? "#111111" : "#e5e7eb",
                                        backgroundColor: homeType === item ? (isDarkMode ? "#111111" : "#f3f4f6") : "transparent",
                                    }
                                ]}
                            >
                                <Text style={[styles.modalItemText, { color: theme.text, fontSize: scale(13) }]}>{item}</Text>
                                {homeType === item && (
                                    <Ionicons name="checkmark" size={scale(16)} color="#10b981" />
                                )}
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    navbar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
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
    },
    labelRight: {
        fontFamily: FONTS.medium,
        letterSpacing: 0.5,
    },
    inputRow: {
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 1,
        paddingVertical: 10,
    },
    inputPrefix: {
        fontFamily: FONTS.medium,
        marginRight: 4,
    },
    input: {
        flex: 1,
        padding: 0,
    },
    pill: {
        borderWidth: 1,
        borderRadius: 999,
        alignItems: "center",
        justifyContent: "center",
    },
    circlePill: {
        alignItems: "center",
        justifyContent: "center",
    },
    rectPill: {
        borderRadius: 2,
        alignItems: "center",
        justifyContent: "center",
    },
    pillText: {
        fontFamily: FONTS.bold,
        letterSpacing: 1,
        textTransform: "uppercase",
    },
    uploadBox: {
        borderWidth: 1,
        borderRadius: 0,
        alignItems: "center",
        justifyContent: "center",
    },
    uploadCircle: {
        backgroundColor: "white",
        alignItems: "center",
        justifyContent: "center",
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
    },
    uploadText: {
        fontFamily: FONTS.bold,
        letterSpacing: 1,
    },
    uploadSubtext: {
        fontFamily: FONTS.medium,
        letterSpacing: 0.5,
    },
    bottomBar: {
        flexDirection: "row",
        borderTopWidth: 1,
        paddingHorizontal: 16,
        gap: 8,
    },
    actionBtn: {
        flex: 1,
        height: 56,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 0,
    },
    backBtn: {
        borderWidth: 1,
    },
    previewBtn: {
        borderWidth: 1,
    },
    nextBtn: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    actionBtnText: {
        fontFamily: FONTS.bold,
        letterSpacing: 2,
        textTransform: "uppercase",
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
    },
    modalSheet: {
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        paddingTop: 20,
        maxHeight: "60%",
    },
    modalTitle: {
        fontFamily: FONTS.bold,
        letterSpacing: 2,
        textAlign: "center",
        marginBottom: 12,
        paddingHorizontal: 20,
    },
    modalItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderBottomWidth: 1,
    },
    modalItemText: {
        fontFamily: FONTS.medium,
        letterSpacing: 0.5,
    },
});
