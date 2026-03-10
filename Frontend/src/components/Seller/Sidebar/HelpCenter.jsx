import React, { useState, useContext } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Dimensions,
    StatusBar,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import SellerNavbar from "../Dashboard/SellerNavbar";

const { width } = Dimensions.get("window");

const HelpCategory = ({ icon, title, scale, theme, onPress }) => (
    <TouchableOpacity
        onPress={onPress}
        style={[
            tw`p-5 rounded-3xl border items-center justify-center mb-4`,
            {
                width: (width - 60) / 2,
                backgroundColor: theme.card,
                borderColor: theme.border,
                elevation: 2,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4
            }
        ]}
    >
        <View style={[tw`w-12 h-12 rounded-2xl items-center justify-center mb-3`, { backgroundColor: theme.background }]}>
            <Feather name={icon} size={scale(24)} color={theme.primary} />
        </View>
        <Text style={{ fontFamily: FONTS.medium, fontSize: scale(13), color: theme.text, textAlign: "center" }}>{title}</Text>
    </TouchableOpacity>
);

const FAQItem = ({ question, scale, theme }) => (
    <TouchableOpacity
        style={[tw`flex-row items-center justify-between p-4 mb-3 border-b`, { borderBottomColor: theme.border }]}
    >
        <Text style={{ fontFamily: FONTS.regular, fontSize: scale(14), color: theme.text, flex: 1 }}>{question}</Text>
        <Ionicons name="chevron-forward" size={scale(18)} color={theme.subtext} />
    </TouchableOpacity>
);

export default function HelpCenter({ onMenuPress, onProfilePress, onContactSupport, onNavigate }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);

    const categories = [
        { id: "listings", title: "My Listings", icon: "home" },
        { id: "wallet", title: "Wallet & Payouts", icon: "credit-card" },
        { id: "settings", title: "Account Settings", icon: "user" },
        { id: "performance", title: "Performance", icon: "bar-chart-2" },
    ];

    const faqs = [
        "How do I boost my listing visibility?",
        "When will I receive my commission payout?",
        "How to update my verified seller status?",
        "What are the different subscription tiers?",
    ];

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            <View style={{ paddingTop: insets.top, backgroundColor: theme.background }}>
                <SellerNavbar
                    title="Help Center"
                    onMenuPress={onMenuPress}
                    onProfilePress={onProfilePress}
                    theme={theme}
                />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: verticalScale(40) }}
            >
                {/* Search Bar section */}
                <View style={tw`px-5 py-6`}>
                    <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(22), color: theme.text, marginBottom: scale(4) }}>
                        How can we help?
                    </Text>
                    <Text style={{ fontFamily: FONTS.medium, fontSize: scale(14), color: theme.subtext, marginBottom: scale(20) }}>
                        Search for topics or browse categories
                    </Text>

                    <View style={[
                        tw`flex-row items-center px-4 rounded-2xl border`,
                        { height: scale(50), backgroundColor: theme.card, borderColor: theme.border }
                    ]}>
                        <Feather name="search" size={scale(20)} color={theme.subtext} style={tw`mr-3`} />
                        <TextInput
                            placeholder="Describe your issue..."
                            placeholderTextColor={theme.subtext}
                            style={{ flex: 1, fontFamily: FONTS.regular, fontSize: scale(14), color: theme.text }}
                        />
                    </View>
                </View>

                {/* Categories Grid */}
                <View style={tw`px-5 flex-row flex-wrap justify-between`}>
                    {categories.map((cat) => (
                        <HelpCategory
                            key={cat.id}
                            {...cat}
                            scale={scale}
                            theme={theme}
                            onPress={() => onNavigate?.(cat.id)}
                        />
                    ))}
                </View>

                {/* Top FAQs */}
                <View style={tw`px-5 mt-8`}>
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(16), color: theme.text, marginBottom: scale(15) }}>
                        Popular Topics
                    </Text>
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} question={faq} scale={scale} theme={theme} />
                    ))}
                </View>

                {/* Contact CTA */}
                <View style={[tw`mx-5 mt-10 p-6 rounded-3xl border items-center`, { backgroundColor: theme.card, borderColor: theme.border }]}>
                    <View style={[tw`w-14 h-14 rounded-full items-center justify-center mb-4`, { backgroundColor: "rgba(34, 197, 94, 0.1)" }]}>
                        <Ionicons name="chatbubbles-outline" size={scale(28)} color="#22C55E" />
                    </View>
                    <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(18), color: theme.text, marginBottom: scale(4) }}>
                        Still need help?
                    </Text>
                    <Text style={{ fontFamily: FONTS.medium, fontSize: scale(14), color: theme.subtext, textAlign: "center", marginBottom: scale(20) }}>
                        Our dedicated support team is available 24/7 to assist you.
                    </Text>
                    <TouchableOpacity
                        onPress={onContactSupport}
                        style={[tw`w-full rounded-2xl items-center justify-center`, { height: scale(50), backgroundColor: theme.text === "#000000" ? "#000000" : "#FFFFFF" }]}
                    >
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(15), color: theme.background }}>
                            Contact Live Support
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}
