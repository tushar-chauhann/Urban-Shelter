import React from "react";
import { View, Text, ScrollView, Animated, TouchableOpacity } from "react-native";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { Ionicons } from "@expo/vector-icons";
import ActivityCard from "./ActivityCard";

export default function ActivityLog({ pings = [], calls = [], savedProperties = [], theme }) {
    const { scale, verticalScale } = useResponsiveScale();

    return (
        <View style={tw`mb-8`}>
            {/* WHATSAPP PINGS SECTION */}
            <View style={tw`flex-row justify-between items-center mb-5`}>
                <View style={tw`flex-row items-center`}>
                    <View style={tw`mr-2`}>
                        <Ionicons name="logo-whatsapp" size={scale(16)} color="#22c55e" />
                    </View>
                    <Text style={{
                        fontSize: scale(11.5),
                        fontFamily: FONTS.bold,
                        color: theme.text,
                        textTransform: 'uppercase',
                        letterSpacing: 1
                    }}>
                        Whatsapp Pings
                    </Text>
                </View>
                {pings.length > 0 && (
                    <View style={[tw`px-2 py-0.5 rounded-sm`, { backgroundColor: theme.border }]}>
                        <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.text }}>
                            {pings.length}
                        </Text>
                    </View>
                )}
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={tw`pb-6`}>
                {pings.map((ping) => (
                    <ActivityCard key={ping.id} item={ping} type="WHATSAPP" theme={theme} />
                ))}
            </ScrollView>

            {/* CALLS MADE SECTION */}
            <View style={tw`flex-row justify-between items-center mt-4 mb-5`}>
                <View style={tw`flex-row items-center`}>
                    <Ionicons name="call-outline" size={scale(16)} color={theme.text} style={tw`mr-2`} />
                    <Text style={{
                        fontSize: scale(11.5),
                        fontFamily: FONTS.bold,
                        color: theme.text,
                        textTransform: 'uppercase',
                        letterSpacing: 1
                    }}>
                        Calls Made
                    </Text>
                </View>
                {calls.length > 0 && (
                    <View style={[tw`px-2 py-0.5 rounded-sm`, { backgroundColor: theme.border }]}>
                        <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.text }}>
                            {calls.length}
                        </Text>
                    </View>
                )}
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={tw`pb-6`}>
                {calls.map((call) => (
                    <ActivityCard key={call.id} item={call} type="CALL" theme={theme} />
                ))}
            </ScrollView>

            {/* SAVED PROPERTIES SECTION Header */}
            <View style={tw`flex-row justify-between items-center mt-4 mb-5`}>
                <View style={tw`flex-row items-center`}>
                    <Ionicons name="heart-outline" size={scale(16)} color={theme.text} style={tw`mr-2`} />
                    <Text style={{
                        fontSize: scale(11.5),
                        fontFamily: FONTS.bold,
                        color: theme.text,
                        textTransform: 'uppercase',
                        letterSpacing: 1
                    }}>
                        Saved Properties
                    </Text>
                </View>
                <View style={[tw`px-2 py-0.5 rounded-sm`, { backgroundColor: theme.border }]}>
                    <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.text }}>
                        {savedProperties.length}
                    </Text>
                </View>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={tw`pb-6`}>
                {savedProperties.map((prop) => (
                    <ActivityCard key={prop.id} item={prop} type="PROPERTY" theme={theme} />
                ))}
            </ScrollView>
        </View>
    );
}
