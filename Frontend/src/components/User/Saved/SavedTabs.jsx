import React from "react";
import { View, Text, TouchableOpacity, Animated } from "react-native";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import * as Haptics from "expo-haptics";

export default function SavedTabs({ activeTab, onTabChange, theme }) {
    const { scale, verticalScale } = useResponsiveScale();

    const handlePress = (tab) => {
        Haptics.selectionAsync();
        if (activeTab === tab) {
            onTabChange(tab, true); // True indicates it was already active
        } else {
            onTabChange(tab);
        }
    };

    return (
        <View style={[tw`flex-row mb-6`, { borderBottomWidth: 1.5, borderBottomColor: theme.border }]}>
            {/* SEARCHES Tab */}
            <TouchableOpacity
                onPress={() => handlePress("SEARCHES")}
                style={[
                    tw`mr-8 pb-3`,
                    activeTab === "SEARCHES" && {
                        borderBottomWidth: 2,
                        borderBottomColor: theme.text,
                        marginBottom: -1.5, // Overlap the container border
                    }
                ]}
            >
                <Text style={{
                    fontSize: scale(11),
                    fontFamily: FONTS.bold,
                    color: activeTab === "SEARCHES" ? theme.text : "#9ca3af",
                    letterSpacing: 1,
                }}>
                    SEARCHES
                </Text>
            </TouchableOpacity>

            {/* ACTIVITY Tab */}
            <TouchableOpacity
                onPress={() => handlePress("ACTIVITY")}
                style={[
                    tw`pb-3`,
                    activeTab === "ACTIVITY" && {
                        borderBottomWidth: 2,
                        borderBottomColor: theme.text,
                        marginBottom: -1.5, // Overlap the container border
                    }
                ]}
            >
                <Text style={{
                    fontSize: scale(11),
                    fontFamily: FONTS.bold,
                    color: activeTab === "ACTIVITY" ? theme.text : "#9ca3af",
                    letterSpacing: 1,
                }}>
                    ACTIVITY
                </Text>
            </TouchableOpacity>
        </View>
    );
}
