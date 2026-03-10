import React, { useState, useContext } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    StyleSheet,
    StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function SellerGrowthScreen({ onMenuPress, onProfilePress }) {
    const insets = useSafeAreaInsets();
    const { scale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const [expandedTier, setExpandedTier] = useState(1);

    const tiers = [
        {
            id: 1,
            name: "Starter",
            tenure: "0 Months",
            threshold: "₹0",
            intelligence: "Basic Analytics",
            active: true,
            perks: ["Standard listing visibility", "Basic property showcase", "Email support within 48 hours"],
            pulse: ["Total views tracking", "Click-through rate", "Impression counter", "Engagement metrics", "Property-wise analytics selector"]
        },
        {
            id: 2,
            name: "Explorer",
            tenure: "1 Month Active",
            threshold: "₹15,000",
            intelligence: "Location Insights",
            perks: ["+20% listing visibility boost", "Priority in location searches", "Email & chat support"],
            pulse: ["Top search locations", "Geographic distribution maps", "City-wise interest analytics", "Regional trends", "2.4x more targeted reach"]
        },
        {
            id: 3,
            name: "Professional",
            tenure: "3 Months Active",
            threshold: "₹35,000",
            intelligence: "Category & Property\nIntelligence",
            perks: ["+35% accuracy in buyer matching", "Featured in category searches", "Priority email & chat support", "Property comparison advantage"],
            pulse: ["Property type preferences", "Price range analysis", "Bedroom configuration trends", "Amenity popularity insights", "56% faster listing sales"]
        },
        {
            id: 4,
            name: "Expert",
            tenure: "6 Months Active",
            threshold: "₹60,000",
            intelligence: "Buyer Demographics\nIntelligence",
            perks: ["+50% qualified inquiry calls", "VIP badge on all listings", "Priority customer support 24/7", "Verified seller status"],
            pulse: ["Age distribution analytics", "Income brackets", "Family size patterns", "Profession insights", "4.1x inquiry quality boost"]
        },
        {
            id: 5,
            name: "Master",
            tenure: "9 Months Active",
            threshold: "₹90,000",
            intelligence: "Time-Based\nOptimization",
            perks: ["+75% engagement boost", "Prime time slot visibility", "Seasonal campaign priority", "Weekly performance reports"],
            pulse: ["Peak search hours", "Day-wise activity", "Seasonal trends", "Monthly patterns", "3.7x more engagement"]
        },
        {
            id: 6,
            name: "Elite",
            tenure: "12 Months Active",
            threshold: "₹1,25,000",
            intelligence: "Competitive Market\nAnalysis",
            perks: ["360° marketing package", "Homepage carousel feature", "Social media promotion", "Professional photography support"],
            pulse: ["Market positioning", "Price competitiveness tracking", "Feature comparison tools", "Listing quality score", "2.8x competitive edge"]
        },
        {
            id: 7,
            name: "Champion",
            tenure: "15 Months Active",
            threshold: "₹1,75,000",
            intelligence: "Price Intelligence & \nElasticity",
            perks: ["Homepage video (30 sec)", "+2.5x conversion rate", "Premium video production", "Priority placement in search"],
            pulse: ["Price point analysis", "Budget distribution insights", "Price elasticity calculations", "Value perception analytics", "34% better pricing accuracy"]
        },
        {
            id: 8,
            name: "Legend",
            tenure: "18 Months Active",
            threshold: "₹2,50,000",
            intelligence: "Conversion Funnel\n Mastery",
            perks: ["Dedicated account manager", "Featured in all searches", "Custom landing pages", "Premium listing badges"],
            pulse: ["User journey mapping", "Drop-off identification", "Conversion tracking", "Engagement depth analysis", "5.2x higher conversions"]
        },
        {
            id: 9,
            name: "Icon",
            tenure: "24 Months Active",
            threshold: "₹3,50,000",
            intelligence: "Predictive AI Analytics",
            perks: ["Premium buyer network access", "Top 10 homepage guarantee", "Exclusive showcases", "White-glove concierge service"],
            pulse: ["Demand forecasting AI", "Price predictions", "Market trend analysis", "Sales probability calculator", "87% forecast accuracy"]
        },
        {
            id: 10,
            name: "Platinum Elite",
            tenure: "30 Months Active",
            threshold: "₹5,00,000",
            intelligence: "Advanced AI Insights &\n Custom Reports",
            perks: ["Permanent homepage hero position", "Personal marketing consultant", "Exclusive buyer events", "VIP networking opportunities"],
            pulse: ["AI recommendations engine", "Behavioral heatmaps", "Smart optimization tools", "White-label custom reports", "6.3x AI-driven performance"]
        }
    ];

    const momentumTasks = [
        { title: "Complete seller profile", points: 500, status: "completed" },
        { title: "Upload high-quality photos", points: 300, status: "completed" },
        { title: "Add property video tour", points: 500, status: "pending" },
        { title: "Respond within 2 hours", points: 200, status: "pending" },
        { title: "Maintain 95% response rate", points: 400, status: "completed" },
        { title: "Close a property deal", points: 2000, status: "pending" },
        { title: "Get 5-star buyer review", points: 600, status: "pending" },
        { title: "Monthly subscription renewal", points: 1000, status: "pending" },
        { title: "Refer another seller", points: 1500, status: "pending" },
        { title: "Update listings weekly", points: 150, status: "completed" }
    ];

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            {/* Custom Header */}
            <View style={[
                tw`flex-row items-center px-5 pb-3 border-b`,
                { paddingTop: insets.top + scale(10), borderColor: theme.border }
            ]}>
                <TouchableOpacity onPress={onMenuPress} style={tw`p-1 mr-3`}>
                    <View style={{ width: scale(18), height: 1.5, backgroundColor: theme.icon, borderRadius: 1, marginBottom: 4 }} />
                    <View style={{ width: scale(18), height: 1.5, backgroundColor: theme.icon, borderRadius: 1, marginBottom: 4 }} />
                    <View style={{ width: scale(18), height: 1.5, backgroundColor: theme.icon, borderRadius: 1 }} />
                </TouchableOpacity>
                <Text style={{ fontFamily: FONTS.medium, fontSize: scale(18), color: theme.text, flex: 1, textAlign: "center" }}>
                    My Growth
                </Text>

                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={onProfilePress}
                    style={[
                        tw`w-8 h-8 rounded-full items-center justify-center`,
                        { backgroundColor: "#1E293B" }
                    ]}
                >
                    <Text style={{ fontSize: scale(12), color: "#FFFFFF", fontFamily: FONTS.bold }}>J</Text>
                    {/* Status Dot */}
                    <View style={[
                        tw`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2`,
                        { backgroundColor: "#22C55E", borderColor: theme.background }
                    ]} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + scale(29) }}>
                <View style={[tw`flex-row justify-between items-start px-5 border-b`, { borderColor: theme.border }]}>
                </View>
                {/* 1. Header Section */}
                <View style={tw`px-5 pt-12 mb-8`}>
                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: scale(8) }}>
                        THE ASCENT
                    </Text>
                    <Text style={{ fontSize: scale(28), fontFamily: FONTS.serif, color: theme.text, lineHeight: scale(34), marginBottom: scale(4) }}>
                        Registry Tiers
                    </Text>
                    <Text style={{ fontSize: scale(14), color: theme.subtext, fontFamily: FONTS.small }}>
                        Elevate your residency collection through platform momentum
                    </Text>
                </View>

                {/* 2. Active Tier Summary Card */}
                <View style={tw`px-5 mb-8`}>
                    <View style={[
                        tw`rounded-2xl px-6 py-8 overflow-hidden`,
                        { backgroundColor: isDarkMode ? theme.cardAlt : "#0F1419" }
                    ]}>
                        <View style={tw`flex-row justify-between items-start mb-6`}>
                            <View style={tw`flex-row items-center gap-4`}>
                                <View style={[
                                    tw`w-12 h-12 rounded-xl flex items-center justify-center border`,
                                    { backgroundColor: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.1)" }
                                ]}>
                                    <Ionicons name="shield-checkmark-outline" size={scale(24)} color="#4ADE80" />
                                </View>
                                <View style={tw`justify-center`}>
                                    <Text style={{ fontSize: scale(8), fontFamily: FONTS.bold, color: "#4ADE80", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: scale(4) }}>
                                        Active Tier
                                    </Text>
                                    <Text style={{ fontSize: scale(18), fontFamily: FONTS.serif, color: "#FFFFFF", includeFontPadding: false }}>
                                        Tier 1 – Starter
                                    </Text>
                                    <Text style={{ fontSize: scale(12), color: "#9CA3AF", marginTop: scale(2) }}>
                                        Established Residency{"\n"}Partner
                                    </Text>
                                </View>
                            </View>
                            <View style={tw`items-end justify-center pt-2`}>
                                <Text style={{ fontSize: scale(24), fontFamily: FONTS.light, color: "#FFFFFF", includeFontPadding: false, marginBottom: scale(2) }}>
                                    7,500
                                </Text>
                                <Text style={{ fontSize: scale(9), fontFamily: FONTS.medium, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 1 }}>
                                    Momentum
                                </Text>
                                <Text style={{ fontSize: scale(9), fontFamily: FONTS.medium, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 1 }}>
                                    Index
                                </Text>
                            </View>
                        </View>

                        <View style={[
                            tw`rounded-xl p-4 border`,
                            { backgroundColor: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.05)" }
                        ]}>
                            <View style={tw`flex-row justify-between mb-2`}>
                                <Text style={{ fontSize: scale(10), fontFamily: FONTS.medium, color: "#D1D5DB" }}>Journey to Tier 2</Text>
                                <Text style={{ fontSize: scale(10), fontFamily: FONTS.medium, color: "#D1D5DB" }}>7,500 / 15,000</Text>
                            </View>
                            <View style={[tw`w-full h-1.5 rounded-full overflow-hidden mb-2`, { backgroundColor: "#374151" }]}>
                                <View style={[tw`h-full rounded-full`, { backgroundColor: "#4ADE80", width: "50%" }]} />
                            </View>
                            <Text style={{ fontSize: scale(10), color: "#6B7280", textAlign: "center" }}>
                                7,500 points remaining to unlock Explorer
                            </Text>
                        </View>
                    </View>
                </View>

                {/* 3. Tier Cards - Accordion */}
                <View style={tw`mb-10`}>
                    {tiers.map((tier) => {
                        const isExpanded = expandedTier === tier.id;
                        return (
                            <TouchableOpacity
                                key={tier.id}
                                activeOpacity={isExpanded ? 1 : 0.8}
                                onPress={() => setExpandedTier(isExpanded ? null : tier.id)}
                                style={[
                                    tw`border overflow-hidden mb-3`,
                                    isExpanded ? tw`rounded-2xl` : tw`rounded-xl`,
                                    {
                                        backgroundColor: isExpanded ? (isDarkMode ? theme.cardAlt : "#0F1419") : theme.card,
                                        borderColor: isExpanded ? "transparent" : theme.border,
                                        marginHorizontal: scale(20)
                                    }
                                ]}
                            >
                                {/* Collapsed Header */}
                                <View style={[tw`p-4 flex-row items-center justify-between`]}>
                                    <View>
                                        <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: scale(4), color: isExpanded ? "#9CA3AF" : theme.subtext }}>
                                            Tier {tier.id} – {tier.name}
                                        </Text>
                                        {!isExpanded && (
                                            <View style={tw`flex-row items-center gap-3`}>
                                                <Text style={{ fontSize: scale(12), color: theme.subtext }}>{tier.tenure}</Text>
                                                <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: theme.border }} />
                                                <Text style={{ fontSize: scale(12), color: theme.subtext }}>{tier.threshold}</Text>
                                            </View>
                                        )}
                                        {isExpanded && (
                                            <Text style={{ fontSize: scale(20), fontFamily: FONTS.serif, color: "#FFFFFF" }}>{tier.intelligence}</Text>
                                        )}
                                    </View>
                                    <View style={tw`flex-row items-center gap-3`}>
                                        {!isExpanded && (
                                            <View style={[tw`px-1.5 py-0.5 rounded border`, { backgroundColor: isDarkMode ? "rgba(255,255,255,0.05)" : "#F9FAFB", borderColor: theme.border }]}>
                                                <Text style={{ fontSize: scale(8), fontFamily: FONTS.medium, color: theme.subtext }}>
                                                    {tier.intelligence}
                                                </Text>
                                            </View>
                                        )}
                                        <Ionicons name="chevron-down" size={scale(16)} color={isExpanded ? "#FFFFFF" : theme.subtext} style={{ transform: [{ rotate: isExpanded ? "180deg" : "0deg" }] }} />
                                    </View>
                                </View>

                                {/* Expanded Content */}
                                {isExpanded && (
                                    <View style={tw`px-4 pb-6`}>
                                        <View style={tw`flex-row mb-6`}>
                                            <View style={tw`flex-1 pr-3`}>
                                                <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: scale(12) }}>Residency Perks</Text>
                                                {tier.perks.map((perk, i) => (
                                                    <View key={i} style={tw`flex-row items-start gap-2 mb-2`}>
                                                        <View style={[tw`rounded-full items-center justify-center mt-0.5`, { width: scale(14), height: scale(14), backgroundColor: "rgba(74, 222, 128, 0.1)" }]}>
                                                            <Ionicons name="checkmark-circle-outline" size={scale(12)} color="#4ADE80" />
                                                        </View>
                                                        <Text style={{ fontSize: scale(12), color: "#D1D5DB", flex: 1, lineHeight: scale(16) }}>{perk}</Text>
                                                    </View>
                                                ))}
                                            </View>
                                            <View style={tw`flex-1 pl-3`}>
                                                <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: scale(12) }}>Pulse Modules</Text>
                                                {tier.pulse.map((mod, i) => (
                                                    <View key={i} style={tw`flex-row items-start gap-2 mb-2`}>
                                                        <View style={[tw`rounded-full items-center justify-center mt-0.5`, { width: scale(14), height: scale(14), backgroundColor: "rgba(96, 165, 250, 0.1)" }]}>
                                                            <Ionicons name="pulse-outline" size={scale(10)} color="#60A5FA" />
                                                        </View>
                                                        <Text style={{ fontSize: scale(12), color: "#D1D5DB", flex: 1, lineHeight: scale(16) }}>{mod}</Text>
                                                    </View>
                                                ))}
                                            </View>
                                        </View>

                                        <View style={[tw`flex-row items-center justify-between pt-4 border-t`, { borderColor: "rgba(255,255,255,0.1)" }]}>
                                            <View style={tw`flex-row gap-6`}>
                                                <View>
                                                    <Text style={{ fontSize: scale(9), color: "#6B7280", textTransform: "uppercase", marginBottom: scale(2), letterSpacing: 0.5 }}>Tenure</Text>
                                                    <Text style={{ fontSize: scale(12), fontFamily: FONTS.medium, color: "#FFFFFF" }}>{tier.tenure}</Text>
                                                </View>
                                                <View>
                                                    <Text style={{ fontSize: scale(9), color: "#6B7280", textTransform: "uppercase", marginBottom: scale(2), letterSpacing: 0.5 }}>Threshold</Text>
                                                    <Text style={{ fontSize: scale(12), fontFamily: FONTS.medium, color: "#FFFFFF" }}>{tier.threshold}</Text>
                                                </View>
                                            </View>
                                            <TouchableOpacity style={[
                                                tw`px-3 py-1.5 rounded-md`,
                                                { backgroundColor: tier.active ? "#4ADE80" : "#FFFFFF" }
                                            ]}>
                                                <Text style={{
                                                    fontSize: scale(9),
                                                    fontFamily: FONTS.bold,
                                                    textTransform: "uppercase",
                                                    letterSpacing: 1,
                                                    color: tier.active ? "#000000" : "#0F1419"
                                                }}>
                                                    {tier.active ? "Active Tier" : `Unlock Tier ${tier.id}`}
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* 4. Momentum Acquisition */}
                <View style={tw`px-5 mb-12`}>
                    <View style={tw`flex-row items-center justify-between mb-4`}>
                        <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.text }}>Momentum Acquisition</Text>
                        <Text style={{ fontSize: scale(10), fontFamily: FONTS.medium, color: theme.subtext }}>Next Review: 2d 14h</Text>
                    </View>

                    <View style={tw`gap-2`}>
                        {momentumTasks.map((task, i) => (
                            <View key={i} style={[
                                tw`flex-row items-center justify-between p-3 rounded-xl border`,
                                { backgroundColor: theme.card, borderColor: theme.border }
                            ]}>
                                <View style={tw`flex-row items-center gap-3`}>
                                    <View style={[
                                        tw`w-5 h-5 rounded-full items-center justify-center border`,
                                        {
                                            backgroundColor: task.status === "completed" ? "#22C55E" : "transparent",
                                            borderColor: task.status === "completed" ? "#22C55E" : theme.border
                                        }
                                    ]}>
                                        {task.status === "completed" && (
                                            <Ionicons name="checkmark-circle-outline" size={scale(14)} color="#FFFFFF" />
                                        )}
                                    </View>
                                    <Text style={{
                                        fontSize: scale(12),
                                        fontFamily: FONTS.medium,
                                        color: task.status === "completed" ? theme.subtext : theme.text,
                                        textDecorationLine: task.status === "completed" ? "line-through" : "none"
                                    }}>
                                        {task.title}
                                    </Text>
                                </View>
                                <Text style={{
                                    fontSize: scale(10),
                                    fontFamily: FONTS.bold,
                                    color: task.status === "completed" ? theme.border : "#16A34A"
                                }}>
                                    +{task.points} pts
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({});
