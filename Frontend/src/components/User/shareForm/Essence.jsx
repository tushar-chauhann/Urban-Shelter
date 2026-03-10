import React, { useState, useRef, useEffect } from "react";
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
    Dimensions,
    Modal,
    Pressable,
    BackHandler,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";

const { width } = Dimensions.get("window");

const NEIGHBORHOOD_CATEGORIES = [
    { id: 'Schools', icon: 'school-outline', label: 'Schools' },
    { id: 'Colleges', icon: 'school', label: 'Colleges' },
    { id: 'Hospitals', icon: 'medical-outline', label: 'Hospitals' },
    { id: 'Shopping', icon: 'cart-outline', label: 'Shopping' },
    { id: 'Transit', icon: 'bus-outline', label: 'Transit' },
    { id: 'Airport', icon: 'airplane-outline', label: 'Airport' },
];

const MOCK_NEARBY_PLACES = {
    Schools: [
        { name: 'Bombay Scottish School', address: 'Mahim West, Mumbai', dist: '1.2 km', time: '5 min' },
        { name: 'Dhirubhai Ambani Intl', address: 'BKC, Mumbai', dist: '3.5 km', time: '12 min' },
    ],
    Colleges: [
        { name: 'St. Xaviers College', address: 'Fort, Mumbai', dist: '8.0 km', time: '25 min' },
        { name: 'Jai Hind College', address: 'Churchgate, Mumbai', dist: '9.2 km', time: '30 min' },
    ],
    Hospitals: [
        { name: 'Lilavati Hospital', address: 'Bandra West, Mumbai', dist: '2.1 km', time: '8 min' },
        { name: 'Hinduja Hospital', address: 'Mahim, Mumbai', dist: '1.8 km', time: '6 min' },
    ],
    Shopping: [
        { name: 'Phoenix Palladium', address: 'Lower Parel, Mumbai', dist: '4.5 km', time: '15 min' },
        { name: 'Jio World Drive', address: 'BKC, Mumbai', dist: '3.2 km', time: '10 min' },
    ],
    Transit: [
        { name: 'Bandra Station', address: 'Bandra East', dist: '1.5 km', time: '5 min' },
        { name: 'Upcoming Metro Line 3', address: 'Walking Distance', dist: '0.2 km', time: '1 min' },
    ],
    Airport: [
        { name: 'Chhatrapati Shivaji Intl', address: 'Andheri East', dist: '8.5 km', time: '20 min' },
    ],
};

// ── Reusable Components ──
const FieldLabel = ({ text, sublabel, scale, theme }) => (
    <View style={tw`flex-row items-end mb-3`}>
        <Text style={[styles.fieldLabel, { fontSize: scale(10), color: theme?.subtext ?? "#9ca3af" }]}>{text}</Text>
        {sublabel && (
            <Text style={[styles.fieldSublabel, { fontSize: scale(8), color: theme?.subtext ?? "#9ca3af", marginLeft: scale(4) }]}>{sublabel}</Text>
        )}
    </View>
);

const UnderlineInput = ({ placeholder, value, onChangeText, scale, theme, keyboardType, prefix, isPrice, suffix }) => (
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
        {suffix ? (
            <Text style={[styles.inputSuffix, { color: theme.subtext, fontSize: scale(10) }]}>{suffix}</Text>
        ) : null}
    </View>
);

const AreaCard = ({ label, value, onChangeText, scale, theme, placeholder, isDarkMode }) => (
    <View style={[styles.areaCard, { backgroundColor: isDarkMode ? "#111111" : "#F9FAFB", borderColor: isDarkMode ? "#111111" : "#F3F4F6", borderWidth: 1, padding: scale(16), borderRadius: scale(12) }]}>
        <Text style={[styles.areaLabel, { fontSize: scale(9), color: theme.subtext, fontFamily: FONTS.bold, letterSpacing: 1 }]}>{label}</Text>
        <View style={tw`flex-row items-baseline mt-1`}>
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder || "0"}
                placeholderTextColor={isDarkMode ? "#555555" : "#D1D5DB"}
                keyboardType="numeric"
                style={[styles.areaInput, { color: theme.text, fontSize: scale(16), fontFamily: FONTS.bold, flex: 1 }]}
            />
            <Text style={{ fontSize: scale(10), color: theme.subtext, fontFamily: FONTS.medium }}>Sq.ft</Text>
        </View>
    </View>
);

