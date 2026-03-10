import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";

// ── Readiness Section ────────────────────────────────────────────────────────
export const ReadinessSection = ({ readiness, setReadiness, isDarkMode, scale, verticalScale, theme, options }) => (
    <View style={tw`p-5`}>
        <Text style={styles.sectionTitle(theme, scale, verticalScale)}>When Is It Ready?</Text>
        <View style={tw`flex-row flex-wrap justify-between`}>
            {options.map((opt) => {
                const isSelected = readiness === opt.id;
                return (
                    <TouchableOpacity
                        key={opt.id}
                        onPress={() => setReadiness(opt.id)}
                        style={[
                            styles.readinessCard(scale),
                            {
                                backgroundColor: isSelected ? theme.text : "transparent",
                                borderColor: isSelected ? theme.text : (isDarkMode ? "#2A2A2A" : "#e2e8f0"),
                                borderWidth: isSelected ? 1.5 : 0.9,
                                marginBottom: scale(12),
                            },
                        ]}
                    >
                        <View style={tw`items-center`}>
                            <Ionicons
                                name={opt.icon}
                                size={scale(22)}
                                color={isSelected ? theme.background : (isDarkMode ? "#8A8A8E" : "#94a3b8")}
                            />
                            <Text
                                style={{
                                    fontSize: scale(12),
                                    fontFamily: isSelected ? FONTS.bold : FONTS.semiBold,
                                    marginTop: verticalScale(10),
                                    color: isSelected ? theme.background : (isDarkMode ? "#8A8A8E" : "#64748b"),
                                    textAlign: "center",
                                }}
                            >
                                {opt.label}
                            </Text>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    </View>
);

// ── Category Section ────────────────────────────────────────────────────────
export const CategorySection = ({ category, setCategory, selectedTypes, toggleItem, setSelectedTypes, isDarkMode, scale, verticalScale, theme, categories, propertyTypes }) => (
    <View style={tw`p-5`}>
        <Text style={styles.sectionTitle(theme, scale, verticalScale)}>Select Category</Text>

        {/* Tab Switcher */}
        <View style={[tw`flex-row p-1 rounded-xl mb-6`, { backgroundColor: isDarkMode ? "#111111" : "#eff1f5" }]}>
            {categories.map((cat) => {
                const isSelected = category === cat;
                return (
                    <TouchableOpacity
                        key={cat}
                        onPress={() => setCategory(cat)}
                        style={[
                            tw`flex-1 py-1.5 rounded-lg items-center`,
                            isSelected && {
                                backgroundColor: isDarkMode ? theme.text : "#ffffff",
                            },
                        ]}
                    >
                        <Text
                            style={{
                                fontSize: scale(12),
                                fontFamily: FONTS.semiBold,
                                color: isSelected
                                    ? (isDarkMode ? theme.background : "#111111")
                                    : (isDarkMode ? "#8A8A8E" : "#64748b"),
                            }}
                        >
                            {cat}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>

        {/* Property Type Pills */}
        <View style={tw`flex-row flex-wrap justify-between`}>
            {propertyTypes.map((type) => {
                const isSelected = selectedTypes.includes(type);
                return (
                    <TouchableOpacity
                        key={type}
                        onPress={() => toggleItem(selectedTypes, type, setSelectedTypes)}
                        style={[
                            styles.propertyCard(scale),
                            {
                                backgroundColor: isSelected
                                    ? (isDarkMode ? theme.text : "#f8fafc")
                                    : "transparent",
                                borderColor: isSelected
                                    ? theme.text
                                    : (isDarkMode ? "#2A2A2A" : "#e2e8f0"),
                                borderWidth: 1.5,
                                marginBottom: scale(12),
                            },
                        ]}
                    >
                        <Text
                            style={{
                                fontSize: scale(13),
                                fontFamily: FONTS.semiBold,
                                color: isSelected
                                    ? (isDarkMode ? theme.background : "#111111")
                                    : (isDarkMode ? "#8A8A8E" : "#64748b"),
                                textAlign: "center",
                            }}
                        >
                            {type}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    </View>
);

// ── Bedroom Section ──────────────────────────────────────────────────────────
export const BedroomSection = ({ bedrooms, setBedrooms, isDarkMode, scale, verticalScale, theme, options }) => (
    <View style={tw`p-5`}>
        <Text style={styles.sectionTitle(theme, scale, verticalScale)}>How Many Bedrooms?</Text>
        <View style={tw`flex-row gap-4`}>
            {options.map((opt) => {
                const isSelected = bedrooms === opt;
                return (
                    <TouchableOpacity
                        key={opt}
                        onPress={() => setBedrooms(opt)}
                        style={[
                            styles.bedroomCircle(scale),
                            {
                                backgroundColor: isSelected ? theme.text : "transparent",
                                borderColor: isSelected ? theme.text : (isDarkMode ? "#2A2A2A" : "#e2e8f0"),
                                borderWidth: isSelected ? 1.5 : 1,
                            },
                        ]}
                    >
                        <Text
                            style={{
                                fontSize: scale(14),
                                fontFamily: FONTS.semiBold,
                                color: isSelected
                                    ? theme.background
                                    : (isDarkMode ? "#8A8A8E" : "#64748b"),
                            }}
                        >
                            {opt}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    </View>
);

// ── Vibe Section ─────────────────────────────────────────────────────────────
export const VibeSection = ({ selectedVibes, toggleItem, setSelectedVibes, isDarkMode, scale, verticalScale, theme, options }) => (
    <View style={[tw`p-5`, { backgroundColor: isDarkMode ? "rgba(255,255,255,0.015)" : "#ffffff" }]}>
        <Text style={styles.sectionTitle(theme, scale, verticalScale)}>Select Your Vibe</Text>
        <View style={tw`flex-row flex-wrap justify-between`}>
            {options.map((vibe) => {
                const isSelected = selectedVibes.includes(vibe);
                return (
                    <TouchableOpacity
                        key={vibe}
                        onPress={() => toggleItem(selectedVibes, vibe, setSelectedVibes)}
                        style={[
                            styles.propertyCard(scale),
                            {
                                backgroundColor: isSelected
                                    ? (isDarkMode ? theme.text : "#f8fafc")
                                    : "transparent",
                                borderColor: isSelected
                                    ? theme.text
                                    : (isDarkMode ? "#2A2A2A" : "#e2e8f0"),
                                borderWidth: 1.5,
                                marginBottom: scale(12),
                            },
                        ]}
                    >
                        <Text
                            style={{
                                fontSize: scale(13),
                                fontFamily: FONTS.semiBold,
                                color: isSelected
                                    ? (isDarkMode ? theme.background : "#111111")
                                    : (isDarkMode ? "#8A8A8E" : "#64748b"),
                            }}
                        >
                            {vibe}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    </View>
);

// ── Features Section ──────────────────────────────────────────────────────────
export const FeaturesSection = ({ selectedFeatures, toggleItem, setSelectedFeatures, isDarkMode, scale, theme, essentialFeatures, lifestyleFeatures, verticalScale }) => (
    <View style={tw`p-5`}>
        <Text style={styles.sectionTitle(theme, scale, verticalScale)}>Must-Have Features</Text>

        <Text style={styles.featureSubheading(scale, verticalScale)}>Essential Utilities</Text>
        <View style={{ marginBottom: verticalScale(24) }}>
            {essentialFeatures.map((feat) => {
                const isSelected = selectedFeatures.includes(feat);
                return (
                    <TouchableOpacity
                        key={feat}
                        onPress={() => toggleItem(selectedFeatures, feat, setSelectedFeatures)}
                        style={{ flexDirection: 'row', alignItems: 'center', marginBottom: verticalScale(18) }}
                        activeOpacity={0.7}
                    >
                        <View style={{
                            width: scale(20), height: scale(20), borderRadius: scale(4), borderWidth: 1.5,
                            borderColor: isSelected ? theme.text : (isDarkMode ? '#2A2A2A' : '#d1d5db'),
                            backgroundColor: isSelected ? theme.text : 'transparent',
                            alignItems: 'center', justifyContent: 'center', marginRight: scale(12)
                        }}>
                            {isSelected && <Ionicons name="checkmark" size={scale(13)} color={theme.background} />}
                        </View>
                        <Text style={{
                            fontSize: scale(14), fontFamily: FONTS.medium,
                            color: isSelected ? theme.text : (isDarkMode ? '#8A8A8E' : '#6B7280')
                        }}>{feat}</Text>
                    </TouchableOpacity>
                );
            })}
        </View>

        <Text style={styles.featureSubheading(scale, verticalScale)}>Lifestyle & Health</Text>
        <View>
            {lifestyleFeatures.map((feat) => {
                const isSelected = selectedFeatures.includes(feat);
                return (
                    <TouchableOpacity
                        key={feat}
                        onPress={() => toggleItem(selectedFeatures, feat, setSelectedFeatures)}
                        style={{ flexDirection: 'row', alignItems: 'center', marginBottom: verticalScale(18) }}
                        activeOpacity={0.7}
                    >
                        <View style={{
                            width: scale(20), height: scale(20), borderRadius: scale(4), borderWidth: 1.5,
                            borderColor: isSelected ? theme.text : (isDarkMode ? '#2A2A2A' : '#d1d5db'),
                            backgroundColor: isSelected ? theme.text : 'transparent',
                            alignItems: 'center', justifyContent: 'center', marginRight: scale(12)
                        }}>
                            {isSelected && <Ionicons name="checkmark" size={scale(13)} color={theme.background} />}
                        </View>
                        <Text style={{
                            fontSize: scale(14), fontFamily: FONTS.medium,
                            color: isSelected ? theme.text : (isDarkMode ? '#8A8A8E' : '#6B7280')
                        }}>{feat}</Text>
                    </TouchableOpacity>
                );
            })}
        </View>
        <SafeAreaView edges={["bottom"]} />
    </View>
);

const styles = {
    sectionTitle: (theme, scale, verticalScale) => ({
        fontSize: scale(16),
        fontFamily: FONTS.semiBold,
        color: theme.text,
        marginBottom: verticalScale(20),
    }),
    readinessCard: (scale) => ({
        width: "48%",
        height: scale(95),
        borderRadius: scale(18),
        borderWidth: 0.9,
        alignItems: "center",
        justifyContent: "center",
    }),
    propertyCard: (scale) => ({
        width: "48%",
        paddingVertical: scale(20),
        borderRadius: scale(18),
        borderWidth: 0.9,
        alignItems: "center",
        justifyContent: "center",
    }),
    bedroomCircle: (scale) => ({
        width: scale(50),
        height: scale(50),
        borderRadius: scale(25),
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
    }),
    featureSubheading: (scale, verticalScale) => ({
        fontSize: scale(11),
        fontFamily: FONTS.bold,
        color: "#8A8A8E",
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: verticalScale ? verticalScale(16) : 16,
    }),
};
