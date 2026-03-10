import React, { useState, useContext } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Image,
    Dimensions,
    Modal,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import PropertyStandardDetails from "../../User/PropertyDetail/PropertyStandardDetails";
import { ThemeContext } from "../../../context/ThemeContext";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function SellerDashboard({ user, onNavigate, theme: themeProp }) {
    const insets = useSafeAreaInsets();
    const { scale } = useResponsiveScale();
    const { theme: themeCtx, isDarkMode } = useContext(ThemeContext);
    const theme = themeProp || themeCtx;
    const [selectedProperty, setSelectedProperty] = useState(null);
    const userName = user?.name || "Jatin Bhatt";

    const topPerformers = [
        {
            id: 'perf-1',
            title: "Oberoi Sky City, Borivali",
            price: "₹ 3.45 Cr",
            location: "Borivali East, Mumbai",
            beds: 3,
            baths: 3,
            area: 1250,
            views: "4.2k",
            leads: "12",
            growth: "+45%",
            image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
            category: "Apartment",
            type: "Buy"
        },
        {
            id: 'perf-2',
            title: "Lodha World One, Worli",
            price: "₹ 8.50 Cr",
            location: "Worli, Mumbai",
            beds: 4,
            baths: 4,
            area: 2800,
            views: "3.8k",
            leads: "8",
            growth: "+32%",
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
            category: "Penthouse",
            type: "Buy"
        },
        {
            id: 'perf-3',
            title: "Piramal Mahalaxmi, South",
            price: "₹ 4.10 Cr",
            location: "Mahalaxmi, Mumbai",
            beds: 3,
            baths: 2,
            area: 1650,
            views: "2.1k",
            leads: "5",
            growth: "+18%",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
            category: "Apartment",
            type: "Buy"
        },
    ];

    const lowEngagementProps = [
        { id: 'le-1', name: 'Lodha Park Side', views: 124, price: "₹ 2.8 Cr", location: "Worli, Mumbai", beds: 2, baths: 2, area: 950, image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80' },
        { id: 'le-2', name: 'Rustomjee Crown', views: 89, price: "₹ 5.2 Cr", location: "Prabhadevi, Mumbai", beds: 3, baths: 3, area: 1800, image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80' },
        { id: 'le-3', name: 'Oberoi Sky City', views: 56, price: "₹ 3.1 Cr", location: "Borivali East, Mumbai", beds: 2, baths: 2, area: 1100, image: 'https://images.unsplash.com/photo-1600566753086-00f18cf27f43?w=800&q=80' }
    ];

    const noCallsProps = [
        { id: 'nc-1', name: 'Godrej Reserve', days: 5, price: "₹ 1.5 Cr", location: "Kandivali East, Mumbai", beds: 1, baths: 1, area: 650, image: 'https://images.unsplash.com/photo-1600585154526-990dcea4db0d?w=800&q=80' },
        { id: 'nc-2', name: 'Runwal Forests', days: 8, price: "₹ 2.2 Cr", location: "Kanjurmarg, Mumbai", beds: 2, baths: 2, area: 1050, image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80' },
        { id: 'nc-3', name: 'Kalpataru Vistara', days: 12, price: "₹ 3.8 Cr", location: "Parle East, Mumbai", beds: 3, baths: 3, area: 1450, image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80' }
    ];

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: insets.bottom + scale(32), backgroundColor: theme.background }}
            >
                {/* ── 1. Welcome Section ───────────────────────────────────────── */}
                <View style={[{ backgroundColor: theme.card, marginHorizontal: scale(20), borderRadius: scale(12), marginTop: scale(12) },
                {
                    padding: scale(24),
                    borderWidth: 1,
                    borderColor: theme.border,
                    shadowColor: "#000",
                    shadowOpacity: 0.04,
                    shadowRadius: 8,
                    shadowOffset: { width: 0, height: 2 },
                    elevation: 1,
                }]}>

                    {/* text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 */}
                    <Text style={{
                        fontSize: scale(10),
                        fontFamily: FONTS.bold,
                        color: theme.subtext,
                        textTransform: "uppercase",
                        letterSpacing: 1.5,
                        marginBottom: scale(12),
                    }}>
                        THE OVERVIEW
                    </Text>
                    {/* text-2xl text-gray-900 font-light tracking-tight */}
                    <Text style={{
                        fontSize: scale(24),
                        color: theme.text,
                        fontFamily: FONTS.regular,
                        letterSpacing: -0.3,
                        lineHeight: scale(32),
                        marginBottom: scale(8),
                    }}>
                        Welcome back,{"\n"}
                        <Text style={{ fontFamily: FONTS.regular }}>{userName}</Text>
                    </Text>
                    {/* text-xs text-gray-500 leading-relaxed max-w-[260px] */}
                    <Text style={{
                        fontSize: scale(12),
                        color: theme.subtext,
                        lineHeight: scale(18),
                        maxWidth: scale(260),
                        fontFamily: FONTS.regular,
                    }}>
                        Your luxury residency portfolio is maintained with cinematic precision.
                    </Text>
                </View>

                {/* ── 2. Performance Index ─────────────────────────────────────── */}
                {/* Figma: pl-5 section with h3 + horizontal scroll metrics */}
                <View style={{ marginTop: scale(32) }}>
                    {/* Header row */}
                    <View style={[tw`flex-row items-center justify-between`, {
                        paddingLeft: scale(20),
                        paddingRight: scale(20),
                        marginBottom: scale(16),
                    }]}>
                        <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.text }}>
                            Performance Index
                        </Text>
                        <View style={tw`flex-row gap-1`}>
                            <View style={{ width: scale(6), height: scale(6), borderRadius: 3, backgroundColor: theme.text }} />
                            <View style={{ width: scale(6), height: scale(6), borderRadius: 3, backgroundColor: theme.border }} />
                            <View style={{ width: scale(6), height: scale(6), borderRadius: 3, backgroundColor: theme.border }} />
                        </View>
                    </View>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingLeft: scale(20), paddingRight: scale(20), paddingBottom: scale(4), gap: scale(12) }}
                    >
                        {/* Metric 1 — Total Views */}
                        <View style={[{
                            backgroundColor: theme.card,
                            minWidth: scale(140),
                            height: scale(100),
                            borderRadius: scale(12),
                            padding: scale(16),
                            borderWidth: 1,
                            borderColor: theme.border,
                            shadowColor: "#000",
                            shadowOpacity: 0.04,
                            shadowRadius: 6,
                            shadowOffset: { width: 0, height: 1 },
                            elevation: 1,
                            justifyContent: "space-between",
                        }]}>
                            <View style={tw`flex-row items-start justify-between`}>
                                <Ionicons name="eye-outline" size={scale(16)} color={theme.subtext} />
                                <View style={[tw`px-1.5 py-0.5 rounded-full`, { backgroundColor: isDarkMode ? "rgba(34, 197, 94, 0.1)" : "#F0FDF4" }]}>
                                    <Text style={{ fontSize: scale(10), color: "#16A34A", fontFamily: FONTS.medium }}>+24%</Text>
                                </View>
                            </View>
                            <View>
                                <Text style={{ fontSize: scale(20), fontFamily: FONTS.regular, color: theme.text }}>1,234</Text>
                                <Text style={{ fontSize: scale(10), color: theme.subtext, marginTop: scale(4), fontFamily: FONTS.regular }}>Total Views</Text>
                            </View>
                        </View>

                        {/* Metric 2 — Engaged Time */}
                        <View style={[{
                            backgroundColor: theme.card,
                            minWidth: scale(140),
                            height: scale(100),
                            borderRadius: scale(12),
                            padding: scale(16),
                            borderWidth: 1,
                            borderColor: theme.border,
                            shadowColor: "#000",
                            shadowOpacity: 0.04,
                            shadowRadius: 6,
                            shadowOffset: { width: 0, height: 1 },
                            elevation: 1,
                            justifyContent: "space-between",
                        }]}>
                            <View style={tw`flex-row items-start justify-between`}>
                                <Ionicons name="time-outline" size={scale(16)} color={theme.subtext} />
                                <View style={[tw`px-1.5 py-0.5 rounded-full`, { backgroundColor: theme.border }]}>
                                    <Text style={{ fontSize: scale(10), color: theme.subtext, fontFamily: FONTS.medium }}>--</Text>
                                </View>
                            </View>
                            <View>
                                <Text style={{ fontSize: scale(20), fontFamily: FONTS.regular, color: theme.text }}>847m</Text>
                                <Text style={{ fontSize: scale(10), color: theme.subtext, marginTop: scale(4), fontFamily: FONTS.regular }}>Engaged Time</Text>
                            </View>
                        </View>

                        {/* Metric 3 — Direct Leads */}
                        <View style={[{
                            backgroundColor: theme.card,
                            minWidth: scale(140),
                            height: scale(100),
                            borderRadius: scale(12),
                            padding: scale(16),
                            borderWidth: 1,
                            borderColor: theme.border,
                            shadowColor: "#000",
                            shadowOpacity: 0.04,
                            shadowRadius: 6,
                            shadowOffset: { width: 0, height: 1 },
                            elevation: 1,
                            justifyContent: "space-between",
                        }]}>
                            <View style={tw`flex-row items-start justify-between`}>
                                <Ionicons name="flash-outline" size={scale(16)} color={theme.subtext} />
                                <View style={[tw`px-1.5 py-0.5 rounded-full`, { backgroundColor: isDarkMode ? "rgba(34, 197, 94, 0.1)" : "#F0FDF4" }]}>
                                    <Text style={{ fontSize: scale(10), color: "#16A34A", fontFamily: FONTS.medium }}>+18%</Text>
                                </View>
                            </View>
                            <View>
                                <Text style={{ fontSize: scale(20), fontFamily: FONTS.regular, color: theme.text }}>47</Text>
                                <Text style={{ fontSize: scale(10), color: theme.subtext, marginTop: scale(4), fontFamily: FONTS.regular }}>Direct Leads</Text>
                            </View>
                        </View>
                    </ScrollView>
                </View>

                {/* ── 3. Status Card ───────────────────────────────────────────── */}
                {/* Figma: bg-[#111] rounded-xl p-6 text-white overflow-hidden shadow-lg */}
                <View style={{ paddingHorizontal: scale(20), marginTop: scale(24) }}>
                    <View style={{
                        backgroundColor: isDarkMode ? theme.cardAlt : "#111111", // Keeping it dark for that premium feel, or could use theme.cardAlt
                        borderRadius: scale(12),
                        padding: scale(24),
                        overflow: "hidden",
                        shadowColor: "#000",
                        shadowOpacity: isDarkMode ? 0.3 : 0.1,
                        shadowRadius: 16,
                        shadowOffset: { width: 0, height: 4 },
                        elevation: 5,
                    }}>
                        {/* Header Row */}
                        {/* flex justify-between items-start mb-6 */}
                        <View style={[tw`flex-row justify-between items-start`, { marginBottom: scale(24) }]}>
                            <View>
                                {/* text-[10px] uppercase tracking-widest text-gray-400 mb-1 */}
                                <Text style={{ fontSize: scale(10), textTransform: "uppercase", letterSpacing: 1.5, color: isDarkMode ? theme.subtext : "rgba(255,255,255,0.5)", fontFamily: FONTS.bold, marginBottom: scale(4) }}>
                                    Status
                                </Text>
                                {/* text-lg font-light */}
                                <Text style={{ fontSize: scale(18), fontFamily: FONTS.regular, color: "#FFFFFF" }}>
                                    Professional
                                </Text>
                            </View>
                            {/* bg-white/10 backdrop-blur px-2 py-1 rounded text-[10px] uppercase tracking-wide border border-white/5 */}
                            <View style={{
                                backgroundColor: "rgba(255,255,255,0.10)",
                                paddingHorizontal: scale(2),
                                paddingVertical: scale(4),
                                borderRadius: scale(4),
                                borderWidth: 1,
                                borderColor: "rgba(255,255,255,0.05)",
                            }}>
                                <Text style={{ fontSize: scale(9), textTransform: "uppercase", letterSpacing: 0.8, color: "#FFFFFF", fontFamily: FONTS.medium }}>
                                    Premium Residency
                                </Text>
                            </View>
                        </View>

                        {/* Stats Grid — grid grid-cols-2 gap-4 mb-6 */}
                        <View style={[tw`flex-row`, { marginBottom: scale(24), gap: scale(16) }]}>
                            <View style={{ flex: 1 }}>
                                {/* text-2xl font-light mb-1 */}
                                <Text style={{ fontSize: scale(24), fontFamily: FONTS.regular, color: "#FFFFFF", marginBottom: scale(4) }}>
                                    17 <Text style={{ fontSize: scale(14), color: "#6B7280" }}>/ 25</Text>
                                </Text>
                                {/* text-[10px] text-gray-400 uppercase tracking-wide */}
                                <Text style={{ fontSize: scale(10), color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 0.8, fontFamily: FONTS.bold }}>
                                    Cinematic Slots
                                </Text>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={{ fontSize: scale(24), fontFamily: FONTS.regular, color: "#FFFFFF", marginBottom: scale(4) }}>
                                    143 <Text style={{ fontSize: scale(14), color: "#6B7280" }}>days</Text>
                                </Text>
                                <Text style={{ fontSize: scale(10), color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 0.8, fontFamily: FONTS.bold }}>
                                    Vault Access
                                </Text>
                            </View>
                        </View>

                        {/* Upgrade Button — w-full bg-white text-black py-3 rounded-lg text-xs font-bold uppercase tracking-widest */}
                        <TouchableOpacity style={[tw`w-full items-center`, {
                            backgroundColor: isDarkMode ? theme.primary : "#FFFFFF",
                            paddingVertical: scale(12),
                            borderRadius: scale(8),
                        }]} activeOpacity={0.85}>
                            <Text style={{ fontSize: scale(12), color: isDarkMode ? theme.background : "#000000", textTransform: "uppercase", letterSpacing: 1.5, fontFamily: FONTS.bold }}>
                                Upgrade Access
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* ── 4. Quick Stats Grid ──────────────────────────────────────── */}
                {/* Figma: grid grid-cols-2 gap-3 px-5 */}
                <View style={{ paddingHorizontal: scale(20), marginTop: scale(24) }}>
                    <View style={[tw`flex-row`, { gap: scale(12), marginBottom: scale(12) }]}>
                        {/* bg-gray-50 p-4 rounded-xl border border-gray-100 text-left */}
                        <TouchableOpacity style={[tw`flex-1`, {
                            backgroundColor: theme.cardAlt,
                            padding: scale(16),
                            borderRadius: scale(12),
                            borderWidth: 1,
                            borderColor: theme.border,
                        }]} activeOpacity={0.7}>
                            <Text style={{ fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 0.8, fontFamily: FONTS.regular, marginBottom: scale(8) }}>
                                Total Posts
                            </Text>
                            <Text style={{ fontSize: scale(20), color: theme.text, fontFamily: FONTS.medium }}>24</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[tw`flex-1`, {
                            backgroundColor: theme.cardAlt,
                            padding: scale(16),
                            borderRadius: scale(12),
                            borderWidth: 1,
                            borderColor: theme.border,
                        }]} activeOpacity={0.7}>
                            <Text style={{ fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 0.8, fontFamily: FONTS.regular, marginBottom: scale(8) }}>
                                Total Views
                            </Text>
                            <Text style={{ fontSize: scale(20), color: theme.text, fontFamily: FONTS.medium }}>12.8k</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={[tw`flex-row`, { gap: scale(12) }]}>
                        <TouchableOpacity style={[tw`flex-1`, {
                            backgroundColor: theme.cardAlt,
                            padding: scale(16),
                            borderRadius: scale(12),
                            borderWidth: 1,
                            borderColor: theme.border,
                        }]} activeOpacity={0.7}>
                            <Text style={{ fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 0.8, fontFamily: FONTS.regular, marginBottom: scale(8) }}>
                                Incoming Calls
                            </Text>
                            <Text style={{ fontSize: scale(20), color: theme.text, fontFamily: FONTS.medium }}>156</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[tw`flex-1`, {
                            backgroundColor: theme.cardAlt,
                            padding: scale(16),
                            borderRadius: scale(12),
                            borderWidth: 1,
                            borderColor: theme.border,
                        }]} activeOpacity={0.7}>
                            <Text style={{ fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 0.8, fontFamily: FONTS.regular, marginBottom: scale(8) }}>
                                WhatsApp Leads
                            </Text>
                            <Text style={{ fontSize: scale(20), color: theme.text, fontFamily: FONTS.medium }}>89</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* ── 5. Top Performers ────────────────────────────────────────── */}
                {/* Figma: pl-5 with horizontal scrollable cards min-w-[280px] */}
                <View style={{ marginTop: scale(32) }}>
                    <View style={[tw`flex-row items-center justify-between`, {
                        paddingLeft: scale(20),
                        paddingRight: scale(20),
                        marginBottom: scale(16),
                    }]}>
                        <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.text }}>Top Performers</Text>
                        <TouchableOpacity style={tw`flex-row items-center gap-1`} onPress={() => onNavigate?.("listings")}>
                            <Text style={{ fontSize: scale(12), color: "#16A34A", fontFamily: FONTS.medium }}>View All </Text>
                            <Ionicons name="arrow-forward" size={scale(12)} color="#16A34A" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingLeft: scale(20), paddingRight: scale(20), paddingBottom: scale(4), gap: scale(12) }}
                        snapToInterval={scale(292)}
                        decelerationRate="fast"
                    >
                        {topPerformers.map((prop, idx) => (
                            <TouchableOpacity
                                key={idx}
                                activeOpacity={0.7}
                                onPress={() => setSelectedProperty(prop)}
                                style={[tw`flex-row`, {
                                    backgroundColor: theme.card,
                                    minWidth: scale(280),
                                    gap: scale(12),
                                    padding: scale(12),
                                    borderRadius: scale(12),
                                    borderWidth: 1,
                                    borderColor: theme.border,
                                    shadowColor: "#000",
                                    shadowOpacity: 0.04,
                                    shadowRadius: 6,
                                    shadowOffset: { width: 0, height: 1 },
                                    elevation: 1,
                                }]}
                            >
                                <View style={{
                                    width: scale(64),
                                    height: scale(64),
                                    borderRadius: scale(8),
                                    backgroundColor: theme.border,
                                    overflow: "hidden",
                                    flexShrink: 0,
                                }}>
                                    <Image source={{ uri: prop.image }} style={tw`w-full h-full`} resizeMode="cover" />
                                    <View style={{
                                        position: "absolute",
                                        top: scale(4),
                                        right: scale(4),
                                        backgroundColor: "#22C55E",
                                        paddingHorizontal: scale(4),
                                        paddingVertical: scale(2),
                                        borderRadius: scale(10),
                                    }}>
                                        <Text style={{ fontSize: scale(8), color: "#FFF", fontFamily: FONTS.bold }}>{prop.growth}</Text>
                                    </View>
                                </View>

                                <View style={{ flex: 1, paddingVertical: scale(2), minWidth: 0 }}>
                                    <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.text, marginBottom: scale(8) }} numberOfLines={1}>
                                        {prop.title}
                                    </Text>
                                    <View style={[tw`flex-row items-center`, { gap: scale(16) }]}>
                                        <View>
                                            <Text style={{ fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 0.5, fontFamily: FONTS.regular }}>Views</Text>
                                            <Text style={{ fontSize: scale(12), fontFamily: FONTS.semiBold, color: theme.text }}>{prop.views}</Text>
                                        </View>
                                        <View>
                                            <Text style={{ fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 0.5, fontFamily: FONTS.regular }}>Leads</Text>
                                            <Text style={{ fontSize: scale(12), fontFamily: FONTS.semiBold, color: theme.text }}>{prop.leads}</Text>
                                        </View>
                                        <View>
                                            <Text style={{ fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 0.5, fontFamily: FONTS.regular }}>Interest</Text>
                                            <Text style={{ fontSize: scale(12), fontFamily: FONTS.semiBold, color: "#16A34A" }}>High</Text>
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* ── 6. Recent Posts ──────────────────────────────────────────── */}
                {/* Figma: pl-5, h3 + horizontal scroll min-w-[120px] aspect-[4/5] rounded-xl */}
                <View style={{ marginTop: scale(32) }}>
                    <Text style={{
                        fontSize: scale(14),
                        fontFamily: FONTS.medium,
                        color: theme.text,
                        paddingLeft: scale(20),
                        marginBottom: scale(16),
                    }}>
                        Recent Posts
                    </Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingLeft: scale(20), paddingRight: scale(20), paddingBottom: scale(4), gap: scale(12) }}
                    >
                        {[
                            { id: 'rp-1', title: "Oberoi Sky City", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80", days: "2 days ago", price: "₹ 3.45 Cr", location: "Borivali East, Mumbai", beds: 3, baths: 3, area: 1250 },
                            { id: 'rp-2', title: "Lodha World One", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80", days: "5 days ago", price: "₹ 8.50 Cr", location: "Worli, Mumbai", beds: 4, baths: 4, area: 2800 },
                            { id: 'rp-3', title: "Piramal Mahalaxmi", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80", days: "1 week ago", price: "₹ 4.10 Cr", location: "Mahalaxmi, Mumbai", beds: 3, baths: 2, area: 1650 },
                        ].map((item, i) => (
                            /* min-w-[120px] aspect-[4/5] bg-gray-100 rounded-xl relative overflow-hidden */
                            <TouchableOpacity
                                key={i}
                                activeOpacity={0.85}
                                onPress={() => setSelectedProperty(item)}
                                style={{
                                    minWidth: scale(120),
                                    height: scale(150),
                                    borderRadius: scale(12),
                                    backgroundColor: theme.cardAlt,
                                    overflow: "hidden",
                                }}
                            >
                                <Image source={{ uri: item.image }} style={tw`w-full h-full`} resizeMode="cover" />
                                {/* Gradient overlay + badge */}
                                <LinearGradient
                                    colors={["transparent", "rgba(0,0,0,0.6)"]}
                                    style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: scale(60) }}
                                />
                                {/* bg-white/20 backdrop-blur text-white text-[9px] px-2 py-1 rounded */}
                                <View style={{
                                    position: "absolute",
                                    bottom: scale(12),
                                    left: scale(12),
                                    backgroundColor: "rgba(255,255,255,0.2)",
                                    paddingHorizontal: scale(8),
                                    paddingVertical: scale(4),
                                    borderRadius: scale(4),
                                }}>
                                    <Text style={{ fontSize: scale(9), color: "#FFF", fontFamily: FONTS.regular }}>{item.days}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* ── 7. Needs Attention ───────────────────────────────────────── */}
                {/* Figma: px-5 space-y-3 — two alert cards with horizontal scroll inside */}
                <View style={{ paddingHorizontal: scale(20), marginTop: scale(32) }}>
                    <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.text, marginBottom: scale(16) }}>
                        Needs Attention
                    </Text>

                    {/* Low Engagement Card */}
                    <View style={[{
                        backgroundColor: theme.card,
                        borderRadius: scale(12),
                        borderWidth: 1,
                        borderColor: isDarkMode ? "rgba(253, 230, 138, 0.3)" : "#FDE68A",
                        marginBottom: scale(12),
                        overflow: "hidden",
                        shadowColor: "#000",
                        shadowOpacity: 0.03,
                        shadowRadius: 4,
                        shadowOffset: { width: 0, height: 1 },
                        elevation: 1,
                    }]}>
                        {/* px-4 py-3 bg-amber-50/50 border-b border-amber-100 */}
                        <View style={[tw`flex-row items-center`, {
                            paddingHorizontal: scale(16),
                            paddingVertical: scale(12),
                            backgroundColor: isDarkMode ? "rgba(253, 230, 138, 0.1)" : "#FFFBEB",
                            borderBottomWidth: 1,
                            borderBottomColor: isDarkMode ? "rgba(253, 230, 138, 0.2)" : "#FDE68A",
                            gap: scale(8),
                        }]}>
                            <Ionicons name="warning" size={scale(14)} color="#F59E0B" />
                            <Text style={{ fontSize: scale(12), fontFamily: FONTS.semiBold, color: isDarkMode ? "#FDE68A" : "#78350F" }}>Low Engagement</Text>
                        </View>

                        {/* Horizontal scroll of property cards */}
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ padding: scale(12), gap: scale(12) }}
                            snapToInterval={scale(252)}
                            decelerationRate="fast"
                        >
                            {lowEngagementProps.map((prop, i) => (
                                /* min-w-[240px] snap-center flex gap-3 p-2 border border-gray-100 rounded-lg bg-gray-50/50 */
                                <TouchableOpacity
                                    key={i}
                                    activeOpacity={0.7}
                                    onPress={() => setSelectedProperty(prop)}
                                    style={[tw`flex-row`, {
                                        minWidth: scale(240),
                                        gap: scale(12),
                                        padding: scale(8),
                                        borderRadius: scale(8),
                                        borderWidth: 1,
                                        borderColor: theme.border,
                                        backgroundColor: theme.card,
                                    }]}
                                >
                                    <View style={{
                                        width: scale(56),
                                        height: scale(56),
                                        borderRadius: scale(6),
                                        backgroundColor: theme.border,
                                        overflow: "hidden",
                                        flexShrink: 0,
                                    }}>
                                        <Image source={{ uri: prop.image }} style={tw`w-full h-full`} resizeMode="cover" />
                                    </View>
                                    <View style={{ flex: 1, minWidth: 0, justifyContent: "space-between" }}>
                                        <View>
                                            <Text style={{ fontSize: scale(12), fontFamily: FONTS.medium, color: theme.text }} numberOfLines={1}>{prop.name}</Text>
                                            <Text style={{ fontSize: scale(9), color: theme.subtext, fontFamily: FONTS.regular }}>Low views</Text>
                                        </View>
                                        <View style={tw`flex-row items-center justify-between`}>
                                            <Text style={{ fontSize: scale(9), color: theme.subtext, fontFamily: FONTS.regular }}>{prop.views} views</Text>
                                            {/* px-2 py-1 bg-amber-500 text-white text-[9px] font-bold rounded */}
                                            <TouchableOpacity style={{ backgroundColor: "#F59E0B", paddingHorizontal: scale(8), paddingVertical: scale(4), borderRadius: scale(4) }}>
                                                <Text style={{ fontSize: scale(9), color: "#FFF", fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 0.5 }}>Boost</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>

                    <View style={[tw`flex-1`, {
                        backgroundColor: theme.card,
                        borderRadius: scale(12),
                        borderWidth: 1,
                        borderColor: isDarkMode ? "rgba(239, 68, 68, 0.3)" : "#FECACA",
                        overflow: "hidden",
                        shadowColor: "#000",
                        shadowOpacity: 0.03,
                        shadowRadius: 4,
                        shadowOffset: { width: 0, height: 1 },
                        elevation: 1,
                    }]}>
                        <View style={[tw`flex-row items-center`, {
                            paddingHorizontal: scale(16),
                            paddingVertical: scale(12),
                            backgroundColor: isDarkMode ? "rgba(239, 68, 68, 0.1)" : "#FEF2F2",
                            borderBottomWidth: 1,
                            borderBottomColor: isDarkMode ? "rgba(239, 68, 68, 0.2)" : "#FECACA",
                            gap: scale(8),
                        }]}>
                            <Ionicons name="call-outline" size={scale(14)} color="#EF4444" />
                            <Text style={{ fontSize: scale(12), fontFamily: FONTS.semiBold, color: isDarkMode ? theme.text : "#7F1D1D" }}>No Calls Yet</Text>
                        </View>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ padding: scale(12), gap: scale(12) }}
                            snapToInterval={scale(252)}
                            decelerationRate="fast"
                        >
                            {noCallsProps.map((prop, i) => (
                                <TouchableOpacity
                                    key={i}
                                    activeOpacity={0.7}
                                    onPress={() => setSelectedProperty(prop)}
                                    style={[tw`flex-row`, {
                                        minWidth: scale(240),
                                        gap: scale(12),
                                        padding: scale(8),
                                        borderRadius: scale(8),
                                        borderWidth: 1,
                                        borderColor: theme.border,
                                        backgroundColor: theme.cardAlt,
                                    }]}
                                >
                                    <View style={{
                                        width: scale(56),
                                        height: scale(56),
                                        borderRadius: scale(6),
                                        backgroundColor: theme.border,
                                        overflow: "hidden",
                                        flexShrink: 0,
                                    }}>
                                        <Image source={{ uri: prop.image }} style={tw`w-full h-full`} resizeMode="cover" />
                                    </View>
                                    <View style={{ flex: 1, minWidth: 0, justifyContent: "space-between" }}>
                                        <View>
                                            <Text style={{ fontSize: scale(12), fontFamily: FONTS.medium, color: theme.text }} numberOfLines={1}>{prop.name}</Text>
                                            <Text style={{ fontSize: scale(9), color: theme.subtext, fontFamily: FONTS.regular }}>Active for {prop.days} days</Text>
                                        </View>
                                        <View style={tw`flex-row items-center justify-between`}>
                                            <Text style={{ fontSize: scale(9), color: theme.subtext, fontFamily: FONTS.regular }}>0 calls</Text>
                                            <TouchableOpacity style={{ backgroundColor: "#DC2626", paddingHorizontal: scale(8), paddingVertical: scale(4), borderRadius: scale(4) }}>
                                                <Text style={{ fontSize: scale(9), color: "#FFF", fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 0.5 }}>Optimize</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </View>

                {/* ── 8. Geographic Suite ──────────────────────────────────────── */}
                {/* Figma: px-5 bg-gray-50 p-5 rounded-xl border border-gray-100 */}
                <View style={{ paddingHorizontal: scale(20), marginTop: scale(24) }}>
                    <View style={{
                        backgroundColor: theme.card,
                        padding: scale(20),
                        borderRadius: scale(12),
                        borderWidth: 1,
                        borderColor: theme.border,
                    }}>
                        <View style={[tw`flex-row items-center justify-between`, { marginBottom: scale(24) }]}>
                            <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.text }}>Geographic Suite</Text>
                            <Ionicons name="pie-chart-outline" size={scale(16)} color={theme.subtext} />
                        </View>

                        <View style={[tw`flex-row items-center`, { gap: scale(32) }]}>
                            <View style={{
                                width: scale(90),
                                height: scale(90),
                                borderRadius: scale(45),
                                borderWidth: scale(10),
                                borderColor: theme.border,
                                borderTopColor: theme.text,
                                borderRightColor: theme.text,
                                transform: [{ rotate: "45deg" }],
                                alignItems: "center",
                                justifyContent: "center",
                            }}>
                                <Text style={{
                                    fontSize: scale(10),
                                    fontFamily: FONTS.bold,
                                    color: theme.text,
                                    transform: [{ rotate: "-45deg" }],
                                }}>Geo</Text>
                            </View>

                            <View style={{ flex: 1, gap: scale(12) }}>
                                {[
                                    { city: "Mumbai", pct: "75%", color: theme.text },
                                    { city: "Pune", pct: "15%", color: theme.subtext },
                                    { city: "Others", pct: "10%", color: theme.border },
                                ].map(({ city, pct, color }) => (
                                    <View key={city} style={[tw`flex-row items-center justify-between`]}>
                                        <View style={tw`flex-row items-center`}>
                                            <View style={{ width: scale(8), height: scale(8), borderRadius: scale(4), backgroundColor: color, marginRight: scale(8) }} />
                                            <Text style={{ fontSize: scale(12), color: theme.subtext, fontFamily: FONTS.regular }}>{city}</Text>
                                        </View>
                                        <Text style={{ fontSize: scale(12), color: theme.text, fontFamily: FONTS.semiBold }}>{pct}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </View>
                </View>

                {/* ── 9. Suite Controls (Quick Actions) ───────────────────────── */}
                {/* Figma: px-5 pb-8 space-y-1 — flat list buttons with border-b */}
                <View style={{ paddingHorizontal: scale(20), marginTop: scale(24) }}>
                    {[
                        { icon: "add", iconColor: "#16A34A", iconBg: isDarkMode ? "rgba(34, 197, 94, 0.1)" : "#F0FDF4", label: "Post New Residency", screen: "addListing" },
                        { icon: "analytics", iconColor: "#2563EB", iconBg: isDarkMode ? "rgba(59, 130, 246, 0.1)" : "#EFF6FF", label: "Cinematic Analytics", screen: "performance" },
                        { icon: "people", iconColor: "#7C3AED", iconBg: isDarkMode ? "rgba(124, 58, 237, 0.1)" : "#F5F3FF", label: "Lead Registry", screen: "reports" },
                    ].map((item, i) => (
                        <TouchableOpacity
                            key={i}
                            onPress={() => onNavigate?.(item.screen)}
                            activeOpacity={0.7}
                            style={[tw`flex-row items-center justify-between`, {
                                backgroundColor: theme.card,
                                padding: scale(16),
                                borderBottomWidth: i < 2 ? 1 : 0,
                                borderBottomColor: theme.border,
                            }]}
                        >
                            <View style={tw`flex-row items-center`}>
                                <View style={{
                                    width: scale(32),
                                    height: scale(32),
                                    borderRadius: scale(16),
                                    backgroundColor: item.iconBg,
                                    alignItems: "center",
                                    justifyContent: "center",
                                    marginRight: scale(12),
                                }}>
                                    <Ionicons name={item.icon} size={scale(16)} color={item.iconColor} />
                                </View>
                                <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.text }}>
                                    {item.label}
                                </Text>
                            </View>
                            <Ionicons name="chevron-forward" size={scale(16)} color={theme.subtext} />
                        </TouchableOpacity>
                    ))}
                </View>

                <Modal
                    visible={!!selectedProperty}
                    animationType="slide"
                    onRequestClose={() => setSelectedProperty(null)}
                >
                    <PropertyStandardDetails
                        property={selectedProperty}
                        onBack={() => setSelectedProperty(null)}
                    />
                </Modal>
            </ScrollView>
        </View>
    );
}
