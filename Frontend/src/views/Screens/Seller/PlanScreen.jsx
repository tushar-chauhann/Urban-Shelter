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

// ── Segmented Slider Component (Internal to PlanScreen) ──────────────────────
function SegmentSlider({ value, min, mid, max, onChange, scale, theme }) {
    const [trackWidth, setTrackWidth] = useState(300);
    const valueRef = useRef(value);
    const startRef = useRef(0);

    const valToPos = (v) => {
        if (v <= mid) return ((v - min) / (mid - min)) * 0.5;
        return 0.5 + ((v - mid) / (max - mid)) * 0.5;
    };

    const posToVal = (p) => {
        const clamped = Math.max(0, Math.min(1, p));
        if (clamped <= 0.5) return Math.round(min + (clamped / 0.5) * (mid - min));
        return Math.round(mid + ((clamped - 0.5) / 0.5) * (max - mid));
    };

    const thumbAnim = useRef(new Animated.Value(valToPos(value) * trackWidth)).current;
    const posRef = useRef(valToPos(value));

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
    const leftWidth = thumbAnim;

    return (
        <View
            style={{ height: THUMB + scale(8), justifyContent: "center", width: "100%" }}
            onLayout={(e) => {
                const w = e.nativeEvent.layout.width;
                setTrackWidth(w);
                thumbAnim.setValue(valToPos(value) * w);
            }}
        >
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
export default function PlanScreen({ onMenuPress, onProfilePress }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const user = useSelector(selectUser);

    const [commitment, setCommitment] = useState(12);
    const [portfolioSize, setPortfolioSize] = useState(1);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [promoCode, setPromoCode] = useState("");

    const PLATFORM_FEE = 2500;
    const LISTING_FEE = 850;

    const monthlyBase = PLATFORM_FEE + portfolioSize * LISTING_FEE;
    const grossTotal = monthlyBase * commitment;
    const savingsAmount = Math.round(grossTotal * 0.1);
    const totalInvestment = grossTotal - savingsAmount;

    const handleApply = () => {
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 1500);
    };

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            <View style={{ paddingTop: insets.top, backgroundColor: theme.background }}>
                <SellerNavbar
                    title="My Plan"
                    onMenuPress={onMenuPress}
                    onProfilePress={onProfilePress}
                    theme={theme}
                />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: verticalScale(40), backgroundColor: theme.background }}>

                {/* ── Header ──────────────────────────────────────────── */}
                <View style={[tw`items-center`, { backgroundColor: theme.background, paddingTop: scale(30), paddingHorizontal: scale(20) }]}>
                    <Text style={{ fontFamily: FONTS.bold, fontSize: scale(10), color: theme.subtext, textTransform: "uppercase", letterSpacing: 2.5 }}>
                        CURRENT SUBSCRIPTION
                    </Text>
                    <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(22), color: theme.text, marginTop: scale(2), textAlign: "center" }}>
                        Active Registry Details
                    </Text>
                </View>

                {/* ── Starter Plan Card (Current) ────────────────────── */}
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
                        <Text style={{ color: "#16A34A", fontSize: scale(10), fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 0.5 }}>PROFESSIONAL PLAN</Text>
                    </View>

                    <View style={tw`flex-row items-baseline mb-4`}>
                        <Text style={{ fontSize: scale(24), fontFamily: FONTS.medium, color: theme.text }}>₹{totalInvestment.toLocaleString("en-IN")}</Text>
                        <Text style={{ fontSize: scale(11), color: theme.subtext, marginLeft: scale(4), textTransform: "uppercase", fontFamily: FONTS.medium, letterSpacing: 1 }}>/ {commitment} MONTHS</Text>
                    </View>

                    <View style={tw`mb-4`}>
                        <FeatureItem text={`${portfolioSize} Premium Listing(s)`} scale={scale} theme={theme} />
                        <FeatureItem text={`${commitment} Months Commitment`} scale={scale} theme={theme} />
                        <FeatureItem text="Priority Concierge Support" scale={scale} theme={theme} />
                    </View>

                    <View style={[tw`w-full py-3.5 rounded-2xl items-center`, { backgroundColor: isDarkMode ? "#1A1A1A" : "#F3F4FB" }]}>
                        <Text style={{ color: theme.primary, fontFamily: FONTS.bold, fontSize: scale(13), letterSpacing: 1.5, textTransform: "uppercase" }}>RENEWAL DUE IN 28 DAYS</Text>
                    </View>
                </View>

                {/* ── Scalability Section ──────────────────────────────── */}
                <View style={[tw`mt-10 px-5`]}>
                    <View style={tw`items-center mb-8`}>
                        <Text style={{ fontFamily: FONTS.serifBold, fontSize: scale(18), color: theme.text }}>Modify Your Registry</Text>
                        <Text style={{ fontFamily: FONTS.regular, fontSize: scale(12.5), color: theme.subtext, marginTop: scale(4) }}>
                            Scale your portfolio based on inventory
                        </Text>
                        <View style={[tw`mt-2.5 px-3 py-1 rounded-full`, { backgroundColor: isDarkMode ? "rgba(34, 197, 94, 0.2)" : "#22C55E" }]}>
                            <Text style={{ color: "white", fontSize: scale(9), fontFamily: FONTS.bold, letterSpacing: 0.5 }}>UPGRADE FOR 10% SAVINGS</Text>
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
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>STARTER</Text>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>LEGACY</Text>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>ELITE</Text>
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
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>SOLO</Text>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>AGENCY</Text>
                                <Text style={{ fontFamily: FONTS.bold, fontSize: scale(8), color: theme.subtext, textTransform: "uppercase" }}>ENTERPRISE</Text>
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
                            <Text style={{ fontSize: scale(11), color: theme.subtext, fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 1.5 }}>ADJUSTED INVESTMENT</Text>
                            <Text style={{ fontSize: scale(22), color: theme.text, fontFamily: FONTS.serifBold }}>₹{totalInvestment.toLocaleString("en-IN")}</Text>
                        </View>
                    </View>

                    {/* ── Value Included Section ─────────────────────────── */}
                    <FeatureHighlightCard
                        title="Professional Features Included"
                        features={[
                            "Cinematic 4K Home Videos",
                            "Priority Search Placement",
                            "Dedicated Relationship Manager",
                            "Investor Analytics Dashboard",
                        ]}
                        style={{ marginTop: scale(40) }}
                    />

                    {/* ── Promo Code Section ────────────────────────────── */}
                    <View style={tw`mt-10`}>
                        <View style={tw`flex-row items-center`}>
                            <View style={[tw`flex-1 h-14 rounded-2xl border px-4 justify-center`, { marginRight: scale(12), backgroundColor: theme.card, borderColor: theme.border }]}>
                                <TextInput
                                    placeholder="Invite Code"
                                    placeholderTextColor={theme.subtext}
                                    value={promoCode}
                                    onChangeText={setPromoCode}
                                    style={{ fontFamily: FONTS.medium, fontSize: scale(15), color: theme.text }}
                                />
                            </View>
                            <TouchableOpacity
                                onPress={handleApply}
                                style={[tw`px-8 h-14 rounded-2xl items-center justify-center`, { backgroundColor: isDarkMode ? "#1A1A1A" : "#000000", borderWidth: isDarkMode ? 1 : 0, borderColor: "#333333" }]}
                            >
                                <Text style={{ color: "#FFFFFF", fontFamily: FONTS.bold, fontSize: scale(13), letterSpacing: 1 }}>{isRefreshing ? "..." : "APPLY"}</Text>
                            </TouchableOpacity>
                        </View>
                        <Text style={{ textAlign: "center", color: theme.subtext, fontSize: scale(9), fontFamily: FONTS.medium, marginTop: scale(12) }}>
                            Use an invite code for loyalty rewards on renewals
                        </Text>
                    </View>

                    {/* ── Trust Signals ───────────────────────── */}
                    <View style={[tw`flex-row justify-center`, { marginTop: scale(12), marginBottom: scale(40) }]}>
                        {[
                            { icon: "shield-checkmark-outline", label: "SECURE" },
                            { icon: "star-outline", label: "PROFESSIONAL" },
                            { icon: "help-circle-outline", label: "SUPPORT" }
                        ].map((item, idx) => (
                            <View key={idx} style={[tw`items-center`, { marginHorizontal: scale(15) }]}>
                                <Ionicons name={item.icon} size={scale(24)} color={theme.subtext} style={{ marginBottom: scale(8) }} />
                                <Text style={{ fontSize: scale(9), color: theme.subtext, fontFamily: FONTS.bold, textTransform: "uppercase", letterSpacing: 0.5 }}>{item.label}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* ── Update Plan Button ─────────────────────────── */}
                <View style={[{ backgroundColor: theme.background, paddingHorizontal: scale(24), paddingTop: scale(16), paddingBottom: verticalScale(40) }]}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={[
                            tw`w-full py-5 rounded-2xl items-center`,
                            {
                                backgroundColor: isDarkMode ? "#1A1A1A" : "#000000",
                                borderWidth: isDarkMode ? 1 : 0,
                                borderColor: "#333333"
                            }
                        ]}
                    >
                        <Text style={{
                            color: "#FFFFFF",
                            fontFamily: FONTS.bold,
                            fontSize: scale(15),
                            textTransform: "uppercase",
                            letterSpacing: 2
                        }}>
                            Scale Registry
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}
