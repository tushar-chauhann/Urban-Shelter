import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Circle, Defs, Pattern, Rect } from "react-native-svg";

const DottedBackground = ({ width, height, theme }) => (
    <Svg width={width} height={height} style={tw`absolute inset-0`}>
        <Defs>
            <Pattern
                id="dots"
                x="0"
                y="0"
                width="14"
                height="14"
                patternUnits="userSpaceOnUse"
            >
                <Circle cx="2" cy="2" r="1" fill={theme.border} />
            </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#dots)" />
    </Svg>
);

export default function MapViews({ views = [], onRemove, theme }) {
    const { scale, verticalScale } = useResponsiveScale();

    if (views.length === 0) return null;

    return (
        <View style={tw`mb-2`}>
            {/* Header */}
            <View style={tw`flex-row justify-between items-center px-0 mb-4`}>
                <View style={tw`flex-row items-center`}>
                    <Ionicons name="map-outline" size={scale(16)} color={theme.text} style={tw`mr-2`} />
                    <Text style={{ fontSize: scale(11.5), fontFamily: FONTS.bold, color: theme.text, textTransform: 'uppercase', letterSpacing: 1 }}>
                        Map Views
                    </Text>
                </View>
                <TouchableOpacity>
                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, textTransform: 'uppercase' }}>
                        View All
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Horizontal Scroll List */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={tw`pb-4`}>
                {views.map((view) => (
                    <View key={view.id} style={[
                        tw`mr-4 overflow-hidden bg-white`,
                        {
                            width: scale(155),
                            borderRadius: scale(2),
                            borderWidth: 1,
                            borderColor: theme.border,
                            elevation: 1,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 1 },
                            shadowOpacity: 0.05,
                            shadowRadius: 2,
                        }
                    ]}>
                        {/* Map Preview Area */}
                        <View style={[
                            tw`items-center justify-center relative`,
                            { height: verticalScale(95), backgroundColor: '#f9fafb' }
                        ]}>
                            <DottedBackground width={scale(155)} height={verticalScale(95)} theme={theme} />

                            {/* Center Pin Icon */}
                            <View style={[
                                tw`w-9 h-9 rounded-full bg-black items-center justify-center shadow-md`,
                                { elevation: 3 }
                            ]}>
                                <Ionicons name="location-outline" size={scale(18)} color="#fff" />
                            </View>

                            {/* Remove Button (X) */}
                            <TouchableOpacity
                                onPress={() => onRemove && onRemove(view.id)}
                                activeOpacity={0.7}
                                style={[
                                    tw`absolute top-2 right-2 w-7 h-7 rounded-full bg-white items-center justify-center shadow-lg`,
                                    {
                                        elevation: 5,
                                        zIndex: 10,
                                        backgroundColor: 'white', // Ensure white bg for the circle
                                    }
                                ]}
                            >
                                <Ionicons name="close" size={scale(14)} color="#ef4444" />
                            </TouchableOpacity>
                        </View>

                        {/* Label Area */}
                        <View style={[tw`px-3 py-3 border-t`, { borderColor: '#f1f5f9' }]}>
                            <Text
                                numberOfLines={1}
                                style={{
                                    fontSize: scale(10),
                                    fontFamily: FONTS.bold,
                                    color: theme.text,
                                    textTransform: 'uppercase',
                                    textAlign: 'center',
                                    letterSpacing: 1.2,
                                }}
                            >
                                {view.title}
                            </Text>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}
