import React, { useState, useRef, useContext } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    PanResponder,
    Animated,
    TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { FONTS } from "../../../components/Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";
import { useSelector } from "react-redux";
import { selectUser } from "../../../store/slices/userSlice";
import SellerNavbar from "../../../components/Seller/Dashboard/SellerNavbar";
import FeatureHighlightCard from "../../../components/Common/Cards/FeatureHighlightCard";
import Sidebar from "../../../components/Seller/Sidebar/Sidebar";

// ── Segmented Slider Component ────────────────────────────────────────────────
// Non-linear mapping so that the 'mid' value falls exactly at 50% position.
// Identical pan-responder pattern as PriceRangeSlider.jsx.
function SegmentSlider({ value, min, mid, max, onChange, scale, theme }) {
    const [trackWidth, setTrackWidth] = useState(300);
    const valueRef = useRef(value);
    const startRef = useRef(0);

    // Convert value → 0-1 position
    const valToPos = (v) => {
        if (v <= mid) return ((v - min) / (mid - min)) * 0.5;
        return 0.5 + ((v - mid) / (max - mid)) * 0.5;
    };

    // Convert 0-1 position → value
    const posToVal = (p) => {
        const clamped = Math.max(0, Math.min(1, p));
        if (clamped <= 0.5) return Math.round(min + (clamped / 0.5) * (mid - min));
        return Math.round(mid + ((clamped - 0.5) / 0.5) * (max - mid));
    };

    const thumbAnim = useRef(new Animated.Value(valToPos(value) * trackWidth)).current;
    const posRef = useRef(valToPos(value));

    // Keep thumb synced when value changes externally (e.g. label tap)
    React.useEffect(() => {
        const newPos = valToPos(value);
        posRef.current = newPos;
        thumbAnim.setValue(newPos * trackWidth);
    }, [value, trackWidth]);

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                startRef.current = posRef.current * trackWidth;
            },
            onPanResponderMove: (_, gs) => {
                const rawPx = startRef.current + gs.dx;
                const newPos = Math.max(0, Math.min(1, rawPx / trackWidth));
                posRef.current = newPos;
                thumbAnim.setValue(newPos * trackWidth);
                const newVal = posToVal(newPos);
                if (newVal !== valueRef.current) {
                    valueRef.current = newVal;
                    onChange(newVal);
                }
            },
        })
    ).current;

    const THUMB = scale(24);
    const TRACK = scale(10);

    const leftWidth = thumbAnim; // pixels representing the thumb center position

    return (
        <View
            style={{ height: THUMB + scale(8), justifyContent: "center", width: "100%" }}
            onLayout={(e) => {
                const w = e.nativeEvent.layout.width;
                setTrackWidth(w);
                thumbAnim.setValue(valToPos(value) * w);
            }}
        >
            {/* Track background (inactive) */}
            <View
                style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    height: TRACK,
                    borderRadius: TRACK / 2,
                    backgroundColor: theme.border,
                }}
            />
            {/* Active track — extends exactly to thumb center for seamless join */}
            <Animated.View
                style={{
                    position: "absolute",
                    left: 0,
                    width: leftWidth,
                    height: TRACK,
                    borderRadius: TRACK / 2,
                    backgroundColor: theme.primary,
                }}
            />
            {/* Draggable Thumb — centered at the track position */}
            <Animated.View
                {...panResponder.panHandlers}
                style={{
                    position: "absolute",
                    width: THUMB,
                    height: THUMB,
                    borderRadius: THUMB / 2,
                    backgroundColor: theme.primary,
                    shadowColor: theme.primary,
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.35,
                    shadowRadius: 8,
                    elevation: 10,
                    left: Animated.subtract(leftWidth, THUMB / 2),
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                {/* Inner ring for premium depth */}
                <View
                    style={{
                        width: THUMB * 0.38,
                        height: THUMB * 0.38,
                        borderRadius: THUMB * 0.19,
                        backgroundColor: theme.card,
                    }}
                />
            </Animated.View>
        </View>
    );
}

