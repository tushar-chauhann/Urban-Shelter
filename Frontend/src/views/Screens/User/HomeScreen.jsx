import React, { useRef, useContext, useState } from "react";
import {
    View,
    Text,
    StatusBar,
    Platform,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    FlatList,
    RefreshControl,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import tw from "twrnc";
import Navbar from "../../../components/User/Home/Navbar";
import PropertyCard from "../../../components/Common/Cards/PropertyCard";
import HomeScreenSkeleton from "../../../components/Common/Skeletons/HomeScreenSkeleton";
import { FONTS } from "../../../components/Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { useHomeLogic } from "../../../hooks/useHomeLogic";
import LocationPickerPopup from "../../../components/Common/Popups/LocationPickerPopup";
import SearchFilterScreen from "../../../components/User/Filter/SearchFilterScreen";


// ── Arrow icon for "View All" ──
const ArrowIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M5 12h14M12 5l7 7-7 7"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default function HomeScreen({ navigate }) {
    const { scale, verticalScale, containerStyle } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);

    const {
        sections,
        loading,
        refreshing,
        activeType,
        onRefresh,
        handleLocationPress,
        handleSearchPress,
        handleTabChange,
        handleThumbnailPress,
        handleDetailsPress,
        handleEnquire,
        handleViewAll,
        getPriceRange
    } = useHomeLogic(navigate);

    const [locationPopupVisible, setLocationPopupVisible] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState("mumbai");
    const [searchVisible, setSearchVisible] = useState(false);


    const renderSection = (section, index) => (
        <View
            key={index}
            style={[{ marginBottom: verticalScale(40) }, containerStyle]}
        >
            <View style={{ paddingHorizontal: scale(24), marginBottom: verticalScale(16) }}>
                <View style={tw`flex-row items-end justify-between`}>
                    <View style={{ flex: 1 }}>
                        <Text
                            style={{
                                fontSize: scale(18),
                                fontFamily: FONTS.serif,
                                color: theme.text,
                                marginBottom: verticalScale(6),
                                letterSpacing: scale(-0.5),
                            }}
                        >
                            {section.title}
                        </Text>

                        {/* Micro-statistics row */}
                        <View style={tw`flex-row items-center`}>
                            {/* Green exclusives badge */}
                            <View
                                style={{
                                    backgroundColor: "rgba(0, 168, 89, 0.05)",
                                    paddingHorizontal: scale(8),
                                    paddingVertical: verticalScale(2),
                                    borderWidth: 1,
                                    borderColor: "rgba(0, 168, 89, 0.2)",
                                    borderRadius: scale(25),
                                    marginRight: scale(8),
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: scale(7),
                                        fontFamily: FONTS.bold,
                                        color: "#00A859",
                                        letterSpacing: scale(1.5),
                                        textTransform: "uppercase",
                                    }}
                                >
                                    {section.count} EXCLUSIVES
                                </Text>
                            </View>

                            {/* Price range */}
                            <Text
                                style={{
                                    fontSize: scale(8),
                                    fontFamily: FONTS.bold,
                                    color: theme.subtext,
                                    letterSpacing: scale(1.2),
                                    textTransform: "uppercase",
                                }}
                            >
                                {section.priceRange}
                            </Text>
                        </View>
                    </View>

                    {/* View All Button — minimal & clean */}
                    <TouchableOpacity
                        onPress={() => handleViewAll(section)}
                        style={tw`flex-row items-center`}
                    >

                        <Text
                            style={{
                                fontSize: scale(9),
                                fontFamily: FONTS.bold,
                                color: theme.text,
                                letterSpacing: scale(1),
                                textTransform: "uppercase",
                                marginRight: scale(4),
                            }}
                        >
                            View All
                        </Text>
                        <ArrowIcon size={scale(12)} color={theme.text} />
                    </TouchableOpacity>
                </View>

                {/* Divider line */}
                <View
                    style={{
                        width: "100%",
                        height: 0.5,
                        backgroundColor: theme.border,
                        marginTop: verticalScale(10),
                    }}
                />
            </View>

            {/* Horizontal Scroll List */}
            <FlatList
                horizontal
                data={section.properties}
                keyExtractor={(item) => item.id}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: scale(24) }}
                ItemSeparatorComponent={() => <View style={{ width: scale(16) }} />}
                renderItem={({ item }) => (
                    <PropertyCard
                        property={item}
                        onPressThumbnail={handleThumbnailPress}
                        onPressDetails={handleDetailsPress}
                        onEnquire={handleEnquire}
                    />
                )}
            />
        </View >
    );

    const insets = useSafeAreaInsets();

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <StatusBar
                barStyle={isDarkMode ? "light-content" : "dark-content"}
                backgroundColor={theme.background}
                translucent={Platform.OS === "android"}
            />

            {/* Status Bar Spacer */}
            <View style={{ height: insets.top, backgroundColor: theme.background, zIndex: 10 }} />

            {/* Navbar - Sticky at top */}
            <View style={{ backgroundColor: theme.background, zIndex: 10 }}>
                <Navbar
                    activeTab={activeType.toUpperCase()}
                    onLocationPress={() => setLocationPopupVisible(true)}
                    onSearchPress={() => setSearchVisible(true)}
                    onTabChange={handleTabChange}
                />
            </View>

            {/* Location Picker Popup */}
            <LocationPickerPopup
                visible={locationPopupVisible}
                onClose={() => setLocationPopupVisible(false)}
                selectedLocation={selectedLocation}
                onSelectLocation={(id, label) => {
                    setSelectedLocation(id);
                    setLocationPopupVisible(false);
                }}
                onNotifyMe={(id, label) => {
                    // TODO: integrate notify me API
                    setLocationPopupVisible(false);
                }}
            />

            {/* Search & Filter Screen Overlay */}
            <SearchFilterScreen
                visible={searchVisible}
                onClose={() => setSearchVisible(false)}
                onFilterPress={() => {
                    // TODO: Open advanced filters
                    console.log("Open advanced filters");
                }}
            />

            {/* Scrollable Content */}
            {loading && !refreshing ? (
                <HomeScreenSkeleton />
            ) : (
                <ScrollView
                    style={tw`flex-1`}
                    contentContainerStyle={{
                        paddingTop: verticalScale(16),
                        paddingBottom: Math.max(insets.bottom + verticalScale(16), verticalScale(100)),
                        alignItems: 'center'
                    }}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            tintColor={theme.text}
                        />
                    }
                >
                    {sections.map(renderSection)}
                </ScrollView>
            )}
        </View>
    );
}