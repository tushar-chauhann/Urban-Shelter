import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { Ionicons } from "@expo/vector-icons";

export default function SearchHistory({ history, onRemove, onClearAll, theme }) {
    const { scale, verticalScale } = useResponsiveScale();

    return (
        <View style={tw`mb-8`}>
            {/* Header */}
            <View style={tw`flex-row justify-between items-center mb-5`}>
                <View style={tw`flex-row items-center`}>
                    <Ionicons name="time-outline" size={scale(16)} color={theme.text} style={tw`mr-2`} />
                    <Text style={{
                        fontSize: scale(11.5),
                        fontFamily: FONTS.bold,
                        color: theme.text,
                        textTransform: 'uppercase',
                        letterSpacing: 1
                    }}>
                        Search History
                    </Text>
                </View>
                {history.length > 0 && (
                    <TouchableOpacity onPress={onClearAll}>
                        <Text style={{
                            fontSize: scale(11),
                            fontFamily: FONTS.medium,
                            color: "#9ca3af"
                        }}>
                            Clear
                        </Text>
                    </TouchableOpacity>
                )}
            </View>

            {history.length === 0 ? (
                <View style={tw`items-center py-4`}>
                    <Text style={{ fontSize: scale(11), fontFamily: FONTS.regular, color: theme.subtext }}>No recent searches</Text>
                </View>
            ) : (
                <View style={[tw`gap-4`, { marginTop: verticalScale(5) }]}>
                    {history.map((item) => (
                        <View
                            key={item.id}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                backgroundColor: theme.background,
                                borderRadius: scale(2),
                                paddingHorizontal: scale(18),
                                paddingVertical: verticalScale(16),
                                borderWidth: 1,
                                borderColor: theme.border,
                            }}
                        >
                            <View style={{
                                width: scale(44),
                                height: scale(44),
                                borderWidth: 0.8,
                                borderColor: theme.border,
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: scale(2),
                                marginRight: scale(20),
                            }}>
                                <Ionicons name="search-outline" size={scale(20)} color="#cbd5e1" />
                            </View>

                            <View style={tw`flex-1`}>
                                <Text style={{
                                    fontSize: scale(14),
                                    fontFamily: FONTS.serifBold,
                                    color: theme.text,
                                    marginBottom: verticalScale(4),
                                    letterSpacing: -0.2
                                }}>
                                    {item.location}
                                </Text>
                                <Text style={{
                                    fontSize: scale(10.5),
                                    fontFamily: FONTS.medium,
                                    color: "#94a3b8",
                                    textTransform: 'uppercase',
                                    letterSpacing: 0.8
                                }}>
                                    {item.criteria}
                                </Text>
                            </View>

                            <View style={tw`flex-row items-center`}>
                                <Text style={{
                                    fontSize: scale(11),
                                    fontFamily: FONTS.medium,
                                    color: "#cbd5e1",
                                    marginRight: scale(18)
                                }}>
                                    {item.time}
                                </Text>
                                <TouchableOpacity onPress={() => onRemove(item.id)} style={tw`p-1`}>
                                    <Ionicons name="close" size={scale(14)} color="#cbd5e1" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </View>
            )}
        </View>
    );
}
