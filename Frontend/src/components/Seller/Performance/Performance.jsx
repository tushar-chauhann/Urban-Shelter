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

const MetricCard = ({ icon, label, value, trend, scale, theme, isDarkMode }) => (
    <View style={[
        tw`rounded-xl p-4 border`,
        {
            backgroundColor: isDarkMode ? "rgba(255,255,255,0.05)" : "#F9FAFB",
            borderColor: isDarkMode ? "rgba(255,255,255,0.05)" : "#F3F4F6",
            width: (SCREEN_WIDTH - scale(56)) / 2,
        }
    ]}>
        <View style={tw`flex-row items-start justify-between mb-2`}>
            <Ionicons name={icon} size={scale(16)} color={theme.subtext} />
            <View style={[
                tw`px-1.5 py-0.5 rounded-full`,
                { backgroundColor: trend.startsWith("+") ? "rgba(34, 197, 94, 0.1)" : "rgba(156, 163, 175, 0.1)" }
            ]}>
                <Text style={{
                    fontSize: scale(10),
                    color: trend.startsWith("+") ? "#22C55E" : theme.subtext,
                    fontFamily: FONTS.medium
                }}>
                    {trend}
                </Text>
            </View>
        </View>
        <Text style={{ fontSize: scale(22), color: theme.text, fontFamily: FONTS.regular }}>
            {value}
        </Text>
        <Text style={{ fontSize: scale(10), color: theme.subtext, marginTop: scale(4), fontFamily: FONTS.regular }}>
            {label}
        </Text>
    </View>
);

