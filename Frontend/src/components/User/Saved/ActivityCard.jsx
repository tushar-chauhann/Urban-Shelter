import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

/**
 * ActivityCard — A complex card for property-related activities (WhatsApp, Calls).
 */
export default function ActivityCard({ item, type = "WHATSAPP", theme }) {
    const { scale, verticalScale } = useResponsiveScale();
    const isWhatsApp = type === "WHATSAPP";
    const isProperty = type === "PROPERTY";

    const getActionIcon = () => {
        if (isWhatsApp) return "logo-whatsapp";
        if (isProperty) return "heart";
        return "call";
    };

    const getActionColor = () => {
        if (isWhatsApp) return "#25D366";
        if (isProperty) return "white";
        return "black";
    };

    const getFooterAction = () => {
        if (isWhatsApp) return "REPLY";
        if (isProperty) return "VIEW";
        return "CALL AGAIN";
    };

    const getStatusColor = () => {
        if (isWhatsApp) return "#25D366";
        if (isProperty) return "#cbd5e1";
        return "#cbd5e1";
    };

    return (
        <View style={[
            tw`mr-4 overflow-hidden bg-white`,
            {
                width: scale(230),
                borderRadius: scale(2),
                borderWidth: 1,
                borderColor: theme.border,
            }
        ]}>
            {/* Image Section */}
            <View style={{ height: verticalScale(240), backgroundColor: '#f3f4f6' }}>
                <Image
                    source={{ uri: item.image || "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1470&auto=format&fit=crop" }}
                    style={tw`w-full h-full`}
                    resizeMode="cover"
                />

                {/* Top Overlay: Timestamp */}
                <View style={tw`absolute top-3 right-3 bg-white/90 px-2 py-1 rounded-sm shadow-sm`}>
                    <Text style={{ fontSize: scale(9.5), fontFamily: FONTS.bold, color: "black", textTransform: 'uppercase' }}>
                        {item.time || "10:20 AM"}
                    </Text>
                </View>

                {/* Bottom Overlay: Price/Location + Action Icon */}
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.85)']}
                    style={tw`absolute bottom-0 left-0 right-0 p-4 pt-12`}
                >
                    <View style={tw`flex-row justify-between items-end`}>
                        <View style={tw`flex-1 mr-2`}>
                            <Text style={{ fontSize: scale(16), fontFamily: FONTS.serifBold, color: '#fff', marginBottom: verticalScale(2) }}>
                                ₹ {item.price || "4.2 Cr"}
                            </Text>
                            <Text style={{ fontSize: scale(8.5), fontFamily: FONTS.bold, color: '#fff', textTransform: 'uppercase', letterSpacing: 0.8, opacity: 0.9 }}>
                                {item.location || "WORLI, MUMBAI"}
                            </Text>
                        </View>

                        <View style={[
                            tw`w-9 h-9 rounded-full items-center justify-center shadow-lg`,
                            { backgroundColor: getActionColor() }
                        ]}>
                            <Ionicons
                                name={getActionIcon()}
                                size={scale(18)}
                                color={isProperty ? "black" : "#fff"}
                            />
                        </View>
                    </View>
                </LinearGradient>
            </View>

            {/* Footer Section */}
            <View style={[tw`flex-row items-center justify-between px-4 py-3.5`, { backgroundColor: theme.background }]}>
                <View style={tw`flex-row items-center flex-1 mr-2`}>
                    <View style={{
                        width: scale(6),
                        height: scale(6),
                        borderRadius: scale(3),
                        backgroundColor: getStatusColor(),
                        marginRight: scale(8),
                    }} />
                    <Text style={{
                        fontSize: scale(8),
                        fontFamily: FONTS.bold,
                        color: "#64748b",
                        textTransform: 'uppercase',
                        letterSpacing: 0.5,
                        flexShrink: 1
                    }} numberOfLines={1}>
                        {isWhatsApp ? `LAST MESSAGE: ${item.lastMessage}` : isProperty ? `SAVED AS FAVORITE` : `${item.callType} - ${item.duration}`}
                    </Text>
                </View>

                <TouchableOpacity>
                    <Text style={{
                        fontSize: scale(8.5),
                        fontFamily: FONTS.bold,
                        color: "black",
                        letterSpacing: 0.8,
                        textTransform: 'uppercase',
                    }}>
                        {getFooterAction()}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
