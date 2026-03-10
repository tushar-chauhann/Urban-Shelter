import React, { useState, useContext } from "react";
import { View, Text, TextInput } from "react-native";
import tw from "twrnc";
import { FONTS } from "../Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

/**
 * TextField - A premium, cinematic input component.
 * Fully theme-aware for dark/light mode. Features refined borders and smooth focus states.
 */
export default function TextField({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType = "default",
    multiline = false,
    style = {},
    inputStyle = {},
    ...props
}) {
    const { scale, verticalScale } = useResponsiveScale();
    const { theme } = useContext(ThemeContext);
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={[{ marginBottom: scale(20) }, style]}>
            {label && (
                <Text style={{
                    fontFamily: FONTS.bold,
                    fontSize: scale(11),
                    color: isFocused ? theme.text : theme.subtext,
                    marginBottom: scale(6),
                    textTransform: "uppercase",
                    letterSpacing: 1,
                }}>
                    {label}
                </Text>
            )}
            <View style={{
                borderRadius: scale(12),
                borderWidth: isFocused ? 1.5 : 1,
                borderColor: isFocused ? theme.text : theme.border,
                minHeight: multiline ? verticalScale(120) : verticalScale(56),
                paddingHorizontal: scale(16),
                justifyContent: multiline ? "flex-start" : "center",
                backgroundColor: theme.card,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: isFocused ? 0.05 : 0,
                shadowRadius: 8,
                elevation: isFocused ? 2 : 0,
            }}>
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={theme.subtext}
                    keyboardType={keyboardType}
                    multiline={multiline}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    style={[
                        {
                            fontFamily: multiline ? FONTS.regular : FONTS.medium,
                            fontSize: scale(14.5),
                            color: theme.text,
                            textAlignVertical: multiline ? "top" : "center",
                            paddingVertical: multiline ? scale(12) : 0,
                        },
                        inputStyle,
                    ]}
                    {...props}
                />
            </View>
        </View>
    );
}