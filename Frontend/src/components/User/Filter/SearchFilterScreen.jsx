import React, { useContext, useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Platform,
    KeyboardAvoidingView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import tw from "twrnc";
import { ThemeContext } from "../../../context/ThemeContext";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import AdvancedFilterScreen from "./AdvancedFilterScreen";

// ── Icons ───────────────────────────────────────────────────────────────────

const FilterIcon = ({ size, color }) => (
    <Ionicons name="options-outline" size={size} color={color} />
);

// ── Mock Data ───────────────────────────────────────────────────────────────

const RECENT_SEARCHES = [
    { id: "1", title: "Mumbai, MH", subtitle: "City in Maharashtra" },
    { id: "2", title: "Thane, MH", subtitle: "City in Maharashtra" },
];

const SAVED_SEARCHES = [
    { id: "1", title: "3 Bd, 2 Ba, >1000 sqft", subtitle: "Bandra West" },
];

const SUGGESTED_SEARCHES = [
    { id: "1", title: "Andheri West", subtitle: "Mumbai" },
    { id: "2", title: "Juhu", subtitle: "Mumbai" },
    { id: "3", title: "Powai", subtitle: "Mumbai" },
    { id: "4", title: "Worli", subtitle: "Mumbai" },
];

// ── Main Component ────────────────────────────────────────────────────────────

export default function SearchFilterScreen({ visible, onClose }) {
    const { theme, isDarkMode } = useContext(ThemeContext);
    const { scale, verticalScale } = useResponsiveScale();
    const [searchQuery, setSearchQuery] = useState("");
    const [advancedFilterVisible, setAdvancedFilterVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const styles = React.useMemo(() => StyleSheet.create({
        sectionHeader: {
            fontSize: scale(9),
            fontFamily: FONTS.bold,
            color: "#94a3b8",
            textTransform: "uppercase",
            letterSpacing: 0.8,
            marginBottom: verticalScale(10),
            paddingHorizontal: scale(20),
        },
        rowItem: {
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: scale(20),
        },
        rowBorder: (isDarkMode) => ({
            borderBottomWidth: 0.9,
            borderBottomColor: isDarkMode ? "#393e46ff" : "#f1f5f9",
            paddingVertical: verticalScale(10),
        }),
        titleText: {
            fontSize: scale(13.5),
            fontFamily: FONTS.semiBold,
            marginRight: scale(6),
        },
        subtitleText: {
            fontSize: scale(11.5),
            fontFamily: FONTS.regular,
            color: "#94a3b8",
        },
    }), [scale, verticalScale]);

    if (!visible) return null;

    return (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.background, zIndex: 1000 }]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={tw`flex-1`}
            >
                {/* Header / Search Bar */}
                <View
                    style={{
                        paddingTop: Platform.OS === "ios" ? verticalScale(50) : verticalScale(40),
                        paddingHorizontal: scale(16),
                        paddingBottom: verticalScale(16),
                        flexDirection: "row",
                        alignItems: "center",
                        borderBottomWidth: 0.9,
                        borderBottomColor: isDarkMode ? "#2A2A2A" : "#e2e8f0",
                        backgroundColor: theme.background,
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: isDarkMode ? 0.3 : 0.1,
                        shadowRadius: 4,
                        elevation: 3,
                    }}
                >
                    <TouchableOpacity onPress={onClose} style={tw`p-2 -ml-2`}>
                        <Ionicons name="arrow-back" size={scale(24)} color="#00A859" />
                    </TouchableOpacity>

                    <View
                        style={{
                            flex: 1,
                            flexDirection: "row",
                            alignItems: "center",
                            backgroundColor: isDarkMode
                                ? (isFocused ? "#111111" : "#111111")
                                : (isFocused ? "rgba(0, 168, 89, 0.04)" : "#ffffff"),
                            borderWidth: 0.9,
                            borderColor: isDarkMode
                                ? (isFocused ? "#00A859" : "#2A2A2A")
                                : (isFocused ? "rgba(0, 168, 89, 0.25)" : "#e2e8f0"),
                            borderRadius: scale(8),
                            marginHorizontal: scale(10),
                            paddingHorizontal: scale(12),
                            height: verticalScale(46),
                        }}
                    >
                        <TextInput
                            autoFocus
                            placeholder="Search by area, building"
                            placeholderTextColor="#9ca3af"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            style={{
                                flex: 1,
                                fontSize: scale(14),
                                fontFamily: FONTS.regular,
                                color: theme.text,
                            }}
                        />
                    </View>

                    <TouchableOpacity
                        onPress={() => setAdvancedFilterVisible(true)}
                        style={{
                            width: scale(38),
                            height: scale(38),
                            borderRadius: scale(8),
                            backgroundColor: isDarkMode ? "#2A2A2A" : "#eff1f5",
                            alignItems: "center",
                            justifyContent: "center",
                            borderWidth: 0.9,
                            borderColor: isDarkMode ? "#555555" : "#e2e8f0",
                        }}
                    >
                        <FilterIcon size={scale(18)} color={isDarkMode ? "#ffffff" : "#64748b"} />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: verticalScale(30) }}>
                    {/* Current Location */}
                    <TouchableOpacity
                        style={[
                            tw`flex-row items-center`,
                            {
                                paddingHorizontal: scale(20),
                                paddingVertical: verticalScale(10),
                                borderTopWidth: 0.9,
                                borderBottomWidth: 0.9,
                                borderColor: isDarkMode ? "#2A2A2A" : "#f1f5f9",
                                marginBottom: verticalScale(16),
                            },
                        ]}
                    >
                        <View
                            style={{
                                width: scale(26),
                                height: scale(26),
                                borderRadius: scale(13),
                                backgroundColor: "rgba(0, 168, 89, 0.12)",
                                alignItems: "center",
                                justifyContent: "center",
                                marginRight: scale(14),
                            }}
                        >
                            <MaterialCommunityIcons name="navigation-variant" size={scale(16)} color="#00A859" />
                        </View>
                        <Text
                            style={{
                                fontSize: scale(13.5),
                                fontFamily: FONTS.bold,
                                color: "#00A859",
                            }}
                        >
                            Current Location
                        </Text>
                    </TouchableOpacity>

                    {/* Recent Searches */}
                    <View style={tw`mb-6`}>
                        <Text style={styles.sectionHeader}>RECENT SEARCHES</Text>
                        {RECENT_SEARCHES.map((item, idx) => (
                            <TouchableOpacity key={item.id} style={styles.rowItem}>
                                <Ionicons name="time-outline" size={scale(18)} color="#94a3b8" style={tw`mr-4`} />
                                <View style={[tw`flex-1`, styles.rowBorder(isDarkMode)]}>
                                    <View style={tw`flex-row items-center`}>
                                        <Text style={[styles.titleText, { color: theme.text }]}>{item.title}</Text>
                                        <Text style={styles.subtitleText}>{item.subtitle}</Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Saved Searches */}
                    <View style={tw`mb-6`}>
                        <Text style={styles.sectionHeader}>SAVED SEARCHES</Text>
                        {SAVED_SEARCHES.map((item, idx) => (
                            <TouchableOpacity key={item.id} style={styles.rowItem}>
                                <Ionicons name="heart" size={scale(18)} color="#00A859" style={tw`mr-4`} />
                                <View style={[tw`flex-1`, styles.rowBorder(isDarkMode)]}>
                                    <View style={tw`flex-row items-center`}>
                                        <Text style={[styles.titleText, { color: "#00A859" }]}>{item.title}</Text>
                                        <Text style={styles.subtitleText}>{item.subtitle}</Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Suggested Searches */}
                    <View style={tw`mb-6`}>
                        <Text style={styles.sectionHeader}>SUGGESTED SEARCHES</Text>
                        {SUGGESTED_SEARCHES.map((item, idx) => (
                            <TouchableOpacity key={item.id} style={styles.rowItem}>
                                <Ionicons name="search-outline" size={scale(18)} color="#94a3b8" style={tw`mr-4`} />
                                <View style={[tw`flex-1`, styles.rowBorder(isDarkMode)]}>
                                    <View style={tw`flex-row items-center`}>
                                        <Text style={[styles.titleText, { color: theme.text }]}>{item.title}</Text>
                                        <Text style={styles.subtitleText}>{item.subtitle}</Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            {/* Advanced Filters Overlay */}
            <AdvancedFilterScreen
                visible={advancedFilterVisible}
                onClose={() => setAdvancedFilterVisible(false)}
                onApply={() => {
                    setAdvancedFilterVisible(false);
                }}
            />
            <SafeAreaView edges={["bottom"]} style={{ backgroundColor: theme.background }} />
        </View>
    );
}

