import React, { useState, useContext, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, TextInput, StatusBar, BackHandler, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import Svg, { Path, Circle } from "react-native-svg";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { useSelector, useDispatch } from "react-redux";
import { selectUser, updateUserProfile } from "../../../store/slices/userSlice";

// ── Icons ──
const ArrowLeftIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M19 12H5" />
        <Path d="M12 19l-7-7 7-7" />
    </Svg>
);

const UserIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <Circle cx="12" cy="7" r="4" />
    </Svg>
);

const InputField = ({ label, value, onChangeText, placeholder, scale, verticalScale, theme, isDarkMode, keyboardType, multiline, numberOfLines }) => (
    <View style={{ marginBottom: verticalScale(20) }}>
        <Text style={{
            fontSize: scale(11),
            fontFamily: FONTS.medium,
            color: isDarkMode ? "#9ca3af" : "#64748b",
            marginBottom: verticalScale(6),
        }}>{label}</Text>
        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={isDarkMode ? "#555" : "#94a3b8"}
            keyboardType={keyboardType ?? "default"}
            multiline={multiline}
            numberOfLines={numberOfLines}
            textAlignVertical={multiline ? "top" : "center"}
            style={{
                fontSize: scale(13),
                fontFamily: FONTS.regular,
                color: theme.text,
                borderWidth: 1,
                borderColor: isDarkMode ? "#2A2A2A" : "#e5e7eb",
                borderRadius: scale(16),
                paddingHorizontal: scale(12),
                paddingVertical: verticalScale(multiline ? 12 : 10),
                backgroundColor: isDarkMode ? "#111111" : "#ffffff",
                minHeight: multiline ? verticalScale(100) : verticalScale(48),
            }}
        />
    </View>
);

export default function EditProfile({ onBack }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const dispatch = useDispatch();
    const user = useSelector(selectUser);

    const handleUpdate = (key, value) => {
        dispatch(updateUserProfile({ [key]: value }));
    };

    // ── Hardware back button ──
    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (onBack) { onBack(); return true; }
            return false;
        });
        return () => sub.remove();
    }, [onBack]);

    return (
        <View style={[tw`flex-1`, { paddingTop: insets.top, backgroundColor: theme.background }]}>
            <StatusBar
                barStyle={isDarkMode ? "light-content" : "dark-content"}
                backgroundColor={theme.background}
                translucent={false}
            />

            {/* Header */}
            <View style={{
                paddingHorizontal: scale(20),
                paddingTop: verticalScale(12),
                paddingBottom: verticalScale(8),
            }}>
                <TouchableOpacity onPress={onBack} activeOpacity={0.7} style={{ width: scale(40), height: scale(40), justifyContent: "center" }}>
                    <ArrowLeftIcon size={scale(20)} color={theme.text} />
                </TouchableOpacity>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: scale(20), paddingBottom: verticalScale(100) }}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={{
                    fontSize: scale(26),
                    fontFamily: FONTS.medium,
                    color: theme.text,
                    marginBottom: verticalScale(12),
                }}>
                    Edit Profile
                </Text>

                {/* Profile Photo Selection */}
                <View style={{ alignItems: "center", marginBottom: verticalScale(32) }}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={async () => {
                            const result = await ImagePicker.launchImageLibraryAsync({
                                mediaTypes: ['images'],
                                allowsEditing: true,
                                aspect: [1, 1],
                                quality: 0.8,
                            });
                            if (!result.canceled) {
                                handleUpdate("profileImage", result.assets[0].uri);
                            }
                        }}
                        style={{
                            width: scale(100),
                            height: scale(100),
                            borderRadius: scale(50),
                            backgroundColor: isDarkMode ? "#111111" : "#F3F4F6",
                            alignItems: "center",
                            justifyContent: "center",
                            borderWidth: 1,
                            borderColor: isDarkMode ? "#2A2A2A" : "#E5E7EB",
                            overflow: "hidden",
                        }}
                    >
                        {user.profileImage ? (
                            <Image
                                source={{ uri: user.profileImage }}
                                style={{ width: "100%", height: "100%" }}
                            />
                        ) : (
                            <View style={{ alignItems: "center" }}>
                                <Ionicons name="camera-outline" size={scale(32)} color={isDarkMode ? "#555" : "#94a3b8"} />
                                <Text style={{
                                    fontSize: scale(10),
                                    fontFamily: FONTS.bold,
                                    color: isDarkMode ? "#555" : "#94a3b8",
                                    marginTop: verticalScale(4)
                                }}>ADD PHOTO</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Divider */}
                <View style={{
                    height: 1,
                    backgroundColor: isDarkMode ? "#1A1A1A" : "#f3f4f6",
                    marginHorizontal: -scale(20),
                    marginBottom: verticalScale(24),
                }} />

                {/* Fields */}
                <InputField label="Full Name" value={user.name} onChangeText={(val) => handleUpdate("name", val)} placeholder="Your name" scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />
                <InputField label="Email" value={user.email} onChangeText={(val) => handleUpdate("email", val)} placeholder="you@example.com" keyboardType="email-address" scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />
                <InputField label="Phone" value={user.phone} onChangeText={(val) => handleUpdate("phone", val)} placeholder="+91 XXXXX XXXXX" keyboardType="phone-pad" scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />
                <InputField label="City" value={user.city} onChangeText={(val) => handleUpdate("city", val)} placeholder="Location" scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />
                <InputField label="About" value={user.about} onChangeText={(val) => handleUpdate("about", val)} placeholder="Tell us about yourself..." multiline scale={scale} verticalScale={verticalScale} theme={theme} isDarkMode={isDarkMode} />
            </ScrollView>

            {/* Save Button */}
            <View style={{
                position: "absolute",
                bottom: 0, left: 0, right: 0,
                paddingHorizontal: scale(20),
                paddingTop: verticalScale(16),
                paddingBottom: insets.bottom + verticalScale(16),
                backgroundColor: theme.background,
            }}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={onBack}
                    style={{
                        backgroundColor: isDarkMode ? "#ffffff" : "#000000",
                        height: verticalScale(54),
                        borderRadius: scale(12),
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Text style={{
                        fontSize: scale(16),
                        fontFamily: FONTS.bold,
                        color: isDarkMode ? "#000000" : "#ffffff",
                        letterSpacing: 0.5,
                    }}>Save changes</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