const LockedTierCard = ({ level, title, desc, features, yieldValue, scale, theme, isDarkMode, isLast }) => (
    <View style={tw`relative mb-8`}>
        {!isLast && (
            <View
                style={[
                    tw`absolute w-[1px]`,
                    {
                        backgroundColor: theme.border,
                        left: 19,
                        top: 40,
                        bottom: -32,
                        opacity: 0.3
                    }
                ]}
            />
        )}
        <View style={tw`flex-row items-start gap-4`}>
            <View style={[
                tw`w-10 h-10 rounded-full items-center justify-center border shrink-0 z-10`,
                { backgroundColor: theme.cardAlt, borderColor: theme.border }
            ]}>
                <Ionicons name="lock-closed-outline" size={scale(16)} color={theme.subtext} />
            </View>
            <View style={tw`flex-1`}>
                <View style={tw`flex-row items-center justify-between mb-1`}>
                    <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.text }}>{title}</Text>
                    <View style={[tw`border px-2 py-0.5 rounded`, { borderColor: theme.border }]}>
                        <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.subtext, textTransform: "uppercase", letterSpacing: 1 }}>
                            Tier {level} Restricted
                        </Text>
                    </View>
                </View>
                <Text style={{ fontSize: scale(10), color: theme.subtext, fontFamily: FONTS.regular, marginBottom: scale(16) }}>{desc}</Text>

                <View style={[
                    tw`rounded-2xl p-5 overflow-hidden border`,
                    {
                        backgroundColor: isDarkMode ? theme.cardAlt : "#0F1419",
                        borderColor: isDarkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(30, 41, 59, 0.3)"
                    }
                ]}>
                    <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: isDarkMode ? theme.subtext : "#6B7280", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: scale(8) }}>
                        Intelligence Preview
                    </Text>
                    <Text style={{ fontSize: scale(20), fontFamily: FONTS.light, color: isDarkMode ? theme.text : "#FFFFFF", marginBottom: scale(14) }}>
                        Calibrate Your Collection
                    </Text>

                    <View style={tw`flex-row flex-wrap gap-y-2 mb-5`}>
                        {features.map((feature, idx) => (
                            <View key={idx} style={[tw`flex-row items-center`, { width: "50%", gap: scale(6) }]}>
                                <View style={{ width: scale(2.5), height: scale(2.5), borderRadius: scale(1.25), backgroundColor: isDarkMode ? theme.subtext : "#6B7280" }} />
                                <Text style={{ fontSize: scale(9.5), color: isDarkMode ? "rgba(255,255,255,0.7)" : "#6B7280", fontFamily: FONTS.regular, flex: 1 }} numberOfLines={1}>
                                    {feature}
                                </Text>
                            </View>
                        ))}
                    </View>

                    <View style={[tw`flex-row items-center gap-6 mb-5 pt-4 border-t`, { borderColor: isDarkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(255,255,255,0.08)" }]}>
                        <View>
                            <Text style={{ fontSize: scale(8), color: isDarkMode ? theme.subtext : "#6B7280", textTransform: "uppercase", letterSpacing: 0.5, fontFamily: FONTS.regular }}>Reach Boost</Text>
                            <Text style={{ fontSize: scale(14), color: isDarkMode ? theme.text : "#FFFFFF", fontFamily: FONTS.medium }}>{yieldValue}</Text>
                        </View>
                        <View>
                            <Text style={{ fontSize: scale(8), color: isDarkMode ? theme.subtext : "#6B7280", textTransform: "uppercase", letterSpacing: 0.5, fontFamily: FONTS.regular }}>Efficiency</Text>
                            <Text style={{ fontSize: scale(14), color: isDarkMode ? theme.text : "#FFFFFF", fontFamily: FONTS.medium }}>38%</Text>
                        </View>
                        <View>
                            <Text style={{ fontSize: scale(8), color: isDarkMode ? theme.subtext : "#6B7280", textTransform: "uppercase", letterSpacing: 0.5, fontFamily: FONTS.regular }}>Yield Inc.</Text>
                            <Text style={{ fontSize: scale(14), color: isDarkMode ? theme.text : "#FFFFFF", fontFamily: FONTS.medium }}>₹42K</Text>
                        </View>
                    </View>

                    <TouchableOpacity style={[tw`w-full items-center py-3.5 rounded-full`, { backgroundColor: isDarkMode ? theme.text : "#FFFFFF" }]}>
                        <Text style={{ fontSize: scale(10), color: isDarkMode ? theme.background : "#000000", fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 1.5 }}>
                            Index Tier {level} Intelligence
                        </Text>
                    </TouchableOpacity>
                    <Text style={{ fontSize: scale(9), color: isDarkMode ? theme.subtext : "#6B7280", textAlign: "center", marginTop: scale(8), fontFamily: FONTS.regular }}>
                        Elevate your residency collection registry
                    </Text>
                </View>
            </View>
        </View>
    </View>
);

export default function SellerPerformanceScreen({ onMenuPress, onProfilePress }) {
    const insets = useSafeAreaInsets();
    const { scale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const [selectedProp, setSelectedProp] = useState("all");

    const growthPath = [
        { id: "01", active: true },
        { id: "lock" },
        { id: "lock" },
        { id: "lock" },
        { id: "lock" },
        { id: "lock" },
        { id: "lock" },
    ];

    const registries = [
        { id: "all", label: "Combined", title: "All Properties", status: "Live Indexing" },
        { id: "prop1", label: "Residency", title: "Oberoi Sky", status: "Active" },
        { id: "prop2", label: "Residency", title: "Rustomjee", status: "Active" },
        { id: "prop3", label: "Residency", title: "Lodha World", status: "Draft" },
    ];

    const metrics = [
        { icon: "eye-outline", label: "Residency Reach", value: "14,205", trend: "+12%" },
        { icon: "people-outline", label: "Buyer Engagement", value: "842", trend: "+5%" },
        { icon: "pulse-outline", label: "Registry Impr.", value: "42,150", trend: "--" },
        { icon: "time-outline", label: "Avg. View Time", value: "4m 12s", trend: "+8%" },
    ];

    const lockedTiers = [
        {
            level: "02",
            title: "Location Insights",
            desc: "Deep dive into micro-market trends",
            yieldValue: "2.4x",
            features: ["Top Search Locations", "Geographic Distribution", "City-wise Interest", "Regional Trends"]
        },
        {
            level: "03",
            title: "Category Analytics",
            desc: "Compare against similar luxury tiers",
            yieldValue: "3.1x",
            features: ["Property Type Preferences", "Price Range Analysis", "Bedroom Configuration", "Amenity Popularity"]
        },
        {
            level: "04",
            title: "Buyer Demographics",
            desc: "Unlock detailed buyer profiles",
            yieldValue: "4.5x",
            features: ["Age Distribution", "Income Brackets", "Family Size", "Profession Insights"]
        },
        {
            level: "05",
            title: "Time-based Patterns",
            desc: "Optimize your posting schedule",
            yieldValue: "5.2x",
            features: ["Peak Search Hours", "Day-wise Activity", "Seasonal Trends", "Monthly Patterns"]
        },
        {
            level: "06",
            title: "Competitive Analysis",
            desc: "Benchmark against top performers",
            yieldValue: "6.0x",
            features: ["Market Positioning", "Price Competitiveness", "Feature Comparison", "Listing Quality Score"]
        },
        {
            level: "07",
            title: "Price Sensitivity",
            desc: "Understand value perception",
            yieldValue: "6.8x",
            features: ["Price Point Analysis", "Budget Distribution", "Price Elasticity", "Value Perception"]
        },
        {
            level: "08",
            title: "Conversion Funnels",
            desc: "Track user journey & drop-offs",
            yieldValue: "7.5x",
            features: ["User Journey Mapping", "Drop-off Points", "Conversion Rates", "Engagement Depth"]
        },
        {
            level: "09",
            title: "Predictive Analytics",
            desc: "Forecast demand and sales",
            yieldValue: "8.2x",
            features: ["Demand Forecasting", "Price Predictions", "Market Trend Analysis", "Sales Probability"]
        },
        {
            level: "10",
            title: "Advanced AI Insights",
            desc: "Automated optimization & reports",
            yieldValue: "9.5x",
            features: ["AI Recommendations", "Behavioral Heatmaps", "Smart Optimization", "Custom Reports"]
        }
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
                    Performance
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

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + scale(20) }}>
                <View style={[tw`flex-row justify-between items-start px-5 border-b`, { borderColor: theme.border }]}>
                </View>
                {/* 1. Header Section */}
                <View style={tw`px-5 pt-12 mb-8`}>
                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: scale(8) }}>
                        THE JOURNEY
                    </Text>
                    <Text style={{ fontSize: scale(28), fontFamily: FONTS.serif, color: theme.text, lineHeight: scale(34), marginBottom: scale(4) }}>
                        Intelligence{"\n"}Dashboard
                    </Text>
                    <Text style={{ fontSize: scale(14), color: theme.subtext, fontFamily: FONTS.medium, marginBottom: scale(16) }}>
                        Unlock the power of your data
                    </Text>
                    <View style={tw`flex-row items-center gap-2`}>
                        <View style={[tw`px-2 py-1 rounded`, { backgroundColor: theme.text }]}>
                            <Text style={{ fontSize: scale(10), color: theme.background, fontFamily: FONTS.bold }}>Tier 1 Unlocked</Text>
                        </View>
                        <Text style={{ fontSize: scale(10), color: theme.subtext, fontFamily: FONTS.bold, textTransform: "uppercase" }}>1 of 10 Levels</Text>
                    </View>
                </View>

                {/* 2. Growth Path */}
                <View style={tw`mb-8`}>
                    <View style={tw`flex-row items-center justify-between px-5 mb-4`}>
                        <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, textTransform: "uppercase", letterSpacing: 1 }}>GROWTH PATH</Text>
                        <View style={tw`flex-row items-center gap-1`}>
                            <Text style={{ fontSize: scale(10), color: theme.text, fontFamily: FONTS.bold }}>Level 01</Text>
                            <Text style={{ fontSize: scale(10), color: theme.subtext, fontFamily: FONTS.medium }}>/ 10</Text>
                        </View>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={tw`px-5 pb-6`}>
                        <View style={tw`relative`}>
                            <View style={tw`flex-row gap-4`}>
                                {growthPath.map((item, i) => (
                                    <View key={i} style={tw`items-center`}>
                                        <View style={[
                                            tw`w-10 h-10 rounded-xl items-center justify-center border`,
                                            {
                                                backgroundColor: item.active ? theme.text : theme.cardAlt,
                                                borderColor: item.active ? theme.text : theme.border,
                                                shadowColor: "#000",
                                                shadowOpacity: item.active ? 0.2 : 0,
                                                shadowRadius: 4,
                                                elevation: item.active ? 3 : 0,
                                            }
                                        ]}>
                                            {item.id === "lock" ? (
                                                <Ionicons name="lock-closed" size={scale(14)} color={theme.border} />
                                            ) : (
                                                <Text style={{ fontSize: scale(12), fontFamily: FONTS.bold, color: theme.background }}>{item.id}</Text>
                                            )}
                                        </View>
                                        {item.active && (
                                            <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.text, textTransform: "uppercase", marginTop: scale(8) }}>ACTIVE</Text>
                                        )}
                                    </View>
                                ))}
                            </View>
                        </View>
                    </ScrollView>
                </View>

                {/* 3. Registry Selection */}
                <View style={tw`mb-8`}>
                    <View style={tw`px-5 mb-4`}>
                        <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.text }}>Registry Selection</Text>
                        <Text style={{ fontSize: scale(12), color: theme.subtext, fontFamily: FONTS.regular }}>Select a residency to begin analysis</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={tw`px-5 gap-3`}>
                        {registries.map((reg) => (
                            <TouchableOpacity
                                key={reg.id}
                                onPress={() => setSelectedProp(reg.id)}
                                activeOpacity={0.8}
                                style={[
                                    tw`min-w-[140px] p-4 rounded-xl border`,
                                    {
                                        backgroundColor: selectedProp === reg.id ? theme.text : theme.card,
                                        borderColor: selectedProp === reg.id ? theme.text : theme.border,
                                    }
                                ]}
                            >
                                <Text style={{ fontSize: scale(9), fontFamily: FONTS.medium, color: selectedProp === reg.id ? "rgba(255,255,255,0.6)" : theme.subtext, textTransform: "uppercase" }}>
                                    {reg.label}
                                </Text>
                                <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: selectedProp === reg.id ? theme.background : theme.text, marginTop: scale(2) }}>
                                    {reg.title}
                                </Text>
                                <View style={tw`flex-row items-center gap-1 mt-4`}>
                                    <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: "#22C55E" }} />
                                    <Text style={{ fontSize: scale(10), color: selectedProp === reg.id ? "#22C55E" : "#22C55E", fontFamily: FONTS.medium }}>
                                        {reg.status}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* 4. Basic Analytics Section */}
                <View style={tw`px-5 mb-8`}>
                    <View style={[
                        tw`rounded-3xl p-5 overflow-hidden shadow-2xl`,
                        { backgroundColor: isDarkMode ? "#121212" : "#111111" }
                    ]}>
                        {/* Decorative background element */}
                        <View style={[
                            tw`absolute top-0 right-0 w-64 h-64 rounded-full`,
                            {
                                backgroundColor: "rgba(255,255,255,0.03)",
                                transform: [{ translateX: scale(100) }, { translateY: -scale(100) }],
                            }
                        ]} />

                        <View style={tw`flex-row justify-between items-start mb-8`}>
                            <View>
                                <Text style={{ fontSize: scale(36), fontFamily: FONTS.light, color: "rgba(255,255,255,0.18)", marginBottom: -scale(1) }}>01</Text>
                                <Text style={{ fontSize: scale(20), fontFamily: FONTS.medium, color: "#FFFFFF" }}>Basic Analytics</Text>
                                <Text style={{ fontSize: scale(11), color: "#9CA3AF", fontFamily: FONTS.regular, marginTop: scale(2) }}>Foundation metrics for your portfolio</Text>
                            </View>
                            <View style={[
                                tw`border rounded-md px-3 py-1.5`,
                                {
                                    borderColor: "rgba(255,255,255,0.15)",
                                    backgroundColor: "rgba(255,255,255,0.06)",
                                    transform: [{ translateX: -scale(25) }]
                                }
                            ]}>
                                <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: "#FFFFFF", textTransform: "uppercase", letterSpacing: 1.5 }}>ACTIVE ACCESS</Text>
                            </View>
                        </View>

                        <View style={tw`flex-row flex-wrap justify-between`}>
                            {metrics.map((metric, i) => (
                                <View key={i} style={[
                                    tw`w-[48%] rounded-2xl p-4 border mb-4`,
                                    {
                                        backgroundColor: "rgba(255,255,255,0.04)",
                                        borderColor: "rgba(255,255,255,0.05)",
                                    }
                                ]}>
                                    <View style={tw`flex-row items-start justify-between mb-3`}>
                                        <Ionicons name={metric.icon} size={scale(18)} color="#9CA3AF" />
                                        {metric.trend !== "--" && (
                                            <View style={[
                                                tw`px-2 py-0.5 rounded-full`,
                                                { backgroundColor: "rgba(34, 197, 94, 0.12)" }
                                            ]}>
                                                <Text style={{ fontSize: scale(10), color: "#22C55E", fontFamily: FONTS.medium }}>{metric.trend}</Text>
                                            </View>
                                        )}
                                    </View>
                                    <Text style={{ fontSize: scale(24), color: "#FFFFFF", fontFamily: FONTS.light }}>{metric.value}</Text>
                                    <Text style={{ fontSize: scale(8), color: "#9CA3AF", marginTop: scale(4), fontFamily: FONTS.regular, textTransform: "uppercase", letterSpacing: 0.5 }}>
                                        {metric.label}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* 5. Locked Levels */}
                <View style={tw`px-5`}>
                    {lockedTiers.map((tier, idx) => (
                        <LockedTierCard
                            key={tier.level}
                            {...tier}
                            scale={scale}
                            theme={theme}
                            isDarkMode={isDarkMode}
                            isLast={idx === lockedTiers.length - 1}
                        />
                    ))}
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({});
