import React, { useState, useRef, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    Animated,
    TouchableWithoutFeedback,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { useContext } from "react";

const SORT_OPTIONS = [
    { id: "recommended", label: "Recommended" },
    { id: "price_low_high", label: "Price: Low to High" },
    { id: "price_high_low", label: "Price: High to Low" },
    { id: "newest", label: "Newest Listed" },
    { id: "larger_size", label: "Larger Size" },
];

export default function SortByPopup({ visible, anchorPosition, onClose, onSelect, selectedSort = "recommended" }) {
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(-10)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 150,
                    useNativeDriver: true,
                }),
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 150,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 100,
                    useNativeDriver: true,
                }),
                Animated.timing(slideAnim, {
                    toValue: -10,
                    duration: 100,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible]);

    const handleSelect = (id) => {
        onSelect?.(id);
        onClose?.();
    };

    if (!visible) return null;

    return (
        <Modal transparent visible={visible} animationType="none" onRequestClose={onClose}>
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.backdrop}>
                    <TouchableWithoutFeedback>
                        <Animated.View
                            style={[
                                styles.popup,
                                {
                                    backgroundColor: isDarkMode ? "#111111" : "#ffffff",
                                    top: anchorPosition?.y ?? 200,
                                    left: anchorPosition?.x ?? 20,
                                    opacity: fadeAnim,
                                    transform: [{ translateY: slideAnim }],
                                },
                            ]}
                        >
                            {SORT_OPTIONS.map((option, index) => {
                                const isSelected = selectedSort === option.id;
                                const isFirst = index === 0;
                                const isLast = index === SORT_OPTIONS.length - 1;

                                return (
                                    <TouchableOpacity
                                        key={option.id}
                                        onPress={() => handleSelect(option.id)}
                                        activeOpacity={0.7}
                                        style={[
                                            styles.option,
                                            isSelected && { backgroundColor: isDarkMode ? "#3b82f6" : "#EBF3FF" },
                                            isFirst && styles.optionFirst,
                                            isLast && styles.optionLast,
                                            !isLast && { borderBottomWidth: 1, borderBottomColor: isDarkMode ? "#2A2A2A" : "#f0f0f0" },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.optionText,
                                                {
                                                    color: isSelected
                                                        ? (isDarkMode ? "#ffffff" : "#1d4ed8")
                                                        : (isDarkMode ? "#8A8A8E" : "#1A1A1A"),
                                                    fontFamily: isSelected ? FONTS.bold : FONTS.medium,
                                                }
                                            ]}
                                        >
                                            {option.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </Animated.View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
    },
    popup: {
        position: "absolute",
        width: 200,
        borderRadius: 6,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 20,
        overflow: "hidden",
    },
    option: {
        paddingHorizontal: 16,
        paddingVertical: 13,
    },
    optionFirst: {
        borderTopLeftRadius: 6,
        borderTopRightRadius: 6,
    },
    optionLast: {
        borderBottomLeftRadius: 6,
        borderBottomRightRadius: 6,
    },
    optionText: {
        fontSize: 14,
        letterSpacing: 0.1,
    },
});