const SelectionPill = ({ label, isSelected, onPress, scale, theme, isDarkMode }) => (
    <TouchableOpacity
        onPress={onPress}
        style={[
            styles.pill,
            {
                backgroundColor: isSelected ? theme.text : "transparent",
                borderColor: isSelected ? theme.text : (isDarkMode ? "#111111" : "#E5E7EB"),
                borderWidth: 1,
                minWidth: scale(56),
                height: scale(44),
                borderRadius: scale(22),
                alignItems: "center",
                justifyContent: "center",
                marginRight: scale(8),
            }
        ]}
    >
        <Text style={{
            color: isSelected ? theme.background : theme.subtext,
            fontSize: scale(11),
            fontFamily: FONTS.medium
        }}>{label}</Text>
    </TouchableOpacity>
);

const CustomSelect = ({ label, value, options, onSelect, scale, theme, isDarkMode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 });
    const selectRef = useRef(null);

    const openDropdown = () => {
        selectRef.current?.measureInWindow((x, y, w, h) => {
            // Add a larger offset (8px scaled) to appear strictly "after" (below) the box
            setDropdownPos({ top: y + h + scale(12), left: x, width: w });
            setIsOpen(true);
        });
    };

    return (
        <View style={tw`flex-1`}>
            <FieldLabel text={label} scale={scale} theme={theme} />
            <TouchableOpacity
                ref={selectRef}
                onPress={openDropdown}
                style={[styles.selectBox, { backgroundColor: isDarkMode ? "#111111" : "#F9FAFB", borderColor: isOpen ? theme.text : (isDarkMode ? "#111111" : "transparent"), borderWidth: 1 }]}
            >
                <Text style={{ fontSize: scale(11), color: theme.text, fontFamily: FONTS.medium }}>{value}</Text>
                <Ionicons name={isOpen ? "chevron-up" : "chevron-down"} size={scale(14)} color={theme.subtext} />
            </TouchableOpacity>

            <Modal
                visible={isOpen}
                transparent={true}
                animationType="none"
                onRequestClose={() => setIsOpen(false)}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setIsOpen(false)}
                >
                    <View style={[
                        styles.dropdownContainer,
                        {
                            position: "absolute",
                            top: dropdownPos.top,
                            left: dropdownPos.left,
                            width: dropdownPos.width,
                            borderRadius: scale(8),
                            backgroundColor: isDarkMode ? "#111111" : "#FFFFFF",
                            borderColor: isDarkMode ? "#2A2A2A" : "#E5E7EB",
                        }
                    ]}>
                        {options.map((opt) => (
                            <TouchableOpacity
                                key={opt}
                                onPress={() => {
                                    onSelect(opt);
                                    setIsOpen(false);
                                }}
                                style={[
                                    styles.dropdownItem,
                                    value === opt && { backgroundColor: isDarkMode ? "#1E3A8A" : "#B3D7FF" }
                                ]}
                            >
                                <Text style={{
                                    fontSize: scale(11),
                                    fontFamily: FONTS.medium,
                                    color: value === opt && isDarkMode ? "#FFFFFF" : theme.text
                                }}>{opt}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
};

const STEPS = [
    { key: "foundation", label: "FOUNDATION" },
    { key: "essence", label: "ESSENCE" },
    { key: "soul", label: "SOUL" }
];

export default function Essence({ onBack, onPreview, onNext, theme, isDarkMode }) {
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
    const [carpetArea, setCarpetArea] = useState("");
    const [builtUpArea, setBuiltUpArea] = useState("");
    const [bathrooms, setBathrooms] = useState("2");
    const [balconies, setBalconies] = useState("1");
    const [floor, setFloor] = useState("");
    const [totalFloors, setTotalFloors] = useState("");
    const [parking, setParking] = useState("1 Covered");
    const [propertyAge, setPropertyAge] = useState("New");
    const [maintenance, setMaintenance] = useState("");
    const [interiorTone, setInteriorTone] = useState("CURATED");
    const [orientation, setOrientation] = useState("East (Vaastu Compliant)");
    const [address, setAddress] = useState("");
    const [pinPosition, setPinPosition] = useState(null);
    const [activeCategory, setActiveCategory] = useState("Schools");
    const [selectedPlaces, setSelectedPlaces] = useState([]);

    const togglePlace = (placeName) => {
        setSelectedPlaces(prev =>
            prev.includes(placeName)
                ? prev.filter(p => p !== placeName)
                : [...prev, placeName]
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
                            The Essence
                        </Text>

                        {/* ── Subtitle ── */}
                        <Text style={[styles.subtitle, { color: theme.subtext, fontSize: scale(10) }]}>
                            The facts that ground your home in reality.
                        </Text>

                        {/* ── Step Breadcrumb ── */}
                        <View style={[tw`flex-row items-center`, { gap: scale(40) }]}>
                            {STEPS.map((step, i) => {
                                const isActive = i === 1;
                                const isCompleted = i < 1;
                                return (
                                    <View key={step.key} style={tw`flex-row items-center`}>
                                        <Text style={[
                                            styles.stepDot,
                                            { color: isActive ? "#00A859" : isCompleted ? "#00A859" : "#D1D5DB", fontSize: scale(8) }
                                        ]}>● </Text>
                                        <View>
                                            <Text style={[
                                                styles.stepLabel,
                                                {
                                                    color: isActive ? "#00A859" : (isDarkMode ? "#8A8A8E" : "#D1D5DB"),
                                                    fontSize: scale(9.5),
                                                    fontFamily: isActive ? FONTS.bold : FONTS.medium,
                                                    letterSpacing: 0.5,
                                                    textTransform: "uppercase"
                                                }
                                            ]}>
                                                {step.label}
                                            </Text>
                                        </View>
                                        {i < STEPS.length - 1 && (
                                            <Text style={[tw`ml-8`, { color: isDarkMode ? "#111111" : "#F3F4F6", fontSize: scale(9) }]}>—</Text>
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

                    {/* ── Section: AREA METRICS ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text="AREA METRICS" scale={scale} theme={theme} />
                        <View style={{ gap: scale(12) }}>
                            <AreaCard
                                label="CARPET AREA"
                                value={carpetArea}
                                onChangeText={setCarpetArea}
                                scale={scale}
                                theme={theme}
                                isDarkMode={isDarkMode}
                                placeholder="1,250"
                            />
                            <AreaCard
                                label="SUPER BUILT-UP"
                                value={builtUpArea}
                                onChangeText={setBuiltUpArea}
                                scale={scale}
                                theme={theme}
                                isDarkMode={isDarkMode}
                                placeholder="1,600"
                            />
                        </View>
                    </View>

                    {/* ── Section: BATHROOMS ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text="BATHROOMS" scale={scale} theme={theme} />
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {["1", "2", "3", "4+"].map(num => (
                                <SelectionPill
                                    key={num}
                                    label={num}
                                    isSelected={bathrooms === num}
                                    onPress={() => setBathrooms(num)}
                                    scale={scale}
                                    theme={theme}
                                    isDarkMode={isDarkMode}
                                />
                            ))}
                        </ScrollView>
                    </View>

                    {/* ── Section: BALCONIES ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text="BALCONIES" scale={scale} theme={theme} />
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {["0", "1", "2", "3+"].map(num => (
                                <SelectionPill
                                    key={num}
                                    label={num}
                                    isSelected={balconies === num}
                                    onPress={() => setBalconies(num)}
                                    scale={scale}
                                    theme={theme}
                                    isDarkMode={isDarkMode}
                                />
                            ))}
                        </ScrollView>
                    </View>

                    {/* ── Section: ELEVATION ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text="ELEVATION" scale={scale} theme={theme} />
                        <View style={[styles.inputRow, { borderBottomColor: theme.border ?? "#e5e7eb", justifyContent: "center" }]}>
                            <TextInput
                                value={floor}
                                onChangeText={setFloor}
                                placeholder="Floor"
                                placeholderTextColor={isDarkMode ? "#555555" : "#D1D5DB"}
                                textAlign="center"
                                style={[styles.areaInput, { color: theme.text, fontSize: scale(14), flex: 1 }]}
                            />
                            <Text style={{ fontSize: scale(20), color: isDarkMode ? "#111111" : "#E5E7EB", marginHorizontal: scale(16), fontWeight: "100" }}>/</Text>
                            <TextInput
                                value={totalFloors}
                                onChangeText={setTotalFloors}
                                placeholder="Total Floors"
                                placeholderTextColor={isDarkMode ? "#555555" : "#D1D5DB"}
                                textAlign="center"
                                style={[styles.areaInput, { color: theme.text, fontSize: scale(14), flex: 1 }]}
                            />
                        </View>
                    </View>

                    {/* ── Section: PARKING & AGE ── */}
                    <View style={[tw`flex-row mb-10`, { gap: scale(24) }]}>
                        <CustomSelect
                            label="PARKING"
                            value={parking}
                            options={["1 Covered", "2 Covered", "1 Open", "None"]}
                            onSelect={setParking}
                            scale={scale}
                            theme={theme}
                            isDarkMode={isDarkMode}
                        />
                        <CustomSelect
                            label="PROPERTY AGE"
                            value={propertyAge}
                            options={["New", "Resale", "Under Const."]}
                            onSelect={setPropertyAge}
                            scale={scale}
                            theme={theme}
                            isDarkMode={isDarkMode}
                        />
                    </View>

                    {/* ── Section: MONTHLY MAINTENANCE ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text="MONTHLY MAINTENANCE" scale={scale} theme={theme} />
                        <UnderlineInput
                            placeholder="0"
                            prefix="₹"
                            value={maintenance}
                            onChangeText={setMaintenance}
                            scale={scale}
                            theme={theme}
                            keyboardType="numeric"
                            isDarkMode={isDarkMode}
                        />
                    </View>

                    {/* ── Section: INTERIOR TONE ── */}
                    <View style={tw`mb-10`}>
                        <FieldLabel text="INTERIOR TONE" scale={scale} theme={theme} />
                        <View style={[tw`flex-row p-1 rounded-lg`, { backgroundColor: isDarkMode ? "#111111" : "#F9FAFB" }]}>
                            {["RAW", "CURATED", "COMPLETE"].map(tone => {
                                const active = interiorTone === tone;
                                return (
                                    <TouchableOpacity
                                        key={tone}
                                        onPress={() => setInteriorTone(tone)}
                                        style={[
                                            tw`flex-1 py-3 items-center rounded-md`,
                                            active && { backgroundColor: isDarkMode ? "#111111" : "#FFFFFF", elevation: 1, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 }
                                        ]}
                                    >
                                        <Text style={{
                                            fontSize: scale(10),
                                            fontFamily: FONTS.bold,
                                            letterSpacing: 1,
                                            color: active ? theme.text : theme.subtext
                                        }}>{tone}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>

                    {/* ── Section: ORIENTATION ── */}
                    <View style={tw`mb-10`}>
                        <CustomSelect
                            label="ORIENTATION"
                            value={orientation}
                            options={["East (Vaastu Compliant)", "North", "West", "South", "North-East"]}
                            onSelect={setOrientation}
                            scale={scale}
                            theme={theme}
                            isDarkMode={isDarkMode}
                        />
                    </View>

                    {/* ── Section: THE ANCHOR ── */}
                    <View style={[tw`pt-8 border-t`, { borderColor: isDarkMode ? "#111111" : "#F3F4F6", marginBottom: pinPosition ? verticalScale(20) : verticalScale(100) }]}>
                        <FieldLabel text="THE ANCHOR (LOCATION)" scale={scale} theme={theme} />
                        <View style={[tw`flex-row items-center rounded-xl px-4 py-3 mb-4`, { backgroundColor: isDarkMode ? "#111111" : "#F9FAFB" }]}>
                            <Ionicons name="search" size={scale(16)} color={theme.subtext} />
                            <TextInput
                                value={address}
                                onChangeText={setAddress}
                                placeholder="Search for your address..."
                                placeholderTextColor={isDarkMode ? "#555555" : "#D1D5DB"}
                                style={{ flex: 1, marginLeft: 8, fontSize: scale(12), color: theme.text }}
                            />
                        </View>

                        <TouchableOpacity
                            activeOpacity={0.9}
                            onPress={() => setPinPosition({ lat: 50, lng: 50 })}
                            style={[styles.mapContainer, { backgroundColor: isDarkMode ? "#0A0A0A" : "#F5F5F5", borderRadius: scale(16), overflow: "hidden" }]}
                        >
                            {/* Grid/Map Placeholder */}
                            <View style={[tw`flex-1 items-center justify-center`]}>
                                {!pinPosition ? (
                                    <View style={[tw`px-4 py-2 rounded-full flex-row items-center border`, { gap: 8, backgroundColor: isDarkMode ? "rgba(31,41,55,0.9)" : "rgba(255,255,255,0.9)", borderColor: isDarkMode ? "#2A2A2A" : "#F3F4F6" }]}>
                                        <Ionicons name="map" size={scale(14)} color={theme.subtext} />
                                        <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, letterSpacing: 1, color: theme.subtext, textTransform: "uppercase" }}>
                                            Tap to Pin Location
                                        </Text>
                                    </View>
                                ) : (
                                    <View style={tw`relative`}>
                                        <View style={[tw`bg-black items-center justify-center rounded-full`, { width: scale(32), height: scale(32) }]}>
                                            <Ionicons name="location" size={scale(18)} color="#FFFFFF" />
                                        </View>
                                        <View style={[tw`absolute -bottom-1 self-center bg-black rotate-45`, { width: scale(8), height: scale(8) }]} />
                                    </View>
                                )}
                            </View>

                            {/* Map Controls */}
                            <View style={[tw`absolute bottom-4 right-4`, { gap: scale(8) }]}>
                                <TouchableOpacity style={[styles.mapBtn, { backgroundColor: isDarkMode ? "#111111" : "#FFFFFF" }]}>
                                    <Ionicons name="add" size={scale(18)} color={theme.text} />
                                </TouchableOpacity>
                                <TouchableOpacity style={[styles.mapBtn, { backgroundColor: isDarkMode ? "#111111" : "#FFFFFF" }]}>
                                    <Ionicons name="remove" size={scale(18)} color={theme.text} />
                                </TouchableOpacity>
                                <TouchableOpacity style={[styles.mapBtn, { marginTop: scale(4), backgroundColor: isDarkMode ? "#111111" : "#FFFFFF" }]}>
                                    <Ionicons name="navigate" size={scale(16)} color={theme.text} />
                                </TouchableOpacity>
                            </View>
                        </TouchableOpacity>
                    </View>

                    {/* ── Section: THE NEIGHBORHOOD (Reveal on Pin) ── */}
                    {pinPosition && (
                        <View style={[tw`mt-2 pt-4 border-t`, { borderColor: isDarkMode ? "#111111" : "#F3F4F6", marginBottom: verticalScale(120) }]}>
                            <View style={tw`flex-row justify-between items-start mb-6`}>
                                <View>
                                    <Text style={[styles.neighborhoodTitle, { fontSize: scale(14), color: theme.text }]}>The Neighborhood</Text>
                                    <Text style={[styles.neighborhoodSubtitle, { fontSize: scale(9), color: theme.subtext }]}>SELECT HIGHLIGHTS TO DISPLAY</Text>
                                </View>
                                <Text style={{ fontSize: scale(8), color: isDarkMode ? "#2A2A2A" : "#D1D5DB", fontFamily: FONTS.medium }}>Powered by Maps API</Text>
                            </View>

                            {/* Category Selector */}
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={tw`-mx-6 px-6 mb-6`}>
                                {NEIGHBORHOOD_CATEGORIES.map((cat) => {
                                    const active = activeCategory === cat.id;
                                    return (
                                        <TouchableOpacity
                                            key={cat.id}
                                            onPress={() => setActiveCategory(cat.id)}
                                            style={[
                                                styles.catBtn,
                                                {
                                                    backgroundColor: active ? theme.text : (isDarkMode ? "#111111" : "#FFFFFF"),
                                                    borderColor: active ? theme.text : (isDarkMode ? "#111111" : "#E5E7EB"),
                                                    borderWidth: 1,
                                                    paddingHorizontal: scale(16),
                                                    paddingVertical: scale(10),
                                                    borderRadius: scale(20),
                                                    marginRight: scale(10),
                                                    flexDirection: "row",
                                                    alignItems: "center",
                                                    gap: scale(8)
                                                }
                                            ]}
                                        >
                                            <Ionicons name={cat.icon} size={scale(13)} color={active ? theme.background : theme.subtext} />
                                            <Text style={{
                                                fontSize: scale(10),
                                                fontFamily: FONTS.bold,
                                                color: active ? theme.background : theme.subtext,
                                                textTransform: "uppercase",
                                                letterSpacing: 0.5
                                            }}>{cat.label}</Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </ScrollView>

                            {/* Nearby Places List */}
                            <View style={tw`mb-6`}>
                                {MOCK_NEARBY_PLACES[activeCategory]?.map((place, i) => {
                                    const isSelected = selectedPlaces.includes(place.name);
                                    return (
                                        <TouchableOpacity
                                            key={i}
                                            onPress={() => togglePlace(place.name)}
                                            style={[
                                                styles.placeCard,
                                                {
                                                    backgroundColor: isSelected ? theme.text : (isDarkMode ? "#111111" : "#F9FAFB"),
                                                    borderColor: isSelected ? theme.text : (isDarkMode ? "#111111" : "#F3F4F6"),
                                                    borderWidth: 1,
                                                    padding: scale(16),
                                                    borderRadius: scale(16),
                                                    marginBottom: scale(12),
                                                    flexDirection: "row",
                                                    justifyContent: "space-between",
                                                    alignItems: "center"
                                                }
                                            ]}
                                        >
                                            <View style={tw`flex-1 mr-4`}>
                                                <Text style={{
                                                    fontSize: scale(12),
                                                    fontFamily: FONTS.bold,
                                                    color: isSelected ? theme.background : theme.text,
                                                    marginBottom: 4
                                                }}>{place.name}</Text>
                                                <Text style={{
                                                    fontSize: scale(10),
                                                    color: isSelected ? theme.background : theme.subtext
                                                }}>{place.address}</Text>
                                            </View>
                                            <View style={tw`items-end`}>
                                                <Text style={{
                                                    fontSize: scale(10),
                                                    fontFamily: FONTS.bold,
                                                    color: isSelected ? theme.background : theme.text,
                                                    marginBottom: 2
                                                }}>{place.dist}</Text>
                                                <Text style={{
                                                    fontSize: scale(9),
                                                    color: isSelected ? theme.background : theme.subtext
                                                }}>{place.time}</Text>
                                            </View>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>

                            {/* Selected Count */}
                            {selectedPlaces.length > 0 && (
                                <Text style={[tw`text-center`, { fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: 1 }]}>
                                    {selectedPlaces.length} HIGHLIGHTS SELECTED
                                </Text>
                            )}
                        </View>
                    )}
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
        letterSpacing: 2,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: 12,
    },
    title: {
        fontFamily: FONTS.serifBold,
        marginBottom: 4,
    },
    subtitle: {
        fontFamily: FONTS.medium,
        marginBottom: 12,
        letterSpacing: 0.2,
    },
    neighborhoodTitle: {
        fontFamily: FONTS.serif,
        marginBottom: 2,
    },
    neighborhoodSubtitle: {
        fontFamily: FONTS.bold,
        letterSpacing: 1,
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
        color: "#9ca3af",
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    inputRow: {
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 1,
        paddingVertical: 8,
    },
    inputPrefix: {
        fontFamily: FONTS.regular,
        marginRight: 8,
    },
    input: {
        flex: 1,
        paddingVertical: 4,
    },
    inputSuffix: {
        fontFamily: FONTS.medium,
        marginLeft: 4,
    },
    areaCard: {
        padding: 16,
        borderRadius: 12,
    },
    areaLabel: {
        fontFamily: FONTS.bold,
        letterSpacing: 1,
        textTransform: "uppercase",
    },
    areaInput: {
        padding: 0,
        margin: 0,
    },
    selectBox: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderRadius: 8,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "transparent",
    },
    dropdownContainer: {
        borderWidth: 1,
        overflow: "hidden",
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    dropdownItem: {
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    mapContainer: {
        width: "100%",
        height: 320,
    },
    mapBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    bottomBar: {
        flexDirection: "row",
        borderTopWidth: 1,
        paddingHorizontal: 16,
        gap: 8,
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
    },
    actionBtn: {
        flex: 1,
        height: 56,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 0,
    },
    backBtn: {
    },
    previewBtn: {
    },
    nextBtn: {
    },
    actionBtnText: {
        fontFamily: FONTS.bold,
        letterSpacing: 2,
        textTransform: "uppercase",
    }
});
