import React, { useContext } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import { ThemeContext } from "../../../context/ThemeContext";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { FONTS } from "../../Common/Fonts/FontConfig";
import SellerNavbar from "../Dashboard/SellerNavbar";

const ProtocolCard = ({ proto, title, subtitle, status, statusColor, authenticated, icon, scale, theme }) => {
    const isCompleted = status === "Authenticated" || status === "Completed";
    const isUnderReview = status === "Under Review" || status === "Processing...";
    const isPending = status === "Pending";

    let borderColor = theme.border;
    let bgColor = "transparent";
    let statusBg = theme.border;
    let statusTextColor = theme.subtext;

    if (isCompleted) {
        statusBg = "#DEF7EC"; // Light green
        statusTextColor = "#03543F"; // Dark green
    } else if (isUnderReview) {
        borderColor = "#FDE68A"; // Amber border
        bgColor = "rgba(254, 252, 232, 0.3)"; // Very light amber
        statusBg = "#FEF3C7"; // Light amber
        statusTextColor = "#92400E"; // Dark amber
    } else if (isPending) {
        statusBg = theme.border;
        statusTextColor = theme.subtext;
    }

    return (
        <View style={[
            tw`border rounded-2xl p-5 mb-4`,
            { borderColor: borderColor, backgroundColor: bgColor }
        ]}>
            <View style={tw`flex-row justify-between items-start mb-1`}>
                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: isUnderReview ? "#D97706" : theme.subtext, letterSpacing: 1 }}>
                    PROTO {proto}
                </Text>
                <View style={[tw`px-2 py-0.5 rounded-full`, { backgroundColor: statusBg }]}>
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(9), color: statusTextColor, letterSpacing: 0.5 }}>
                        {status.toUpperCase()}
                    </Text>
                </View>
            </View>

            <View style={tw`flex-row items-center gap-3 mb-3`}>
                <View style={[tw`w-8 h-8 rounded-full flex items-center justify-center`, { backgroundColor: isUnderReview ? "#FEF3C7" : theme.border }]}>
                    <Ionicons name={icon} size={scale(16)} color={isUnderReview ? "#B45309" : theme.text} />
                </View>
                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(14), color: theme.text }}>
                    {title}
                </Text>
            </View>

            <Text style={{ fontFamily: FONTS.regular, fontSize: scale(12), color: theme.subtext, marginBottom: scale(16) }}>
                {subtitle}
            </Text>

            <TouchableOpacity
                disabled={isCompleted || isUnderReview}
                style={[
                    tw`w-full h-10 rounded-xl flex items-center justify-center border`,
                    isCompleted ? { borderColor: theme.border, backgroundColor: theme.border } :
                        isUnderReview ? { borderColor: "#FDE68A", backgroundColor: "rgba(254, 252, 232, 0.5)" } :
                            { backgroundColor: theme.text, borderColor: theme.text }
                ]}
            >
                <Text style={{
                    fontFamily: FONTS.bold,
                    fontSize: scale(10),
                    letterSpacing: 1,
                    color: isCompleted ? theme.subtext : isUnderReview ? "#B45309" : theme.background
                }}>
                    {isCompleted ? "COMPLETED" : isUnderReview ? "PROCESSING..." : "INITIALIZE PROTOCOL"}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default function Verification({ onMenuPress, onProfilePress, onBack }) {
    const { theme } = useContext(ThemeContext);
    const { scale } = useResponsiveScale();

    const privileges = [
        "Unlimited Property Listings",
        "Priority Lead Allocation",
        "Co-working Space Access",
        "Quarterly Networking Events",
        "Dedicated Relationship Manager"
    ];

    return (
        <SafeAreaView style={[tw`flex-1`, { backgroundColor: theme.background }]} edges={["top"]}>
            <SellerNavbar
                title="Verification"
                onMenuPress={onMenuPress}
                onProfilePress={onProfilePress}
                theme={theme}
            />

            <ScrollView style={tw`flex-1`} contentContainerStyle={tw`px-5 py-6 pb-24`}>
                <View style={tw`mb-8`}>
                    <Text style={{ fontFamily: FONTS.serif, fontSize: scale(24), color: theme.text, marginBottom: scale(8) }}>
                        Identity Registry
                    </Text>
                    <Text style={{ fontFamily: FONTS.regular, fontSize: scale(12), color: theme.subtext, lineHeight: scale(18) }}>
                        Complete your partner validation protocols to unlock full registry privileges.
                    </Text>
                </View>

                {/* Validation Momentum */}
                <View style={tw`mb-8`}>
                    <View style={tw`flex-row justify-between items-end mb-3`}>
                        <View>
                            <Text style={{ fontFamily: FONTS.bold, fontSize: scale(14), color: theme.text }}>
                                Validation Momentum
                            </Text>
                            <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: theme.subtext, letterSpacing: 0.5 }}>
                                REGISTRY COMPLETION INDEX
                            </Text>
                        </View>
                    </View>

                    {/* Progress Bar */}
                    <View style={[tw`h-2 w-full rounded-full overflow-hidden mb-2`, { backgroundColor: theme.border }]}>
                        <View style={[tw`h-full rounded-full`, { backgroundColor: theme.text, width: "40%" }]} />
                    </View>

                    <View style={tw`flex-row justify-between`}>
                        <Text style={{ fontFamily: FONTS.regular, fontSize: scale(10), color: theme.subtext }}>
                            60% momentum required for Tier-1 access
                        </Text>
                        <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: theme.text }}>
                            2 / 5 protocols executed
                        </Text>
                    </View>
                </View>

                {/* Protocol Cards */}
                <ProtocolCard
                    proto="1"
                    title="Phone Verification"
                    subtitle="Device secured and linked to registry."
                    status="Authenticated"
                    icon="phone-portrait-outline"
                    scale={scale}
                    theme={theme}
                />
                <ProtocolCard
                    proto="2"
                    title="Email Verification"
                    subtitle="Corporate communication channel verified."
                    status="Authenticated"
                    icon="mail-outline"
                    scale={scale}
                    theme={theme}
                />
                <ProtocolCard
                    proto="3"
                    title="ID Document Upload"
                    subtitle="Government issued identification under manual review."
                    status="Under Review"
                    icon="document-text-outline"
                    scale={scale}
                    theme={theme}
                />
                <ProtocolCard
                    proto="4"
                    title="Bank Details"
                    subtitle="Link operational account for commission payouts."
                    status="Pending"
                    icon="card-outline"
                    scale={scale}
                    theme={theme}
                />
                <ProtocolCard
                    proto="5"
                    title="Business Information"
                    subtitle="GST and RERA registration details."
                    status="Pending"
                    icon="business-outline"
                    scale={scale}
                    theme={theme}
                />

                {/* Registry Privileges */}
                <View style={[tw`rounded-3xl p-6 mt-4`, { backgroundColor: "#111" }]}>
                    <Text style={{
                        fontFamily: FONTS.bold,
                        fontSize: scale(14),
                        color: "#FFF",
                        letterSpacing: 1,
                        marginBottom: scale(24),
                        borderBottomWidth: 1,
                        borderBottomColor: "rgba(255,255,255,0.1)",
                        paddingBottom: scale(16)
                    }}>
                        REGISTRY PRIVILEGES
                    </Text>
                    <View style={tw`gap-4`}>
                        {privileges.map((privilege, idx) => (
                            <View key={idx} style={tw`flex-row items-center gap-3`}>
                                <View style={[tw`w-1.5 h-1.5 rounded-full bg-green-500`, { shadowColor: "#22C55E", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 8, elevation: 4 }]} />
                                <Text style={{ fontFamily: FONTS.light, fontSize: scale(12), color: "#D1D5DB" }}>
                                    {privilege}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