// ── Feature Item ─────────────────────────────────────────────────────────────
function FeatureItem({ text, scale, theme }) {
    return (
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: scale(10) }}>
            <Ionicons name="checkmark-circle-outline" size={scale(16)} color="#22C55E" style={{ marginRight: scale(10) }} />
            <Text style={{ fontSize: scale(14), color: theme.subtext, fontFamily: FONTS.regular }}>{text}</Text>
        </View>
    );
}

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function SubscriptionScreen({ onSubscribeSuccess, onBack }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const user = useSelector(selectUser);

    // Slider state — defaults match the primary Figma screenshot (12 Mo, 1 Listing)
    const [commitment, setCommitment] = useState(12);
    const [portfolioSize, setPortfolioSize] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [promoCode, setPromoCode] = useState("");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // ── Pricing Logic (synced with Figma) ──────────────────────────────────────
    // Verified from image: 12 months, 1 listing →
    //   Platform Access  = ₹2,500   (per month, shown as base)
    //   Listings (Prem.) = ₹850     (per month per listing)
    //   Gross            = (2500 + 1×850) × 12 = ₹40,200
    //   Savings (10%)    = ₹4,020
    //   Total Investment = ₹36,180  ✓
    const PLATFORM_FEE = 2500;
    const LISTING_FEE = 850;

    const monthlyBase = PLATFORM_FEE + portfolioSize * LISTING_FEE;
    const grossTotal = monthlyBase * commitment;
    const savingsAmount = Math.round(grossTotal * 0.1);
    const totalInvestment = grossTotal - savingsAmount;

    const handlePayment = () => {
        if (isProcessing) return;
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            onSubscribeSuccess();
        }, 2000);
    };

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            <View style={{ paddingTop: insets.top, backgroundColor: theme.background }}>
                <SellerNavbar
                    title="Subscription"
                    onBack={onBack}
                    onMenuPress={() => setIsSidebarOpen(true)}
                    userInitial={user?.name?.charAt(0) || "J"}
                />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: verticalScale(40), backgroundColor: theme.background }}>

                {/* ── Header ──────────────────────────────────────────── */}
                <View style={[tw`items-center`, { backgroundColor: theme.background, paddingTop: scale(50), paddingHorizontal: scale(20) }]}>
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 2.5 }}>
                        PRICING PLANS
                    </Text>
                    <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(22), color: theme.text, marginTop: scale(2), textAlign: "center" }}>
                        Choose Your Plan
                    </Text>
                    <Text style={{ fontFamily: FONTS.regular, fontSize: scale(12.5), color: theme.subtext, marginTop: scale(4), textAlign: "center" }}>
                        Select a plan that fits your portfolio needs
                    </Text>
                </View>

                {/* ── Starter Plan Card ────────────────────────────────── */}
                <View style={[{
                    backgroundColor: theme.card,
                    marginHorizontal: scale(20),
                    marginTop: scale(32),
                    borderRadius: scale(24),
                    padding: scale(16),
                    borderWidth: 1,
                    borderColor: theme.border,
                    elevation: 3,
                    shadowColor: "#000",
                    shadowOpacity: 0.05,
                    shadowRadius: 20,
                }]}>
                    <View style={[tw`self-start px-3 py-1 rounded-md mb-3`, { backgroundColor: isDarkMode ? "rgba(34, 197, 94, 0.1)" : "#F0FDF4" }]}>
                        <Text style={{ color: "#16A34A", fontSize: scale(10), fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 0.5 }}>STARTER PLAN</Text>
                    </View>

                    <View style={tw`flex-row items-baseline mb-4`}>
                        <Text style={{ fontSize: scale(24), fontFamily: FONTS.medium, color: theme.text }}>₹49</Text>
                        <Text style={{ fontSize: scale(11), color: theme.subtext, marginLeft: scale(4), textTransform: "uppercase", fontFamily: FONTS.medium, letterSpacing: 1 }}>/ ONE-TIME</Text>
                    </View>

                    <View style={tw`mb-4`}>
                        <FeatureItem text="1 Property Video" scale={scale} theme={theme} />
                        <FeatureItem text="60s Duration" scale={scale} theme={theme} />
                        <FeatureItem text="15 Days Visibility" scale={scale} theme={theme} />
                    </View>

                    <TouchableOpacity disabled style={[tw`w-full py-3.5 rounded-2xl items-center`, { backgroundColor: theme.primary }]}>
                        <Text style={{ color: theme.background, fontFamily: FONTS.bold, fontSize: scale(15), letterSpacing: 1.5, textTransform: "uppercase" }}>ACTIVE</Text>
                    </TouchableOpacity>
                </View>

                {/* ── Custom Plan Section ──────────────────────────────── */}
                <View style={[tw`mt-10 px-5`]}>
                    <View style={tw`items-center mb-8`}>
                        <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(18), color: theme.text }}>Build Your Custom Plan</Text>
                        <Text style={{ fontFamily: FONTS.regular, fontSize: scale(12.5), color: theme.subtext, marginTop: scale(4) }}>
                            Tailor the plan to your specific requirements
                        </Text>
                        <View style={[tw`mt-2.5 px-3 py-1 rounded-full`, { backgroundColor: isDarkMode ? "rgba(34, 197, 94, 0.2)" : "#22C55E" }]}>
                            <Text style={{ color: "white", fontSize: scale(9), fontFamily: FONTS.bold, letterSpacing: 0.5 }}>10% EXCLUSIVE SAVINGS</Text>
                        </View>
                    </View>

                    {/* ── Dual Slider Card ─────────────────────────────────── */}
                    <View style={[{
                        backgroundColor: theme.card,
                        borderRadius: scale(24),
                        padding: scale(24),
                        borderWidth: 1,
                        borderColor: theme.border,
                        elevation: 2,
                        shadowColor: "#000",
                        shadowOpacity: 0.04,
                        shadowRadius: 12,
                    }]}>

                        {/* Commitment */}
                        <View style={{ marginBottom: scale(32) }}>
                            <View style={tw`flex-row justify-between items-center`}>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1.5 }}>COMMITMENT</Text>
                                <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(22), color: theme.text }}>{commitment} Months</Text>
                            </View>

                            <View style={{ marginTop: scale(20), marginBottom: scale(12) }}>
                                <SegmentSlider value={commitment} min={1} mid={6} max={12} onChange={setCommitment} scale={scale} theme={theme} />
                            </View>

                            <View style={tw`flex-row justify-between`}>
                                <TouchableOpacity onPress={() => setCommitment(1)}>
                                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>STARTER</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setCommitment(6)}>
                                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>LEGACY (12M+)</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setCommitment(12)}>
                                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>ELITE (24M)</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Portfolio Size */}
                        <View>
                            <View style={tw`flex-row justify-between items-center`}>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 1.5 }}>PORTFOLIO SIZE</Text>
                                <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(22), color: theme.text }}>{portfolioSize} Listings</Text>
                            </View>

                            <View style={{ marginTop: scale(20), marginBottom: scale(12) }}>
                                <SegmentSlider value={portfolioSize} min={1} mid={30} max={70} onChange={setPortfolioSize} scale={scale} theme={theme} />
                            </View>

                            <View style={tw`flex-row justify-between`}>
                                <TouchableOpacity onPress={() => setPortfolioSize(1)}>
                                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>SOLO</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setPortfolioSize(30)}>
                                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>AGENCY (30+)</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setPortfolioSize(70)}>
                                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>ENTERPRISE (70+)</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    {/* ── Investment Breakdown Card ────────────────────── */}
                    <View style={[{
                        backgroundColor: theme.card,
                        marginTop: scale(24),
                        borderRadius: scale(24),
                        padding: scale(24),
                        borderWidth: 1,
                        borderColor: theme.border,
                        elevation: 2,
                        shadowColor: "#000",
                        shadowOpacity: 0.04,
                        shadowRadius: 12,
                    }]}>

                        <View style={tw`flex-row justify-between items-center`}>
                            <Text style={{ fontSize: scale(14), color: theme.subtext, fontFamily: FONTS.regular }}>Platform Access</Text>
                            <Text style={{ fontSize: scale(15), color: theme.text, fontFamily: FONTS.medium }}>₹{PLATFORM_FEE.toLocaleString("en-IN")}</Text>
                        </View>

                        <View style={[tw`flex-row justify-between items-center`, { marginTop: scale(16) }]}>
                            <Text style={{ fontSize: scale(14), color: theme.subtext, fontFamily: FONTS.regular }}>{portfolioSize} Listings (Premium)</Text>
                            <Text style={{ fontSize: scale(15), color: theme.text, fontFamily: FONTS.medium }}>₹{(portfolioSize * LISTING_FEE).toLocaleString("en-IN")}</Text>
                        </View>

                        <View style={[tw`flex-row justify-between items-center`, { marginTop: scale(16) }]}>
                            <Text style={{ fontSize: scale(14), color: "#22C55E", fontFamily: FONTS.medium }}>{commitment} Mo Partnership Savings</Text>
                            <Text style={{ fontSize: scale(15), color: "#22C55E", fontFamily: FONTS.medium }}>-₹{savingsAmount.toLocaleString("en-IN")}</Text>
                        </View>

                        <View style={[tw`flex-row justify-between items-center`, { marginTop: scale(20), paddingTop: scale(20), borderTopWidth: 1, borderTopColor: theme.border }]}>
                            <Text style={{ fontSize: scale(11), color: theme.subtext, fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 1.5 }}>TOTAL INVESTMENT</Text>
                            <Text style={{ fontSize: scale(22), color: theme.text, fontFamily: FONTS.serifBold }}>₹{totalInvestment.toLocaleString("en-IN")}</Text>
                        </View>
                    </View>

                    {/* ── Value Included Section ─────────────────────────── */}
                    <FeatureHighlightCard
                        title="Guaranteed Performance Features"
                        features={[
                            "Cinematic 4K Home Videos",
                            "Priority Search Placement",
                            "Dedicated Relationship Manager",
                            "Global Video CDN",
                            "Investor Analytics",
                        ]}
                        style={{ marginTop: scale(40) }}
                    />

                    {/* ── Promo Code Section ────────────────────────────── */}
                    <View style={tw`mt-10`}>
                        <View style={tw`flex-row items-center`}>
                            <View style={[tw`flex-1 h-14 rounded-2xl border px-4 justify-center`, { marginRight: scale(12), backgroundColor: theme.card, borderColor: theme.border }]}>
                                <TextInput
                                    placeholder="Enter Code"
                                    placeholderTextColor={theme.subtext}
                                    value={promoCode}
                                    onChangeText={setPromoCode}
                                    style={{ fontFamily: FONTS.medium, fontSize: scale(15), color: theme.text }}
                                />
                            </View>
                            <TouchableOpacity style={[tw`px-8 h-14 rounded-2xl items-center justify-center`, { backgroundColor: isDarkMode ? "#1A1A1A" : "#000000", borderWidth: isDarkMode ? 1 : 0, borderColor: "#333333" }]}>
                                <Text style={{ color: "#FFFFFF", fontFamily: FONTS.bold, fontSize: scale(13), letterSpacing: 1 }}>APPLY</Text>
                            </TouchableOpacity>
                        </View>
                        <Text style={{ textAlign: "center", color: theme.subtext, fontSize: scale(9), fontFamily: FONTS.medium, marginTop: scale(12) }}>
                            Use an invite code for additional 5% loyalty reward
                        </Text>
                    </View>

                    {/* ── Trust Signals (Updated) ───────────────────────── */}
                    <View style={[tw`flex-row justify-center`, { marginTop: scale(12), marginBottom: scale(40) }]}>
                        {[
                            { icon: "shield-checkmark-outline", label: "SECURE" },
                            { icon: "time-outline", label: "7D REFUND" },
                            { icon: "help-circle-outline", label: "24/7 CONCIERGE" }
                        ].map((item, idx) => (
                            <View key={idx} style={[tw`items-center`, { marginHorizontal: scale(15) }]}>
                                <Ionicons name={item.icon} size={scale(24)} color={theme.subtext} style={{ marginBottom: scale(8) }} />
                                <Text style={{ fontSize: scale(9), color: theme.subtext, fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 0.5 }}>{item.label}</Text>
                            </View>
                        ))}
                    </View>

                    {/* ── Terms & Privacy Checkbox ────────────────────────── */}
                    <TouchableOpacity
                        onPress={() => setAcceptedTerms(!acceptedTerms)}
                        activeOpacity={0.8}
                        style={[tw`flex-row items-start px-1`, { marginBottom: scale(20) }]}
                    >
                        <View style={[
                            tw`w-5 h-5 rounded-md border-2 mr-3 items-center justify-center`,
                            { borderColor: acceptedTerms ? (isDarkMode ? "#FFFFFF" : "#000000") : theme.border, backgroundColor: acceptedTerms ? (isDarkMode ? "#FFFFFF" : "#000000") : 'transparent', marginTop: scale(1) }
                        ]}>
                            {acceptedTerms && <Ionicons name="checkmark" size={12} color={isDarkMode ? "#000000" : "#FFFFFF"} />}
                        </View>
                        <Text style={[tw`flex-1`, { fontSize: scale(10.5), color: theme.subtext, fontFamily: FONTS.regular, lineHeight: scale(16) }]}>
                            I accept the <Text style={{ textDecorationLine: "underline", color: theme.primary, fontFamily: FONTS.medium }}>Urban Shelter Privacy Charter</Text> and agree to the terms of service.
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* ── Process Secure Payment Button ─────────────────────────── */}
                <View style={[{ backgroundColor: theme.background, paddingHorizontal: scale(24), paddingTop: scale(16), paddingBottom: verticalScale(40) }]}>
                    <TouchableOpacity
                        onPress={handlePayment}
                        disabled={!acceptedTerms || isProcessing}
                        style={[
                            tw`w-full py-5 rounded-2xl items-center`,
                            {
                                backgroundColor: acceptedTerms
                                    ? (isDarkMode ? "#1A1A1A" : "#000000")
                                    : (isDarkMode ? "#0A0A0A" : "#F3F4F6"),
                                borderWidth: acceptedTerms && isDarkMode ? 1 : 0,
                                borderColor: "#333333"
                            }
                        ]}
                    >
                        <Text style={{
                            color: acceptedTerms ? "#FFFFFF" : theme.subtext,
                            fontFamily: FONTS.bold,
                            fontSize: scale(15),
                            textTransform: "uppercase",
                            letterSpacing: 2
                        }}>
                            {isProcessing ? "Processing…" : "Process Secure Payment"}
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} activeScreen="plan" />
        </View>
    );
}
