import React, { useState, useContext, useEffect } from "react";
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    FlatList,
    Dimensions,
    BackHandler,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Circle } from "react-native-svg";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// ── Icons ──

const BackIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M19 12H5M11 18l-6-6 6-6" />
    </Svg>
);

const HeartIcon = ({ size, color, filled }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"}>
        <Path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const BedIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M2 4v16" />
        <Path d="M2 8h18a2 2 0 0 1 2 2v10" />
        <Path d="M2 17h20" />
        <Path d="M6 8v9" />
    </Svg>
);

const BathIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Tub body */}
        <Path d="M2 13v2a7 7 0 0 0 7 7h6a7 7 0 0 0 7-7v-2" />
        {/* Rim */}
        <Path d="M1 11h22a1 1 0 0 1 1 1v1H0v-1a1 1 0 0 1 1-1Z" />
        {/* Feet */}
        <Path d="M5 22l-1 2M19 22l1 2" />
        {/* Shower pipe */}
        <Path d="M4 11V4a3 3 0 0 1 3-3h3" />
        {/* Shower head */}
        <Path d="M12 1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H8V3a2 2 0 0 1 2-2h2Z" />
    </Svg>
);

const AreaIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <Path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <Path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <Path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    </Svg>
);

const ChatIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
    </Svg>
);

const PhoneIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </Svg>
);

const VerifiedIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <Path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
    </Svg>
);

const StarIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <Path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </Svg>
);

