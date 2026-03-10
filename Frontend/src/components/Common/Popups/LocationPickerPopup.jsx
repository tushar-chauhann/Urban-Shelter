import React, { useContext, useEffect, useRef } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    Modal,
    Animated,
    ScrollView,
} from "react-native";
import tw from "twrnc";
import { FONTS } from "../Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

// ── Data ──────────────────────────────────────────────────────────────────────

const ACTIVE_LOCATIONS = [
    { id: "mumbai", label: "Mumbai" },
    { id: "thane", label: "Thane" },
    { id: "navi-mumbai", label: "Navi Mumbai" },
];

const COMING_SOON_LOCATIONS = [
    { id: "delhi", label: "New Delhi" },
    { id: "bangalore", label: "Bangalore" },
    { id: "dubai", label: "Dubai" },
    { id: "london", label: "London" },
    { id: "new-york", label: "New York" },
    { id: "singapore", label: "Singapore" },
];

// ── Main Component ────────────────────────────────────────────────────────────

export default function LocationPickerPopup({
    visible,
    onClose,
    selectedLocation = "mumbai",
    onSelectLocation,
    onNotifyMe,
}) {
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);

    const slideAnim = useRef(new Animated.Value(-300)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.spring(slideAnim, {
                    toValue: 0,
                    friction: 20,
                    tension: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: -300,
                    duration: 180,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 0,
                    duration: 180,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible]);

    const bg = isDarkMode ? "#111111" : "#ffffff";
    const textColor = isDarkMode ? theme.text : "#111111";
    const subtextColor = isDarkMode ? "#8A8A8E" : "#8A8A8E";
    const sectionLabelColor = isDarkMode ? "#8A8A8E" : "#9ca3af";
    const separatorColor = isDarkMode ? "#2A2A2A" : "#f3f4f6";

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            {/* Backdrop — dismiss on press */}
            <TouchableWithoutFeedback onPress={onClose}>
                <Animated.View
                    style={{
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        left: 0,
                        right: 0,
                        backgroundColor: "rgba(0,0,0,0.25)",
                        opacity: opacityAnim,
                    }}
                />
            </TouchableWithoutFeedback>

            {/* Popup panel — slides down from top just below navbar */}
            <Animated.View
                style={{
                    position: "absolute",
                    // Positioned top ~110 to clear the status bar + navbar area
                    top: verticalScale(100),
                    left: scale(16),
                    right: scale(95),
                    backgroundColor: bg,
                    borderRadius: scale(12),
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: scale(8) },
                    shadowOpacity: isDarkMode ? 0.4 : 0.12,
                    shadowRadius: scale(24),
                    elevation: 20,
                    transform: [{ translateY: slideAnim }],
                    opacity: opacityAnim,
                    zIndex: 999,
                    overflow: "hidden",
                }}
            >

                {/* ── SCROLLABLE LOCATION LIST ── */}
                <ScrollView
                    style={{ maxHeight: verticalScale(420) }}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    {/* ACTIVE LOCATIONS section */}
                    <View style={{ paddingTop: verticalScale(10) }}>
                        <Text
                            style={{
                                fontSize: scale(8.5),
                                fontFamily: FONTS.bold,
                                color: sectionLabelColor,
                                letterSpacing: scale(1.8),
                                textTransform: "uppercase",
                                paddingHorizontal: scale(16),
                                paddingBottom: verticalScale(6),
                            }}
                        >
                            Active Locations
                        </Text>

                        {ACTIVE_LOCATIONS.map((loc) => {
                            const isSelected = selectedLocation === loc.id;
                            return (
                                <TouchableOpacity
                                    key={loc.id}
                                    onPress={() => {
                                        onSelectLocation && onSelectLocation(loc.id, loc.label);
                                        onClose();
                                    }}
                                    activeOpacity={0.7}
                                    style={{
                                        flexDirection: "row",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        paddingHorizontal: scale(16),
                                        paddingVertical: verticalScale(13),
                                        backgroundColor: isSelected
                                            ? isDarkMode ? "rgba(34,197,94,0.08)" : "rgba(34,197,94,0.06)"
                                            : "transparent",
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: scale(13),
                                            fontFamily: isSelected ? FONTS.semiBold : FONTS.regular,
                                            color: isSelected ? (isDarkMode ? "#4ade80" : "#16a34a") : textColor,
                                        }}
                                    >
                                        {loc.label}
                                    </Text>

                                    {/* Green active dot */}
                                    {isSelected && (
                                        <View
                                            style={{
                                                width: scale(8),
                                                height: scale(8),
                                                borderRadius: scale(4),
                                                backgroundColor: "#22c55e",
                                            }}
                                        />
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    {/* Divider */}
                    <View
                        style={{
                            height: 1,
                            backgroundColor: separatorColor,
                            marginVertical: verticalScale(4),
                        }}
                    />

                    {/* COMING SOON section */}
                    <View style={{ paddingBottom: verticalScale(10) }}>
                        <Text
                            style={{
                                fontSize: scale(8.5),
                                fontFamily: FONTS.bold,
                                color: sectionLabelColor,
                                letterSpacing: scale(1.8),
                                textTransform: "uppercase",
                                paddingHorizontal: scale(16),
                                paddingVertical: verticalScale(8),
                            }}
                        >
                            Coming Soon
                        </Text>

                        {COMING_SOON_LOCATIONS.map((loc) => (
                            <View
                                key={loc.id}
                                style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    paddingHorizontal: scale(16),
                                    paddingVertical: verticalScale(10),
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: scale(13),
                                        fontFamily: FONTS.regular,
                                        color: subtextColor,
                                    }}
                                >
                                    {loc.label}
                                </Text>

                                <TouchableOpacity
                                    onPress={() => onNotifyMe && onNotifyMe(loc.id, loc.label)}
                                    activeOpacity={0.7}
                                    style={{
                                        paddingHorizontal: scale(12),
                                        paddingVertical: verticalScale(5),
                                        backgroundColor: "rgba(34,197,94,0.1)",
                                        borderRadius: scale(4),
                                        borderWidth: 1,
                                        borderColor: "rgba(34,197,94,0.3)",
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: scale(9),
                                            fontFamily: FONTS.bold,
                                            color: "#22c55e",
                                            letterSpacing: scale(0.5),
                                        }}
                                    >
                                        NOTIFY ME
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ))}
                    </View>
                </ScrollView>
            </Animated.View>
        </Modal>
    );
}
