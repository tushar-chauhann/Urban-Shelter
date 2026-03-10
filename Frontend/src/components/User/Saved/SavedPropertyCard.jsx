import React from "react";
import { View, Text, TouchableOpacity, Image, Dimensions } from "react-native";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { Ionicons } from "@expo/vector-icons";
import FavoriteToggle from "./FavoriteToggle";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function SavedPropertyCard({ property, theme, navigate }) {
    const { scale, verticalScale } = useResponsiveScale();

    return (
        <View
            style={[
                tw`mb-6 overflow-hidden`,
                {
                    backgroundColor: theme.background,
                    borderRadius: scale(16),
                    borderWidth: 1,
                    borderColor: theme.border,
                }
            ]}
        >
            {/* Image Section */}
            <View style={{ height: verticalScale(220), backgroundColor: '#f3f4f6' }}>
                <Image
                    source={{ uri: property.image || property.images?.[0]?.url }}
                    style={tw`w-full h-full`}
                    resizeMode="cover"
                />

                {/* Bottom Overlay Info (matching Figma) */}
                <View style={[tw`absolute bottom-0 left-0 right-0 p-4`, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
                    <View style={tw`flex-row justify-between items-end`}>
                        <View>
                            <Text style={{ fontSize: scale(18), fontFamily: FONTS.bold, color: '#fff', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 3 }}>
                                {property.price}
                            </Text>
                            <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: '#fff', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 3 }}>
                                {property.location?.toUpperCase()}
                            </Text>
                        </View>

                        <FavoriteToggle
                            property={property}
                            size={20}
                        />
                    </View>
                </View>
            </View>

            {/* Bottom Actions */}
            <View style={[tw`flex-row border-t`, { borderColor: theme.border }]}>
                <TouchableOpacity
                    style={[tw`flex-1 py-3 items-center border-r`, { borderColor: theme.border }]}
                >
                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.text }}>
                        SAVED TO COLLECTION
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => navigate?.("propertyFullDetails", { property })}
                    style={tw`flex-1 py-3 items-center`}
                >
                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.text }}>
                        VIEW LISTING
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
