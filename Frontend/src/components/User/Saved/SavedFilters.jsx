import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { Ionicons } from "@expo/vector-icons";

export default function SavedFilters({ filters, onRemove, theme }) {
    const { scale, verticalScale } = useResponsiveScale();

    return (
        <View style={tw`mb-8`}>
            <View style={tw`flex-row justify-between items-center mb-5`}>
                <View style={tw`flex-row items-center`}>
                    <View style={{
                        width: scale(6),
                        height: scale(6),
                        borderRadius: scale(3),
                        backgroundColor: "black",
                        marginRight: scale(10),
                    }} />
                    <Text style={{
                        fontSize: scale(11.5),
                        fontFamily: FONTS.bold,
                        color: theme.text,
                        textTransform: 'uppercase',
                        letterSpacing: 1
                    }}>
                        Saved Filters
                    </Text>
                </View>
                <TouchableOpacity>
                    <Text style={{
                        fontSize: scale(11),
                        fontFamily: FONTS.medium,
                        color: "#9ca3af"
                    }}>
                        Edit
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={[tw`flex-row flex-wrap`, { gap: scale(8), rowGap: verticalScale(12) }]}>
                {filters.map((filter) => (
                    <View
                        key={filter.id}
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            borderWidth: 1,
                            borderColor: theme.border,
                            borderRadius: scale(4),
                            paddingHorizontal: scale(10),
                            paddingVertical: verticalScale(8),
                            backgroundColor: theme.background,
                        }}
                    >
                        <Text style={{
                            fontSize: scale(10),
                            fontFamily: FONTS.medium,
                            color: theme.text,
                            textTransform: 'uppercase',
                            letterSpacing: 0.5
                        }}>
                            {filter.label}
                        </Text>
                        <TouchableOpacity
                            onPress={() => onRemove(filter.id)}
                            style={tw`pl-1 py-1`} // Added padding to increase hit area
                            hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }} // Even larger touch radius
                        >
                            <Ionicons name="close-circle" size={scale(14)} color="#cbd5e1" />
                        </TouchableOpacity>
                    </View>
                ))}
            </View>
        </View>
    );
}
