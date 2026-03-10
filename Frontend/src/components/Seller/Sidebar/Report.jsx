import React, { useState, useContext, useRef } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Image,
    StatusBar,
    Animated,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

export default function ReportScreen({ onMenuPress, onProfilePress }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);

    const [dateRange, setDateRange] = useState("last-30-days");
    const [showFilterPanel, setShowFilterPanel] = useState(false);
    const [isSyncing, setIsSyncing] = useState(false);
    const [expandedProperty, setExpandedProperty] = useState(null);

    const kpis = [
        { title: 'Portfolio Volume', value: '3', sub: 'Active Residences' },
        { title: 'Audience Pulse', value: '16,816', sub: '2.2% Momentum' },
        { title: 'Inquiry Volume', value: '232', sub: 'Direct Voice Leads' },
        { title: 'Instant Engagement', value: '144', sub: 'Pulse Message Leads' }
    ];

    const properties = [
        {
            name: 'Luxury Penthouse, Juhu',
            tag: 'Top Performer',
            status: 'ACTIVE',
            date: 'Reg: Dec 12, 2024',
            img: 'https://images.unsplash.com/photo-1676818038224-263ff678a70c?q=80&w=1000&auto=format&fit=crop',
            stats: { pulse: 842, voice: 42, connect: 18, total: '902 (Top 5%)' }
        },
        {
            name: '4BHK Villa, Bandra West',
            tag: 'This Week',
            status: 'ACTIVE',
            date: 'Reg: Jan 05, 2025',
            img: 'https://images.unsplash.com/photo-1632312384657-68bda3b30cd1?q=80&w=1000&auto=format&fit=crop',
            stats: { pulse: 312, voice: 15, connect: 8, total: '335 (Avg)' }
        },
        {
            name: 'Modern Loft, Lower Parel',
            tag: 'Low Engagement',
            status: 'PAUSED',
            date: 'Reg: Nov 20, 2024',
            img: 'https://images.unsplash.com/photo-1676818038224-263ff678a70c?q=80&w=1000&auto=format&fit=crop',
            stats: { pulse: 45, voice: 2, connect: 0, total: '47 (Low)' }
        }
    ];

    const handleRefine = () => {
        setIsSyncing(true);
        setTimeout(() => {
            setIsSyncing(false);
            setShowFilterPanel(false);
        }, 1500);
    };

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            {/* Header section (Sticky-like) */}
            <View style={[
                tw`flex-row items-center justify-between px-5 pb-4 border-b`,
                { paddingTop: insets.top + scale(10), borderColor: theme.border, backgroundColor: theme.background, zIndex: 100 }
            ]}>
                <TouchableOpacity onPress={onMenuPress} style={tw`p-2 -ml-2`}>
                    <Ionicons name="menu-outline" size={scale(24)} color={theme.text} />
                </TouchableOpacity>
                <Text style={{ fontFamily: FONTS.medium, fontSize: scale(16), color: theme.text }}>Reports</Text>
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={onProfilePress}
                    style={[
                        tw`w-8 h-8 rounded-full items-center justify-center`,
                        { backgroundColor: isDarkMode ? "#2A2A2A" : "#111111" }
                    ]}
                >
                    <Text style={{ fontSize: scale(12), color: "#FFFFFF", fontFamily: FONTS.bold }}>J</Text>
                    <View style={[
                        tw`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2`,
                        { backgroundColor: "#22C55E", borderColor: theme.background }
                    ]} />
                </TouchableOpacity>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: insets.bottom + scale(100) }}
            >
                {/* 1. Page Intro */}
                <View style={tw`px-5 pt-8 pb-4`}>
                    <View style={tw`flex-row items-center justify-between mb-1`}>
                        <Text style={{ fontSize: scale(19.5), fontFamily: FONTS.serif, color: theme.text }}>
                            Performance Registry
                        </Text>
                    </View>
                    <Text style={{ fontSize: scale(11), color: theme.subtext, fontFamily: FONTS.light }}>
                        Real-time residency engagement & momentum tracking
                    </Text>
                </View>

                {/* 2. Filter Bar */}
                <View style={tw`px-5 py-4 z-50`}>
                    <View style={[
                        tw`flex-row items-center justify-between p-2 pl-4 rounded-xl border`,
                        {
                            backgroundColor: theme.card,
                            borderColor: theme.border,
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: isDarkMode ? 0.3 : 0.05,
                            shadowRadius: 8,
                            elevation: 3
                        }
                    ]}>
                        <TouchableOpacity
                            onPress={() => setShowFilterPanel(!showFilterPanel)}
                            style={tw`flex-col flex-1`}
                        >
                            <Text style={{ fontSize: scale(8), color: theme.subtext, fontFamily: FONTS.small, textTransform: "uppercase", letterSpacing: 1 }}>REGISTRY PERIOD</Text>
                            <View style={tw`flex-row items-center gap-1`}>
                                <Text style={{ fontSize: scale(13), fontFamily: FONTS.medium, color: theme.text }}>
                                    {dateRange === 'last-30-days' ? 'Last 30 Days' : 'Custom Range'}
                                </Text>
                                <Ionicons name="chevron-down" size={scale(12)} color={theme.subtext} />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={handleRefine}
                            style={[
                                tw`px-6 py-2 rounded-lg items-center justify-center min-w-[70px]`,
                                { backgroundColor: isDarkMode ? "#334155" : theme.primary }
                            ]}
                        >
                            <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: "#FFFFFF", textTransform: "uppercase", letterSpacing: 1.5 }}>
                                {isSyncing ? "SYNCING..." : "REFINE"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={[tw`text-center mt-2`, { fontSize: scale(8), color: theme.subtext, opacity: 0.6 }]}>
                        Data synchronized: Today, 09:42 AM
                    </Text>

                    {showFilterPanel && (
                        <View style={[
                            tw`absolute top-20 left-5 w-48 rounded-xl border shadow-xl`,
                            { backgroundColor: theme.card, borderColor: theme.border, zIndex: 100 }
                        ]}>
                            {['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'Year to Date'].map((opt, i) => (
                                <TouchableOpacity
                                    key={i}
                                    style={[tw`p-4 border-b`, { borderColor: theme.border }]}
                                    onPress={() => {
                                        setDateRange(opt.toLowerCase().replace(/ /g, '-'));
                                        setShowFilterPanel(false);
                                    }}
                                >
                                    <Text style={{ fontSize: scale(11), color: theme.text, fontFamily: FONTS.medium }}>{opt}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>

                {/* 3. KPI Metrics (Horizontal) */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={tw`px-5 pb-6 gap-3`}
                >
                    {kpis.map((kpi, i) => (
                        <View key={i} style={[
                            tw`min-w-[140px] h-[110px] p-4 rounded-xl border justify-between`,
                            {
                                backgroundColor: theme.card,
                                borderColor: theme.border,
                                shadowColor: "#000",
                                shadowOffset: { width: 0, height: 1 },
                                shadowOpacity: isDarkMode ? 0.2 : 0.04,
                                shadowRadius: 4,
                                elevation: 2
                            }
                        ]}>
                            <Text style={{ fontSize: scale(10), color: theme.subtext, fontFamily: FONTS.small, textTransform: "uppercase", letterSpacing: 0.5 }}>{kpi.title}</Text>
                            <View>
                                <Text style={{ fontSize: scale(20), fontFamily: FONTS.bold, color: theme.text }}>{kpi.value}</Text>
                                <Text style={{ fontSize: scale(7.5), color: theme.subtext, fontFamily: FONTS.small }}>{kpi.sub}</Text>
                            </View>
                        </View>
                    ))}
                </ScrollView>

                {/* 4. Portfolio Overview */}
                <View style={tw`px-5 mb-6`}>
                    <View style={tw`mb-4`}>
                        <Text style={{ fontSize: scale(14.5), fontFamily: FONTS.serif, color: theme.text }}>Portfolio Overview</Text>
                        <Text style={{ fontSize: scale(10), color: theme.subtext, fontFamily: FONTS.light }}>Comprehensive Engagement Matrix</Text>
                    </View>

                    <View style={tw`gap-4`}>
                        {properties.map((prop, i) => (
                            <View key={i} style={[
                                tw`rounded-2xl border overflow-hidden`,
                                {
                                    backgroundColor: theme.card,
                                    borderColor: theme.border,
                                    shadowColor: "#000",
                                    shadowOffset: { width: 0, height: 2 },
                                    shadowOpacity: isDarkMode ? 0.3 : 0.05,
                                    shadowRadius: 10,
                                    elevation: 4
                                }
                            ]}>
                                <View style={tw`h-40 bg-gray-200 relative`}>
                                    <Image source={{ uri: prop.img }} style={tw`w-full h-full`} />
                                    <View style={tw`absolute top-3 left-3`}>
                                        <View style={[
                                            tw`px-2 py-1 rounded`,
                                            { backgroundColor: prop.status === 'ACTIVE' ? "#22C55E" : "#64748B" }
                                        ]}>
                                            <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: "#FFFFFF", textTransform: "uppercase" }}>{prop.status}</Text>
                                        </View>
                                    </View>
                                </View>
                                <View style={tw`p-4`}>
                                    <View style={tw`flex-row justify-between items-start mb-4`}>
                                        <View style={tw`flex-1`}>
                                            <Text style={{ fontSize: scale(13), fontFamily: FONTS.bold, color: theme.text }}>{prop.name}</Text>
                                            <View style={tw`flex-row items-center gap-2 mt-1`}>
                                                <View style={[tw`px-1.5 py-0.5 rounded`, { backgroundColor: isDarkMode ? "#1E293B" : "#F1F5F9" }]}>
                                                    <Text style={{ fontSize: scale(9), fontFamily: FONTS.medium, color: theme.subtext }}>{prop.tag}</Text>
                                                </View>
                                                <Text style={{ fontSize: scale(9), color: theme.subtext, fontFamily: FONTS.regular }}>{prop.date}</Text>
                                            </View>
                                        </View>
                                        <TouchableOpacity style={[
                                            tw`w-8 h-8 rounded-full items-center justify-center`,
                                            {
                                                backgroundColor: isDarkMode ? "rgba(255,255,255,0.1)" : "#F1F5F9",
                                            }
                                        ]}>
                                            <Feather name="download" size={scale(16)} color={theme.text} />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={[
                                        tw`flex-row flex-wrap pt-3`,
                                        { borderTopWidth: 0.5, borderColor: theme.border }
                                    ]}>
                                        <View style={tw`w-1/2 mb-3`}>
                                            <Text style={{ fontSize: scale(7), color: theme.subtext, fontFamily: FONTS.small, textTransform: "uppercase", letterSpacing: 0.5 }}>Pulse</Text>
                                            <Text style={{ fontSize: scale(10.5), fontFamily: FONTS.bold, color: theme.text }}>{prop.stats.pulse}</Text>
                                        </View>
                                        <View style={tw`w-1/2 mb-3`}>
                                            <Text style={{ fontSize: scale(7), color: theme.subtext, fontFamily: FONTS.small, textTransform: "uppercase", letterSpacing: 0.5 }}>Voice</Text>
                                            <Text style={{ fontSize: scale(10.5), fontFamily: FONTS.bold, color: theme.text }}>{prop.stats.voice}</Text>
                                        </View>
                                        <View style={tw`w-1/2`}>
                                            <Text style={{ fontSize: scale(7), color: theme.subtext, fontFamily: FONTS.small, textTransform: "uppercase", letterSpacing: 0.5 }}>Connect</Text>
                                            <Text style={{ fontSize: scale(10.5), fontFamily: FONTS.bold, color: theme.text }}>{prop.stats.connect}</Text>
                                        </View>
                                        <View style={tw`w-1/2`}>
                                            <Text style={{ fontSize: scale(7), color: theme.subtext, fontFamily: FONTS.small, textTransform: "uppercase", letterSpacing: 0.5 }}>Total</Text>
                                            <Text style={{ fontSize: scale(10.5), fontFamily: FONTS.bold, color: "#22C55E" }}>{prop.stats.total}</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* 5. Summary Cards */}
                <View style={tw`px-5 mb-8 gap-3`}>
                    {[
                        { label: 'Residency Momentum', value: '8 / 10 Live', trendValue: '80%', trendLabel: 'Market Presence', color: "#22C55E" },
                        { label: 'Registry Stasis', value: '2 Archived', trendValue: 'Action', trendLabel: 'Requiring Reactivation', color: theme.subtext },
                        { label: 'Peak Intelligence', value: 'Elite Performer', trendValue: '88', trendLabel: 'Avg Engagement', color: "#22C55E" }
                    ].map((card, i) => (
                        <View key={i} style={[
                            tw`flex-row items-center justify-between p-4 rounded-xl border`,
                            {
                                backgroundColor: theme.card,
                                borderColor: theme.border,
                                shadowColor: "#000",
                                shadowOffset: { width: 0, height: 1 },
                                shadowOpacity: isDarkMode ? 0.2 : 0.04,
                                shadowRadius: 5,
                                elevation: 2
                            }
                        ]}>
                            <View>
                                <Text style={{ fontSize: scale(8.5), color: theme.subtext, fontFamily: FONTS.small, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>{card.label}</Text>
                                <Text style={{ fontSize: scale(14), fontFamily: FONTS.bold, color: theme.text }}>{card.value}</Text>
                            </View>
                            <View style={tw`items-end`}>
                                <Text style={{ fontSize: scale(11), fontFamily: FONTS.bold, color: card.color }}>{card.trendValue}</Text>
                                <Text style={{ fontSize: scale(8), color: theme.subtext, fontFamily: FONTS.medium }}>{card.trendLabel}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* 6. Intelligence Brief */}
                <View style={tw`px-5`}>
                    <View style={[
                        tw`rounded-2xl p-6 relative overflow-hidden`,
                        {
                            backgroundColor: isDarkMode ? "#0A121E" : "#F8FAFC",
                            borderColor: theme.border,
                            borderWidth: isDarkMode ? 0 : 1
                        }
                    ]}>
                        <View style={[tw`absolute top-0 right-0 w-32 h-32 rounded-full`, { backgroundColor: isDarkMode ? "rgba(34, 197, 94, 0.05)" : "rgba(34, 197, 94, 0.03)", transform: [{ translateX: 60 }, { translateY: -60 }] }]} />

                        <View style={tw`mb-5`}>
                            <Text style={{ fontSize: scale(16), fontFamily: FONTS.serif, color: isDarkMode ? "#FFFFFF" : theme.text, marginBottom: scale(4) }}>Intelligence Brief</Text>
                            <Text style={{ fontSize: scale(8), color: isDarkMode ? "rgba(255,255,255,0.4)" : theme.subtext, fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 1.5 }}>CONFIDENTIAL ANALYSIS</Text>
                        </View>

                        <View style={tw`gap-3`}>
                            <View style={tw`flex-row gap-3`}>
                                <View style={[tw`w-1.5 h-1.5 rounded-full mt-1.5`, { backgroundColor: "#22C55E" }]} />
                                <Text style={{ fontSize: scale(10), color: isDarkMode ? "rgba(255,255,255,0.7)" : theme.text, lineHeight: scale(15), fontFamily: FONTS.small }}>
                                    <Text style={{ color: isDarkMode ? "#FFFFFF" : theme.text, fontFamily: FONTS.bold }}>Luxury Penthouse, Juhu</Text> represents your peak momentum with <Text style={{ color: "#22C55E", fontFamily: FONTS.bold }}>109 leads</Text>, exceeding platform{"\n"}benchmark by 2.1%
                                </Text>
                            </View>
                            <View style={tw`flex-row gap-3`}>
                                <View style={[tw`w-1.5 h-1.5 rounded-full mt-1.5`, { backgroundColor: "#22C55E" }]} />
                                <Text style={{ fontSize: scale(10), color: isDarkMode ? "rgba(255,255,255,0.7)" : theme.text, lineHeight: scale(15), fontFamily: FONTS.small }}>
                                    Instant engagement (144) accounts for <Text style={{ color: "#22C55E", fontFamily: FONTS.bold }}>38%</Text> of momentum
                                </Text>
                            </View>
                            <View style={tw`flex-row gap-3`}>
                                <View style={[tw`w-1.5 h-1.5 rounded-full mt-1.5`, { backgroundColor: "#EF4444" }]} />
                                <Text style={{ fontSize: scale(10), color: isDarkMode ? "rgba(255,255,255,0.7)" : theme.text, lineHeight: scale(15), fontFamily: FONTS.small }}>
                                    2 residences currently underperform. Recommend <Text style={{ color: isDarkMode ? "#FFFFFF" : theme.text, fontFamily: FONTS.bold }}>cinematic content refresh</Text>
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}