export default function PropertyStandardDetails({ property, onBack }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale, containerStyle, isTablet } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const [isFavorite, setIsFavorite] = useState(false);
    const [activeImage, setActiveImage] = useState(0);

    // ── Hardware back button ──
    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (onBack) { onBack(); return true; }
            return false;
        });
        return () => sub.remove();
    }, [onBack]);

    const {
        title = "2BHK MODERN APARTMENT",
        price = "₹ 2.5 Cr",
        location = "MAROL NAKA, MUMBAI",
        beds = 2,
        baths = 2,
        area = 1200,
        image = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        description = "Experience luxury living in this stunning 3-bedroom apartment. Located in the heart of Worli, Mumbai, this property offers modern amenities, spacious interiors, and breathtaking views.",
        videos = []
    } = property || {};

    const images = [image, image, image, image]; // Placeholder for carousel

    const amenities = [
        { name: "Gym", icon: "dumbbell" },
        { name: "Parking", icon: "car" },
        { name: "Security", icon: "shield" },
        { name: "Power Backup", icon: "bolt" },
    ];

    const proximity = [
        "0.4 km to Worli Sea Link",
        "1.2 km to nearest metro station",
        "2.5 km to airport",
    ];

    const similarHomes = [
        { id: '1', title: '3BHK Sea View Apartment', price: '₹ 4.2 Cr', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80' },
        { id: '2', title: '4BHK Luxury Penthouse', price: '₹ 8.5 Cr', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80' },
    ];

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} translucent />

            {/* Sticky Header Row */}
            <View
                style={{
                    paddingTop: insets.top + verticalScale(10),
                    backgroundColor: theme.background,
                    zIndex: 10,
                    borderBottomWidth: 1,
                    borderBottomColor: theme.border,
                    alignItems: 'center'
                }}
            >
                <View
                    style={[{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingHorizontal: scale(20),
                        paddingBottom: verticalScale(10),
                    }, containerStyle]}
                >
                    <TouchableOpacity
                        onPress={onBack}
                        style={{ width: scale(40), height: scale(40), borderRadius: scale(20), backgroundColor: theme.background, borderWidth: 1, borderColor: theme.border, alignItems: 'center', justifyContent: 'center' }}
                    >
                        <BackIcon size={scale(20)} color={theme.text} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => setIsFavorite(!isFavorite)}
                        style={{ width: scale(40), height: scale(40), borderRadius: scale(20), backgroundColor: theme.background, borderWidth: 1, borderColor: theme.border, alignItems: 'center', justifyContent: 'center' }}
                    >
                        <HeartIcon size={scale(20)} color={isFavorite ? "#ef4444" : theme.text} filled={isFavorite} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: verticalScale(120), alignItems: 'center' }}>
                <View style={containerStyle}>

                    {/* Header Image Carousel */}
                    <View style={{ height: verticalScale(250), backgroundColor: theme.border }}>
                        <FlatList
                            data={images}
                            horizontal
                            pagingEnabled
                            showsHorizontalScrollIndicator={false}
                            onScroll={(e) => {
                                const offset = e.nativeEvent.contentOffset.x;
                                setActiveImage(Math.round(offset / SCREEN_WIDTH));
                            }}
                            renderItem={({ item }) => (
                                <View style={{ width: SCREEN_WIDTH, height: verticalScale(250) }}>
                                    <Image source={{ uri: item }} style={tw`w-full h-full`} resizeMode="cover" />
                                    <View style={[tw`absolute inset-0 items-center justify-center`, { backgroundColor: isDarkMode ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.1)' }]}>
                                        <View style={{ width: scale(64), height: scale(64), borderRadius: scale(32), backgroundColor: isDarkMode ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.8)', alignItems: 'center', justifyContent: 'center' }}>
                                            <View style={{ marginLeft: scale(4), borderTopWidth: scale(10), borderTopColor: 'transparent', borderBottomWidth: scale(10), borderBottomColor: 'transparent', borderLeftWidth: scale(15), borderLeftColor: '#111111' }} />
                                        </View>
                                    </View>
                                </View>
                            )}
                            keyExtractor={(_, i) => i.toString()}
                        />


                        <View style={tw`absolute bottom-4 left-0 right-0 flex-row justify-center gap-2`}>
                            {images.map((_, i) => (
                                <View key={i} style={{ width: scale(6), height: scale(6), borderRadius: scale(3), backgroundColor: activeImage === i ? '#fff' : 'rgba(255,255,255,0.5)' }} />
                            ))}
                        </View>
                    </View>

                    <View style={{ padding: scale(24) }}>
                        <Text style={{ fontSize: scale(36), fontFamily: FONTS.medium, color: theme.text, letterSpacing: -0.5 }}>{price}</Text>
                        <View style={[tw`self-start px-4 py-1.5 rounded-full mt-2`, { backgroundColor: theme.text }]}>
                            <Text style={{ fontSize: scale(10), fontFamily: FONTS.bold, color: theme.background, textTransform: 'uppercase', letterSpacing: 0.5 }}>For Sale</Text>
                        </View>

                        <Text style={{ fontSize: scale(20), fontFamily: FONTS.medium, color: theme.text, marginTop: verticalScale(16) }}>{title}</Text>
                        <Text style={{ fontSize: scale(14), fontFamily: FONTS.regular, color: theme.subtext, marginTop: verticalScale(4) }}>{location}</Text>

                        <View style={tw`flex-row gap-8 mt-4`}>
                            <View style={tw`flex-row items-center gap-2`}>
                                <BedIcon size={scale(20)} color={theme.text} />
                                <Text style={{ fontSize: scale(13), fontFamily: FONTS.medium, color: theme.text }}>{beds} Beds</Text>
                            </View>
                            <View style={tw`flex-row items-center gap-2`}>
                                <BathIcon size={scale(20)} color={theme.text} />
                                <Text style={{ fontSize: scale(13), fontFamily: FONTS.medium, color: theme.text }}>{baths} Baths</Text>
                            </View>
                            <View style={tw`flex-row items-center gap-2`}>
                                <AreaIcon size={scale(20)} color={theme.text} />
                                <Text style={{ fontSize: scale(13), fontFamily: FONTS.medium, color: theme.text }}>{area} sqft</Text>
                            </View>
                        </View>

                        {/* Feature Chips */}
                        <View style={tw`flex-row flex-wrap gap-2 mt-4`}>
                            {["Sea view", "High-rise", "Gated society"].map(chip => (
                                <View key={chip} style={[tw`px-4 py-2 rounded-xl border`, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#f9fafb', borderColor: theme.border }]}>
                                    <Text style={{ fontSize: scale(11), fontFamily: FONTS.medium, color: theme.text }}>{chip}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Primary Actions */}
                        <View style={tw`flex-row gap-3 mt-6`}>
                            <TouchableOpacity style={[tw`flex-1 items-center justify-center py-4 rounded-xl`, { backgroundColor: theme.text }]}>
                                <Text style={{ color: theme.background, fontSize: scale(13), fontFamily: FONTS.medium }}>Contact</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[tw`flex-1 items-center justify-center py-4 rounded-xl border`, { backgroundColor: theme.background, borderColor: theme.border }]}>
                                <Text style={{ color: theme.text, fontSize: scale(13), fontFamily: FONTS.medium }}>Schedule visit</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Overview */}
                        <View style={tw`mt-6`}>
                            <Text style={{ fontSize: scale(16), fontFamily: FONTS.medium, color: theme.text, marginBottom: verticalScale(8) }}>Overview</Text>
                            <Text style={{ fontSize: scale(13), fontFamily: FONTS.regular, color: theme.subtext, lineHeight: scale(20) }}>
                                Contemporary {beds}BHK apartment with modern amenities and excellent connectivity. This property offers a perfect blend of luxury and comfort, featuring spacious living areas and premium finishes.
                            </Text>
                        </View>

                        {/* Highlights */}
                        <View style={tw`mt-6`}>
                            <Text style={{ fontSize: scale(16), fontFamily: FONTS.medium, color: theme.text, marginBottom: verticalScale(12) }}>Highlights</Text>
                            {[
                                "Premium location with excellent connectivity",
                                "24/7 security with CCTV surveillance",
                                "Modern architecture and interior design",
                                "Ready to move in"
                            ].map((highlight, index) => (
                                <View key={index} style={tw`flex-row items-start mb-2`}>
                                    <Text style={{ fontSize: scale(13), color: theme.subtext, marginRight: 8, marginTop: -2 }}>•</Text>
                                    <Text style={{ fontSize: scale(13), fontFamily: FONTS.regular, color: theme.subtext, flex: 1 }}>{highlight}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Amenities Grid */}
                        <View style={tw`mt-8`}>
                            <Text style={{ fontSize: scale(16), fontFamily: FONTS.medium, color: theme.text, marginBottom: verticalScale(16) }}>Amenities</Text>
                            <View style={tw`flex-row flex-wrap gap-3`}>
                                {amenities.map(item => (
                                    <View
                                        key={item.name}
                                        style={{
                                            width: (SCREEN_WIDTH - scale(48) - scale(24)) / 3,
                                            height: scale(80),
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            borderRadius: scale(16),
                                            backgroundColor: theme.background,
                                            borderWidth: 1,
                                            borderColor: theme.border
                                        }}
                                    >
                                        <View style={{ width: scale(40), height: scale(40), borderRadius: scale(20), backgroundColor: theme.border, marginBottom: verticalScale(8), alignItems: 'center', justifyContent: 'center' }} />
                                        <Text style={{ fontSize: scale(10), fontFamily: FONTS.medium, color: theme.text }}>{item.name}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Location & Map */}
                        <View style={tw`mt-8`}>
                            <Text style={{ fontSize: scale(16), fontFamily: FONTS.medium, color: theme.text, marginBottom: verticalScale(16) }}>Location</Text>
                            <View style={[tw`w-full h-48 rounded-2xl items-center justify-center border`, { backgroundColor: theme.background, borderColor: theme.border, overflow: 'hidden' }]}>
                                <Text style={{ fontSize: scale(14), fontFamily: FONTS.medium, color: theme.subtext }}>Map view</Text>
                            </View>

                            <View style={tw`mt-6`}>
                                {proximity.map((text, i) => (
                                    <View key={i} style={tw`flex-row gap-3 mb-2`}>
                                        <Text style={{ flex: 1, fontSize: scale(13), fontFamily: FONTS.medium, color: theme.subtext }}>• {text}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Agent Section */}
                        <View style={tw`mt-8`}>
                            <Text style={{ fontSize: scale(16), fontFamily: FONTS.medium, color: theme.text, marginBottom: verticalScale(16) }}>Agent</Text>
                            <View style={[tw`p-5 rounded-2xl border`, { backgroundColor: theme.background, borderColor: theme.border }]}>
                                <View style={tw`flex-row items-center`}>
                                    <Image source={{ uri: "https://randomuser.me/api/portraits/women/32.jpg" }} style={{ width: scale(56), height: scale(56), borderRadius: scale(28) }} />
                                    <View style={tw`ml-4 flex-1`}>
                                        <View style={tw`flex-row items-center gap-2`}>
                                            <Text style={{ fontSize: scale(16), fontFamily: FONTS.medium, color: theme.text }}>Anjali Mehta</Text>
                                            <View style={[tw`flex-row items-center px-2 py-0.5 rounded-full`, { backgroundColor: theme.text }]}>
                                                <Text style={{ fontSize: scale(7), fontFamily: FONTS.medium, color: theme.background }}>Verified</Text>
                                            </View>
                                        </View>
                                        <View style={tw`flex-row items-center gap-1 mt-1`}>
                                            <StarIcon size={scale(12)} color="#fbbf24" />
                                            <Text style={{ fontSize: scale(12), fontFamily: FONTS.medium, color: theme.text }}>4.7</Text>
                                        </View>
                                    </View>
                                </View>

                                <View style={tw`flex-row gap-3 mt-6`}>
                                    <TouchableOpacity style={[tw`flex-1 py-3 rounded-xl border flex-row items-center justify-center gap-2`, { backgroundColor: theme.background, borderColor: theme.border }]}>
                                        <ChatIcon size={scale(16)} color={theme.text} />
                                        <Text style={{ fontSize: scale(13), fontFamily: FONTS.medium, color: theme.text }}>Message</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={[tw`flex-1 py-3 rounded-xl flex-row items-center justify-center gap-2`, { backgroundColor: theme.text }]}>
                                        <PhoneIcon size={scale(16)} color={theme.background} />
                                        <Text style={{ fontSize: scale(13), fontFamily: FONTS.medium, color: theme.background }}>Call</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>

                        {/* Similar Homes */}
                        <View style={tw`mt-8`}>
                            <Text style={{ fontSize: scale(16), fontFamily: FONTS.medium, color: theme.text, marginBottom: verticalScale(16) }}>Similar homes</Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: scale(16), paddingRight: scale(20) }}>
                                {similarHomes.map(home => (
                                    <View
                                        key={home.id}
                                        style={[
                                            tw`p-3 rounded-2xl border`,
                                            { width: scale(180), backgroundColor: theme.background, borderColor: theme.border }
                                        ]}
                                    >
                                        <Image
                                            source={{ uri: home.image }}
                                            style={{ width: '100%', height: verticalScale(110), borderRadius: scale(12) }}
                                            resizeMode="cover"
                                        />
                                        <View style={tw`mt-3`}>
                                            <Text style={{ fontSize: scale(13), fontFamily: FONTS.medium, color: theme.text }}>{home.price}</Text>
                                            <Text style={{ fontSize: scale(11), fontFamily: FONTS.medium, color: theme.subtext, marginTop: verticalScale(2) }} numberOfLines={1}>{home.title}</Text>
                                        </View>
                                    </View>
                                ))}
                            </ScrollView>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Sticky Footer */}
            <View
                style={[
                    tw`absolute bottom-1 left-0 right-0 border-t`,
                    { backgroundColor: theme.background, borderColor: theme.border, alignItems: 'center' }
                ]}
            >
                <View style={[{ paddingHorizontal: scale(20), paddingTop: scale(12), paddingBottom: Math.max(insets.bottom, verticalScale(20)) }, containerStyle]}>
                    <TouchableOpacity style={[tw`w-full py-4.5 rounded-xl items-center justify-center`, { backgroundColor: theme.text }]}>
                        <Text style={{ color: theme.background, fontSize: scale(14), fontFamily: FONTS.bold, textTransform: 'uppercase', letterSpacing: 1 }}>Contact Agent</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}
