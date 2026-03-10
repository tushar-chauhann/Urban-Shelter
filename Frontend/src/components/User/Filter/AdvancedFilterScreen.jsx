import React, { useContext, useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Platform,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import tw from "twrnc";
import { ThemeContext } from "../../../context/ThemeContext";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import PriceRangeSlider from "./PriceRangeSlider";
import {
    ReadinessSection,
    CategorySection,
    BedroomSection,
    VibeSection,
    FeaturesSection
} from "./FilterSections";

// ── Constants ───────────────────────────────────────────────────────────────
const READINESS_OPTS = [
    { id: "ready", label: "Ready Now", icon: "checkmark-circle-outline" },
    { id: "ongoing", label: "Ongoing Work", icon: "hammer-outline" },
    { id: "soon", label: "Coming Soon", icon: "time-outline" },
    { id: "resale", label: "Second Hand", icon: "sync-outline" },
];

const CATEGORIES = ["Residential", "Commercial", "Industrial"];

const PROPERTY_TYPES = [
    "Apartment", "Villa", "Penthouse", "Farmhouse",
    "Heritage Home", "Weekend Home", "Builder Floor", "Row House",
    "Studio", "Duplex", "Plot/Land"
];

const BEDROOM_OPTS = ["1", "2", "3", "4", "5+"];

const VIBES = [
    "Vaastu Compliant", "Sea View", "Quiet Area", "Gated Security",
    "Family Friendly", "Modern Luxury", "Green Living", "Skyline View",
    "Zen Garden", "Smart Home"
];

const FEATURES_ESSENTIAL = [
    "24/7 Security", "Power Backup", "24h Water Supply", "Covered Parking"
];

const FEATURES_LIFESTYLE = [
    "Premium Gym", "Swimming Pool", "Private Balcony", "Clubhouse Access"
];

export default function AdvancedFilterScreen({ visible, onClose, onApply }) {
    const { theme, isDarkMode } = useContext(ThemeContext);
    const { scale, verticalScale } = useResponsiveScale();
    const insets = useSafeAreaInsets();

    // Filters State
    const [readiness, setReadiness] = useState(null);
    const [category, setCategory] = useState("Residential");
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [bedrooms, setBedrooms] = useState(null);
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(50000);
    const [selectedVibes, setSelectedVibes] = useState([]);
    const [selectedFeatures, setSelectedFeatures] = useState([]);

    const toggleItem = (list, item, setList) => {
        if (list.includes(item)) {
            setList(list.filter((i) => i !== item));
        } else {
            setList([...list, item]);
        }
    };

    const handleReset = () => {
        setReadiness(null);
        setCategory("Residential");
        setSelectedTypes([]);
        setBedrooms(null);
        setMinPrice(0);
        setMaxPrice(50000);
        setSelectedVibes([]);
        setSelectedFeatures([]);
    };

    if (!visible) return null;

    return (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.background, zIndex: 1100 }]}>
            <SafeAreaView edges={["top"]} style={{ backgroundColor: theme.background }}>
                {/* Header */}
                <View
                    style={{
                        paddingHorizontal: scale(20),
                        paddingBottom: verticalScale(10),
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderBottomWidth: 0.9,
                        borderBottomColor: isDarkMode ? "#2A2A2A" : "#e2e8f0",
                    }}
                >
                    <TouchableOpacity onPress={onClose} style={tw`p-2 -ml-2`}>
                        <Ionicons name="arrow-back" size={scale(22)} color={theme.text} />
                    </TouchableOpacity>
                    <Text
                        style={{
                            fontSize: scale(17),
                            fontFamily: FONTS.medium,
                            color: theme.text,
                            position: "absolute",
                            left: 0,
                            right: 0,
                            textAlign: "center",
                            top: verticalScale(13),
                            zIndex: -1,
                        }}
                    >
                        Filters
                    </Text>
                    <TouchableOpacity onPress={handleReset}>
                        <Text
                            style={{
                                fontSize: scale(12.5),
                                fontFamily: FONTS.semiBold,
                                color: theme.text,
                                textDecorationLine: "underline",
                            }}
                        >
                            Reset
                        </Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: verticalScale(100) }}>
                {/* 1. Readiness */}
                <ReadinessSection
                    readiness={readiness}
                    setReadiness={setReadiness}
                    isDarkMode={isDarkMode}
                    scale={scale}
                    verticalScale={verticalScale}
                    theme={theme}
                    options={READINESS_OPTS}
                />

                {/* 2. Select Category */}
                <CategorySection
                    category={category}
                    setCategory={setCategory}
                    selectedTypes={selectedTypes}
                    toggleItem={toggleItem}
                    setSelectedTypes={setSelectedTypes}
                    isDarkMode={isDarkMode}
                    scale={scale}
                    verticalScale={verticalScale}
                    theme={theme}
                    categories={CATEGORIES}
                    propertyTypes={PROPERTY_TYPES}
                />

                {/* 3. Bedrooms */}
                <BedroomSection
                    bedrooms={bedrooms}
                    setBedrooms={setBedrooms}
                    isDarkMode={isDarkMode}
                    scale={scale}
                    verticalScale={verticalScale}
                    theme={theme}
                    options={BEDROOM_OPTS}
                />

                {/* Price Range */}
                <View style={tw`p-5`}>
                    <Text style={styles.sectionTitle(theme, scale, verticalScale)}>Price Range</Text>
                    <PriceRangeSlider
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        onMinChange={setMinPrice}
                        onMaxChange={setMaxPrice}
                        isDarkMode={isDarkMode}
                        scale={scale}
                        verticalScale={verticalScale}
                    />
                </View>

                {/* 4. Vibe */}
                <VibeSection
                    selectedVibes={selectedVibes}
                    toggleItem={toggleItem}
                    setSelectedVibes={setSelectedVibes}
                    isDarkMode={isDarkMode}
                    scale={scale}
                    verticalScale={verticalScale}
                    theme={theme}
                    options={VIBES}
                />

                {/* 5. Features */}
                <FeaturesSection
                    selectedFeatures={selectedFeatures}
                    toggleItem={toggleItem}
                    setSelectedFeatures={setSelectedFeatures}
                    isDarkMode={isDarkMode}
                    scale={scale}
                    verticalScale={verticalScale}
                    theme={theme}
                    essentialFeatures={FEATURES_ESSENTIAL}
                    lifestyleFeatures={FEATURES_LIFESTYLE}
                />
            </ScrollView>

            {/* Bottom Button */}
            <View
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: theme.background,
                    borderTopWidth: 0.9,
                    borderTopColor: isDarkMode ? "#2A2A2A" : "#e2e8f0",
                    paddingBottom: insets.bottom || scale(20),
                }}
            >
                <View style={{ padding: scale(15) }}>
                    <TouchableOpacity
                        onPress={() => onApply && onApply()}
                        activeOpacity={0.8}
                        style={{
                            backgroundColor: isDarkMode ? theme.text : "#111111",
                            paddingVertical: verticalScale(14),
                            borderRadius: scale(12),
                            alignItems: "center",
                        }}
                    >
                        <Text style={{ fontSize: scale(15), fontFamily: FONTS.bold, color: isDarkMode ? theme.background : "#ffffff" }}>
                            Show Matching Homes
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    sectionTitle: (theme, scale, verticalScale) => ({
        fontSize: scale(16),
        fontFamily: FONTS.semiBold,
        color: theme.text,
        marginBottom: verticalScale(20),
    }),
});
