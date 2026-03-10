import React, { useRef, useState, useEffect, useContext } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, StatusBar, Animated, PanResponder, Dimensions, FlatList, BackHandler } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Rect, Circle } from "react-native-svg";
import { Ionicons } from "@expo/vector-icons";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { usePropertyDetails } from "../../../hooks/usePropertyDetails";

export default function PropertyFullDetails({ property, onBack }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
    const { theme, isDarkMode } = useContext(ThemeContext);

    // ── Hardware back button ──
    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (onBack) { onBack(); return true; }
            return false;
        });
        return () => sub.remove();
    }, [onBack]);

    // Animation constants
    const SNAP_TOP = verticalScale(40);
    const SNAP_PEEK = SCREEN_HEIGHT * 0.35;

    const {
        translateY,
        panResponder,
        activeTab,
        setActiveTab,
        selectedBHK,
        setSelectedBHK,
        isRoomSizeExpanded,
        setIsRoomSizeExpanded,
        isPriceSummaryExpanded,
        setIsPriceSummaryExpanded,
        propertyDetails,
        expandToTop,
        currentSnap,
    } = usePropertyDetails({ property, onBack, SNAP_TOP, SNAP_PEEK, SCREEN_HEIGHT });

    const {
        title,
        price,
        location,
        beds,
        baths,
        area,
        propertyType,
        description,
        vastuCompliance,
        locationScore,
        walkability,
    } = propertyDetails;

    const tabs = [
        { id: "OVERVIEW", label: "Overview", icon: (color) => <HomeIcon size={scale(16)} color={color} /> },
        { id: "PRICING", label: "Pricing", icon: (color) => <RupeeIcon size={scale(16)} color={color} /> },
        { id: "AMENITIES", label: "Amenities", icon: (color) => <BuildingIcon size={scale(16)} color={color} /> },
        { id: "VASTU", label: "Vastu", icon: (color) => <CompassIcon size={scale(16)} color={color} /> },
        { id: "LOCATION", label: "Location", icon: (color) => <Ionicons name="map-outline" size={scale(16)} color={color} /> },
        { id: "SELLER", label: "Seller", icon: (color) => <Ionicons name="people-outline" size={scale(16)} color={color} /> }
    ];

    const contentRef = useRef(null);
    const tabScrollRef = useRef(null);
    const tabOffsets = useRef({});
    // Tracks vertical scroll position per tab so we know when user is at the very top
    const tabScrollYMap = useRef({});
    const [scrollingFromTab, setScrollingFromTab] = useState(false);

    useEffect(() => {
        const index = tabs.findIndex(t => t.id === activeTab);
        if (index !== -1) {
            // Scroll tab bar to reveal active tab
            if (tabScrollRef.current && tabOffsets.current[activeTab] !== undefined) {
                tabScrollRef.current.scrollTo({ x: Math.max(0, tabOffsets.current[activeTab] - 24), animated: true });
            }
            // Scroll content to active tab
            if (!scrollingFromTab && contentRef.current) {
                contentRef.current.scrollToIndex({ index, animated: true });
            }
        }
        setScrollingFromTab(false);
    }, [activeTab]);

    const onScroll = (e) => {
        const offset = e.nativeEvent.contentOffset.x;
        const index = Math.round(offset / SCREEN_WIDTH);
        if (tabs[index] && tabs[index].id !== activeTab) {
            setScrollingFromTab(true);
            setActiveTab(tabs[index].id);
        }
    };

    const renderTabItem = ({ item: tab }) => {
        switch (tab.id) {
            case "OVERVIEW":
                return (
                    <View style={tw`mt-2`}>
                        <View style={tw`mb-8`}>
                            {/* Price */}
                            <Text style={{ fontSize: scale(24), fontFamily: FONTS.serif, color: theme.text, marginBottom: verticalScale(2) }}>{price}</Text>

                            {/* Location */}
                            <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(0.5), textTransform: "uppercase", marginBottom: verticalScale(20) }}>{location}</Text>

                            {/* Specs */}
                            <View style={[tw`flex-row items-center gap-6`, { marginBottom: verticalScale(32) }]}>
                                <View style={tw`flex-row items-center gap-2`}>
                                    <BedIcon size={scale(14)} color={theme.border} />
                                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(0.5), textTransform: "uppercase" }}>{beds} BEDS</Text>
                                </View>
                                <View style={tw`flex-row items-center gap-2`}>
                                    <BathIcon size={scale(14)} color={theme.border} />
                                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(0.5), textTransform: "uppercase" }}>{baths} BATHS</Text>
                                </View>
                                <View style={tw`flex-row items-center gap-2`}>
                                    <AreaIcon size={scale(14)} color={theme.border} />
                                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(0.5), textTransform: "uppercase" }}>{area} SQFT</Text>
                                </View>
                            </View>

                            {/* Property Type */}
                            <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(1), textTransform: "uppercase", marginBottom: verticalScale(16) }}>PROPERTY TYPE</Text>
                            <View style={tw`flex-row gap-2 mb-10`}>
                                <View style={[tw`px-8 py-3`, { backgroundColor: theme.primary }]}>
                                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.background, letterSpacing: scale(1), textTransform: "uppercase" }}>FOR SALE</Text>
                                </View>
                                <View style={[tw`px-8 py-3`, { backgroundColor: theme.background, borderWidth: 1, borderColor: theme.border }]}>
                                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.text, letterSpacing: scale(1), textTransform: "uppercase" }}>APARTMENT</Text>
                                </View>
                            </View>

                            {/* Description */}
                            <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(1), textTransform: "uppercase", marginBottom: verticalScale(16) }}>DESCRIPTION</Text>
                            <Text style={{ fontSize: scale(12), fontFamily: FONTS.regular, color: theme.subtext, lineHeight: scale(22) }}>
                                {description}
                            </Text>
                        </View>
                    </View>
                );
            case "PRICING":
                const pricingData = {
                    1: { total: '₹ 85,00,000', area: '750 sqft', breakdown: [{ label: 'Base Price', value: '₹ 75,00,000' }, { label: 'Stamp Duty (5%)', value: '₹ 3,75,000' }, { label: 'Registration (1%)', value: '₹ 75,000' }, { label: 'GST (5%)', value: '₹ 3,75,000' }, { label: 'Parking Charges', value: '₹ 1,50,000' }, { label: 'Maintenance Deposit', value: '₹ 25,000' }, { label: 'Possession', value: 'READY TO MOVE' }] },
                    2: { total: '₹ 1,45,00,000', area: '1250 sqft', breakdown: [{ label: 'Base Price', value: '₹ 1,30,00,000' }, { label: 'Stamp Duty (5%)', value: '₹ 6,50,000' }, { label: 'Registration (1%)', value: '₹ 1,30,000' }, { label: 'GST (5%)', value: '₹ 6,50,000' }, { label: 'Parking Charges', value: '₹ 2,50,000' }, { label: 'Maintenance Deposit', value: '₹ 45,000' }, { label: 'Possession', value: 'READY TO MOVE' }] },
                    3: { total: '₹ 2,25,00,000', area: '1850 sqft', breakdown: [{ label: 'Base Price', value: '₹ 2,00,00,000' }, { label: 'Stamp Duty (5%)', value: '₹ 10,00,000' }, { label: 'Registration (1%)', value: '₹ 2,00,000' }, { label: 'GST (5%)', value: '₹ 10,00,000' }, { label: 'Parking Charges', value: '₹ 3,00,000' }, { label: 'Maintenance Deposit', value: '₹ 1,50,000' }, { label: 'Possession', value: 'READY TO MOVE' }] }
                };
                const config = pricingData[selectedBHK];
                const roomSizes = [
                    { name: 'LIVING ROOM', size: '18\' 0" x 25\' 0"' },
                    { name: 'MASTER BEDROOM', size: '14\' 0" x 16\' 0"' },
                    { name: 'BEDROOM 2', size: '12\' 0" x 14\' 0"' },
                    { name: 'BEDROOM 3', size: '11\' 0" x 13\' 0"' },
                    { name: 'KITCHEN', size: '12\' 0" x 14\' 0"' }
                ];

                return (
                    <View style={tw`mt-2`}>
                        <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(2), textTransform: "uppercase", marginBottom: verticalScale(12) }}>SELECT LAYOUT</Text>
                        <View style={tw`flex-row gap-2 mb-8`}>
                            {[1, 2, 3].map((bhk) => (
                                <TouchableOpacity
                                    key={bhk}
                                    onPress={() => setSelectedBHK(bhk)}
                                    style={[tw`flex-1 py-3 items-center justify-center border`, {
                                        backgroundColor: selectedBHK === bhk ? theme.primary : theme.background,
                                        borderColor: selectedBHK === bhk ? theme.primary : theme.border
                                    }]}
                                >
                                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: selectedBHK === bhk ? theme.background : theme.text, letterSpacing: scale(1) }}>{bhk} BHK</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <View style={[tw`flex-row justify-between items-end mb-6 pb-2 border-b`, { borderColor: theme.border }]}>
                            <View>
                                <Text style={{ fontSize: scale(11), fontFamily: FONTS.bold, color: theme.text, textTransform: 'uppercase' }}>{selectedBHK} BHK CONFIGURATION</Text>
                                <Text style={{ fontSize: scale(10), color: theme.subtext, textTransform: 'uppercase', marginTop: 2 }}>{config.area} TOTAL AREA</Text>
                            </View>
                            <Text style={{ fontSize: scale(16), fontFamily: FONTS.regular, color: theme.text }}>{config.total}</Text>
                        </View>

                        <View style={[tw`w-full aspect-square mb-8 items-center justify-center border`, { backgroundColor: theme.card, borderColor: theme.border }]}>
                            <Ionicons name="map-outline" size={scale(40)} color={theme.border} />
                            <View style={[tw`absolute top-4 right-4 px-3 py-1.5 border`, { backgroundColor: theme.background, borderColor: theme.border }]}>
                                <Text style={{ fontSize: scale(8), fontFamily: FONTS.bold, textTransform: 'uppercase', color: theme.text }}>3D View</Text>
                            </View>
                        </View>

                        {/* Room Size Section */}
                        <TouchableOpacity
                            onPress={() => setIsRoomSizeExpanded(!isRoomSizeExpanded)}
                            style={[tw`flex-row justify-between items-center pb-4 mb-4 mt-4 border-b border-gray-100`]}
                        >
                            <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(1), textTransform: "uppercase" }}>
                                ROOM SIZE - {isRoomSizeExpanded ? "HIDE" : "VIEW MORE"}
                            </Text>
                            <Ionicons name={isRoomSizeExpanded ? "chevron-up" : "chevron-down"} size={scale(16)} color={theme.subtext} />
                        </TouchableOpacity>

                        {isRoomSizeExpanded && (
                            <View style={[tw`border mb-8`, { backgroundColor: theme.background, borderColor: theme.border }]}>
                                {roomSizes.map((room, idx) => (
                                    <View
                                        key={idx}
                                        style={[
                                            tw`flex-row justify-between items-center px-6 py-5`,
                                            idx !== roomSizes.length - 1 && [tw`border-b`, { borderColor: theme.border }]
                                        ]}
                                    >
                                        <View style={tw`flex-1`}>
                                            <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, textTransform: 'uppercase' }}>{room.name}</Text>
                                        </View>
                                        <View style={tw`flex-1 items-end`}>
                                            <Text style={{ fontSize: scale(11), fontFamily: FONTS.regular, color: theme.text }}>{room.size}</Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        )}

                        {/* Price Summary Section */}
                        <TouchableOpacity
                            onPress={() => setIsPriceSummaryExpanded(!isPriceSummaryExpanded)}
                            style={[tw`flex-row justify-between items-center pb-4 mb-6 mt-8 border-b border-gray-100`]}
                        >
                            <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(0.5), textTransform: "uppercase" }}>
                                PRICE SUMMARY - {isPriceSummaryExpanded ? "HIDE" : "VIEW MORE"}
                            </Text>
                            <Ionicons name={isPriceSummaryExpanded ? "chevron-up" : "chevron-down"} size={scale(16)} color={theme.subtext} />
                        </TouchableOpacity>

                        {isPriceSummaryExpanded && (
                            <View style={tw`mb-2`}>
                                {config.breakdown.filter(item => item.label !== 'Possession').map((item, idx) => (
                                    <View key={idx} style={tw`flex-row justify-between items-center mb-6`}>
                                        <Text style={{ fontSize: scale(11), fontFamily: FONTS.bold, color: theme.subtext, textTransform: 'uppercase', letterSpacing: 0.5 }}>{item.label}</Text>
                                        <Text style={{ fontSize: scale(11), fontFamily: FONTS.bold, color: theme.text }}>{item.value}</Text>
                                    </View>
                                ))}
                            </View>
                        )}

                        {/* Persistent Possession and Total */}
                        <View style={tw`mb-8`}>
                            <View style={tw`flex-row justify-between items-center mb-4`}>
                                <Text style={{ fontSize: scale(11), fontFamily: FONTS.bold, color: theme.subtext, textTransform: 'uppercase', letterSpacing: 0.5 }}>POSSESSION</Text>
                                <Text style={{ fontSize: scale(11), fontFamily: FONTS.bold, color: theme.text }}>READY TO MOVE</Text>
                            </View>
                            <View style={[tw`h-[1px] mb-6`, { backgroundColor: theme.text }]} />

                            <View style={tw`flex-row justify-between items-center`}>
                                <Text style={{ fontSize: scale(12), fontFamily: FONTS.bold, color: theme.text, textTransform: 'uppercase', letterSpacing: 0.5 }}>ESTIMATED TOTAL</Text>
                                <Text style={{ fontSize: scale(20), fontFamily: FONTS.serif, color: '#00A859' }}>{config.total}</Text>
                            </View>
                        </View>

                        {/* Flexible Payment Plans Section */}
                        <View style={[tw`p-6 mb-8`, { backgroundColor: theme.card }]}>
                            <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(1), textTransform: "uppercase", marginBottom: verticalScale(16) }}>FLEXIBLE PAYMENT PLANS</Text>
                            <View style={tw`gap-4`}>
                                {[
                                    '20:80 PAYMENT PLAN AVAILABLE',
                                    'CONSTRUCTION-LINKED MILESTONE PLAN',
                                    'ALL MAJOR BANK LOANS PRE-APPROVED'
                                ].map((item, idx) => (
                                    <View key={idx} style={tw`flex-row items-center gap-3`}>
                                        <Ionicons name="checkmark" size={scale(14)} color={theme.text} />
                                        <Text style={{ fontSize: scale(10), color: theme.subtext, letterSpacing: 0.5 }}>{item}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </View>
                );
            case "AMENITIES":
                const amenitiesList = [
                    { name: 'GYMNASIUM', sub: '2000 SQ FT', icon: 'fitness-outline' },
                    { name: 'SWIMMING POOL', sub: 'OLYMPIC SIZE', icon: 'water-outline' },
                    { name: 'PARKING', sub: '2 COVERED SLOTS', icon: 'car-outline' },
                    { name: 'SECURITY', sub: '24/7 CCTV', icon: 'shield-checkmark-outline' },
                    { name: 'GARDEN', sub: '5000 SQ FT', icon: 'leaf-outline' },
                    { name: 'CLUBHOUSE', sub: 'PREMIUM', icon: 'home-outline' },
                    { name: 'KIDS PLAY AREA', sub: 'SAFE & FUN', icon: 'happy-outline' },
                    { name: 'CENTRAL AC', sub: 'ALL ROOMS', icon: 'snow-outline' },
                    { name: 'WIFI', sub: 'HIGH SPEED', icon: 'wifi-outline' },
                    { name: 'WATER SUPPLY', sub: '24/7', icon: 'water-outline' },
                    { name: 'POWER BACKUP', sub: '100%', icon: 'flash-outline' },
                    { name: 'FIRE SAFETY', sub: 'CERTIFIED', icon: 'flame-outline' }
                ];

                return (
                    <View style={tw`mt-2`}>
                        <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(2), textTransform: "uppercase", marginBottom: verticalScale(20) }}>PREMIUM AMENITIES</Text>

                        <View style={tw`flex-row flex-wrap justify-between gap-y-4`}>
                            {amenitiesList.map((item, idx) => (
                                <View
                                    key={idx}
                                    style={[
                                        tw`p-5`,
                                        {
                                            width: '48%',
                                            backgroundColor: theme.background,
                                            borderWidth: 1,
                                            borderColor: theme.border
                                        }
                                    ]}
                                >
                                    <View style={tw`mb-4`}>
                                        <Ionicons name={item.icon} size={scale(18)} color={theme.border} />
                                    </View>
                                    <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.text, textTransform: 'uppercase', marginBottom: 4 }}>{item.name}</Text>
                                    <Text style={{ fontSize: scale(8), fontFamily: FONTS.regular, color: theme.subtext, textTransform: 'uppercase' }}>{item.sub}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                );
            case "VASTU":
                return (
                    <View style={tw`mt-2`}>
                        <View style={tw`items-center py-6`}>
                            <View style={[tw`w-24 h-24 items-center justify-center border mb-4`, { position: 'relative', borderColor: theme.border }]}>
                                <View style={[tw`absolute inset-2 border`, { borderColor: theme.border }]} />
                                <Text style={{ fontSize: scale(20), fontFamily: FONTS.regular, color: theme.text }}>{vastuCompliance}</Text>
                            </View>
                            <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, textTransform: 'uppercase', letterSpacing: 1, color: theme.text }}>VASTU COMPLIANCE</Text>
                            <Text style={{ fontSize: scale(9), color: theme.subtext, textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>ARCHITECTURAL EXCELLENCE</Text>
                        </View>

                        <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(2), textTransform: "uppercase", marginBottom: verticalScale(16) }}>COMPLIANT FEATURES</Text>
                        {['Main entrance faces East', 'Kitchen in Southeast', 'Master bedroom in Southwest', 'Prayer room in Northeast'].map((item) => (
                            <View key={item} style={tw`flex-row items-center gap-3 mb-3`}>
                                <Ionicons name="checkmark" size={scale(14)} color={theme.secondary} />
                                <Text style={{ fontSize: scale(11), color: theme.subtext, textTransform: 'uppercase', letterSpacing: 0.5 }}>{item}</Text>
                            </View>
                        ))}

                        <View style={[tw`mt-6 p-6 border`, { backgroundColor: theme.card, borderColor: theme.border }]}>
                            <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.subtext, textTransform: 'uppercase', marginBottom: 8 }}>VASTU CONSULTATION</Text>
                            <Text style={{ fontSize: scale(11), color: theme.subtext, lineHeight: 18, marginBottom: 16 }}>Get personalized Vastu advice from our certified architectural experts.</Text>
                            <TouchableOpacity style={[tw`w-full py-3 items-center justify-center`, { backgroundColor: theme.primary }]}>
                                <Text style={{ color: theme.background, fontSize: scale(10), fontFamily: FONTS.bold, textTransform: 'uppercase' }}>Book Consultation - ₹499</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                );
            case "LOCATION":
                return (
                    <View style={tw`mt-2`}>
                        <View style={tw`flex-row gap-2 mb-6`}>
                            <View style={[tw`px-3 py-1.5`, { backgroundColor: theme.primary }]}>
                                <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.background, textTransform: 'uppercase' }}>{locationScore} Location Score</Text>
                            </View>
                            <View style={[tw`px-3 py-1.5 border`, { borderColor: theme.border }]}>
                                <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, textTransform: 'uppercase', color: theme.text }}>{walkability} Walkability</Text>
                            </View>
                        </View>

                        <View style={[tw`w-full aspect-video items-center justify-center border mb-8`, { overflow: 'hidden', backgroundColor: theme.card, borderColor: theme.border }]}>
                            <Ionicons name="map-outline" size={scale(30)} color={theme.border} />
                            <View style={[tw`absolute px-4 py-2 border`, { backgroundColor: theme.background, borderColor: theme.border }]}>
                                <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, textTransform: 'uppercase', color: theme.text }}>Interact with Map</Text>
                            </View>
                        </View>

                        <Text style={{ fontSize: scale(9), fontFamily: FONTS.bold, color: theme.subtext, letterSpacing: scale(2), textTransform: "uppercase", marginBottom: verticalScale(16) }}>NEARBY LANDMARKS</Text>
                        {[
                            { name: 'Phoenix Mall', type: 'Shopping', distance: '1.2 km' },
                            { name: 'Apollo Hospital', type: 'Healthcare', distance: '2.8 km' },
                            { name: 'DPS School', type: 'Education', distance: '800 m' },
                            { name: 'Metro Station', type: 'Transit', distance: '500 m' }
                        ].map((place, i) => (
                            <View key={i} style={[tw`flex-row justify-between pb-4 mb-4 border-b`, { borderColor: theme.border }]}>
                                <View>
                                    <Text style={{ fontSize: scale(11), fontFamily: FONTS.bold, textTransform: 'uppercase', color: theme.text }}>{place.name}</Text>
                                    <Text style={{ fontSize: scale(9), color: theme.subtext, textTransform: 'uppercase', marginTop: 2 }}>{place.type}</Text>
                                </View>
                                <View style={tw`items-end`}>
                                    <Text style={{ fontSize: scale(11), fontFamily: FONTS.medium, color: theme.text }}>{place.distance}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                );
            case "SELLER":
                return (
                    <View style={tw`mt-2`}>
                        <View style={[tw`flex-row items-center gap-4 border-b pb-6 mb-6`, { borderColor: theme.border }]}>
                            <Image source={{ uri: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" }} style={{ width: scale(64), height: scale(64), borderRadius: scale(32) }} />
                            <View style={tw`flex-1`}>
                                <Text style={{ fontSize: scale(14), fontFamily: FONTS.bold, textTransform: 'uppercase', color: theme.text }}>Robert Fox</Text>
                                <Text style={{ fontSize: scale(10), color: theme.subtext, textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 }}>Premium Partner</Text>
                                <View style={tw`flex-row items-center gap-2 mt-3`}>
                                    <View style={[tw`px-2 py-0.5`, { backgroundColor: theme.primary }]}>
                                        <Text style={{ fontSize: scale(8), fontFamily: FONTS.bold, color: theme.background, textTransform: 'uppercase' }}>Verified</Text>
                                    </View>
                                    <View style={tw`flex-row items-center gap-1`}>
                                        <Ionicons name="star" size={scale(10)} color={theme.secondary} />
                                        <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.text }}>4.9</Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <View style={tw`flex-row gap-3 mb-8`}>
                            <View style={[tw`flex-1 p-4 items-center`, { backgroundColor: theme.card }]}>
                                <Text style={{ fontSize: scale(16), fontFamily: FONTS.regular, marginBottom: 4, color: theme.text }}>128</Text>
                                <Text style={{ fontSize: scale(8), color: theme.subtext, textTransform: 'uppercase', letterSpacing: 1 }}>Properties Sold</Text>
                            </View>
                            <View style={[tw`flex-1 p-4 items-center`, { backgroundColor: theme.card }]}>
                                <Text style={{ fontSize: scale(16), fontFamily: FONTS.regular, marginBottom: 4, color: theme.text }}>5+ YRS</Text>
                                <Text style={{ fontSize: scale(8), color: theme.subtext, textTransform: 'uppercase', letterSpacing: 1 }}>Experience</Text>
                            </View>
                        </View>
                    </View>
                );
        }
    };

    return (
        <View style={[tw`flex-1`, { backgroundColor: 'transparent' }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            {/* Bottom Details Sheet Wrapped in Animated View */}
            <Animated.View
                style={[
                    tw`absolute bottom-0 left-0 right-0 overflow-hidden shadow-2xl`,
                    {
                        backgroundColor: theme.background,
                        borderTopLeftRadius: scale(32),
                        borderTopRightRadius: scale(32),
                        height: SCREEN_HEIGHT, // Cover enough to pull up
                        transform: [{ translateY: translateY }]
                    }
                ]}
            >
                {/* Drag Handle Area - ONLY area that triggers drag */}
                <Animated.View {...panResponder.panHandlers} style={tw`flex items-center pt-3 pb-8`}>
                    <View style={{ width: scale(48), height: scale(4), backgroundColor: theme.border, borderRadius: scale(2) }} />
                </Animated.View>

                {/* Horizontal Scrollable Tab Navigation */}
                <View style={[tw`border-b`, { borderColor: theme.border }]}>
                    <ScrollView
                        ref={tabScrollRef}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: scale(16) }}
                    >
                        {tabs.map((tab) => (
                            <TouchableOpacity
                                key={tab.id}
                                onPress={() => setActiveTab(tab.id)}
                                onLayout={(e) => {
                                    tabOffsets.current[tab.id] = e.nativeEvent.layout.x;
                                }}
                                style={[
                                    tw`flex-row items-center gap-2 px-4 py-3`,
                                    activeTab === tab.id && { borderBottomWidth: 2, borderBottomColor: theme.text }
                                ]}
                            >
                                {tab.icon(activeTab === tab.id ? theme.text : theme.subtext)}
                                <Text
                                    style={{
                                        fontSize: scale(11),
                                        fontFamily: activeTab === tab.id ? FONTS.bold : FONTS.regular,
                                        color: activeTab === tab.id ? theme.text : theme.subtext,
                                        letterSpacing: scale(0.5),
                                    }}
                                >
                                    {tab.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                <FlatList
                    ref={contentRef}
                    data={tabs}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onMomentumScrollEnd={onScroll}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={{ width: SCREEN_WIDTH }}>
                            <ScrollView
                                contentContainerStyle={{
                                    padding: scale(24),
                                    paddingBottom: Math.max(insets.bottom + verticalScale(100), verticalScale(150))
                                }}
                                showsVerticalScrollIndicator={false}
                                scrollEventThrottle={16}
                                onScrollBeginDrag={(e) => {
                                    const startY = e.nativeEvent.contentOffset.y;
                                    tabScrollYMap.current[item.id + '_start'] = startY;
                                    // If the sheet is in peek mode (not fully expanded) and
                                    // the user starts scrolling content, auto-expand the sheet.
                                    // This eliminates the "scroll hold" where content seems stuck.
                                    if (currentSnap.current !== SNAP_TOP) {
                                        expandToTop();
                                    }
                                }}
                                onScrollEndDrag={(e) => {
                                    const startY = tabScrollYMap.current[item.id + '_start'] ?? 1;
                                    const endY = e.nativeEvent.contentOffset.y;
                                    // Both start and end at 0 → user tried to scroll past the top
                                    if (startY <= 1 && endY <= 1) {
                                        expandToTop();
                                    }
                                }}
                                onScroll={(e) => {
                                    tabScrollYMap.current[item.id] = e.nativeEvent.contentOffset.y;
                                }}
                            >
                                {renderTabItem({ item })}
                            </ScrollView>
                        </View>
                    )}
                />
            </Animated.View>
        </View>
    );
}

// ── Icons ──

const HomeIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <Path d="M9 22V12h6v10" />
    </Svg>
);

const RupeeIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3c3.866 0 7-3.134 7-7s-3.134-7-7-7" />
    </Svg>
);

const BuildingIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <Path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01M8 18h.01M16 18h.01" />
    </Svg>
);

const CompassIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="12" cy="12" r="10" />
        <Path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
    </Svg>
);

const BedIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
    </Svg>
);

const BathIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M2 13v2a7 7 0 0 0 7 7h6a7 7 0 0 0 7-7v-2M1 11h22a1 1 0 0 1 1 1v1H0v-1a1 1 0 0 1 1-1ZM5 22l-1 2M19 22l1 2M4 11V4a3 3 0 0 1 3-3h3M12 1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H8V3a2 2 0 0 1 2-2h2Z" />
    </Svg>
);

const AreaIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
    </Svg>
);
