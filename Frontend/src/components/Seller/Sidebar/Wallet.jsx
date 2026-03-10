import React, { useState, useContext } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Animated,
    Dimensions,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";
import SellerNavbar from "../Dashboard/SellerNavbar";

const { width } = Dimensions.get("window");

// ── Ledger Item (Investment Vault) ───────────────────────────────────────────
const LedgerItem = ({ date, title, description, amount, type, scale, theme, isDarkMode }) => {
    const isInflow = type === "INFLOW";
    return (
        <View style={[
            tw`mx-5 p-5 rounded-2xl border mb-3`,
            {
                backgroundColor: theme.card,
                borderColor: theme.border,
                elevation: 4,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: isDarkMode ? 0.3 : 0.1,
                shadowRadius: 6
            }
        ]}>
            <View style={tw`flex-row justify-between items-start mb-4`}>
                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8.5), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1 }}>{date}</Text>
                <View style={[tw`px-2 py-0.5 rounded-full`, { backgroundColor: isInflow ? "rgba(34,197,94,0.1)" : "#000000" }]}>
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(7.5), color: isInflow ? "#22C55E" : "#FFFFFF", textTransform: "uppercase", letterSpacing: 1 }}>{type}</Text>
                </View>
            </View>

            <View style={tw`mb-6`}>
                <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(16), color: theme.text, marginBottom: scale(3) }}>{title}</Text>
                <Text style={{ fontFamily: FONTS.medium, fontSize: scale(12), color: theme.subtext, marginBottom: scale(8) }}>{description}</Text>
                <View style={tw`flex-row items-center`}>
                    <Feather name="check-circle" size={scale(11)} color={theme.subtext} style={tw`mr-1.2`} />
                    <Text style={{ fontFamily: FONTS.medium, fontSize: scale(9), color: theme.subtext }}>Verified Protocol</Text>
                </View>
            </View>

            <View style={tw`flex-row justify-between items-end`}>
                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8.5), color: theme.subtext, textTransform: "uppercase" }}>INR INDEX</Text>
                <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(20), color: isInflow ? "#22C55E" : "#EF4444" }}>
                    {isInflow ? "+" : "-"}₹{amount.toLocaleString()}
                </Text>
            </View>
        </View>
    );
};

// ── Main Wallet Screen ───────────────────────────────────────────────────────
export default function SellerWallet({ onMenuPress, onProfilePress }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);

    const ledgerData = [
        { date: "15 JAN 2025", title: "Subscription Renewal", description: "6 months plan", amount: 10000, type: "INFLOW" },
        { date: "12 JAN 2025", title: "Platform Fee", description: "Monthly maintenance", amount: 4500, type: "OUTFLOW" },
        { date: "10 JAN 2025", title: "Commission Payout", description: "Lodha World One", amount: 25000, type: "INFLOW" },
        { date: "01 JAN 2025", title: "Marketing Boost", description: "Instagram Ads", amount: 1500, type: "OUTFLOW" },
        { date: "28 DEC 2024", title: "Subscription", description: "Premium Plan", amount: 5000, type: "INFLOW" },
        { date: "25 DEC 2024", title: "Service Tax", description: "Q4 Payment", amount: 3200, type: "OUTFLOW" },
    ];

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            <View style={{ paddingTop: insets.top, backgroundColor: theme.background }}>
                <SellerNavbar
                    title="My Wallet"
                    onMenuPress={onMenuPress}
                    onProfilePress={onProfilePress}
                    theme={theme}
                />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: verticalScale(40), backgroundColor: theme.background }}
            >
                <View style={{ height: scale(20) }} />

                {/* ── Investment Vault (Ledger) ─────────────────────── */}
                <View style={tw`mb-4 px-6 flex-row justify-between items-end`}>
                    <View>
                        <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(18), color: theme.text, marginBottom: scale(3) }}>Investment Vault</Text>
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(7.5), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1.5 }}>A CHRONOLOGICAL LEDGER</Text>
                    </View>
                    <TouchableOpacity style={tw`pb-1`}>
                        <Feather name="filter" size={scale(16)} color={theme.text} />
                    </TouchableOpacity>
                </View>

                {/* Divider Line (Full Width with Shadow) */}
                <View style={[
                    tw`mb-6`,
                    {
                        height: 1,
                        backgroundColor: theme.border,
                        opacity: 0.3,
                        width: '100%',
                        elevation: 6,
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 3 },
                        shadowOpacity: 0.25,
                        shadowRadius: 4
                    }
                ]} />

                <View style={tw`mb-4`}>
                    {ledgerData.map((item, idx) => (
                        <LedgerItem
                            key={idx}
                            {...item}
                            scale={scale}
                            theme={theme}
                            isDarkMode={isDarkMode}
                        />
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}
