import React, { useState, useContext } from "react";
import { View, Text, StatusBar, Platform, ScrollView, FlatList, TouchableOpacity } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { FONTS } from "../../../components/Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { useSelector, useDispatch } from "react-redux";

// Saved Components
import SavedTabs from "../../../components/User/Saved/SavedTabs";
import SavedFilters from "../../../components/User/Saved/SavedFilters";
import MapViews from "../../../components/User/Saved/MapViews";
import SearchHistory from "../../../components/User/Saved/SearchHistory";
import ActivityLog from "../../../components/User/Saved/ActivityLog";
import SavedPropertyCard from "../../../components/User/Saved/SavedPropertyCard";
import CollectionEmptyState from "../../../components/User/Saved/CollectionEmptyState";
import SearchFilterScreen from "../../../components/User/Filter/SearchFilterScreen";
import { Ionicons } from "@expo/vector-icons";

// Redux Actions & Selectors
import {
    selectSavedProperties,
    selectSavedFilters,
    selectMapViews,
    selectSearchHistory,
    selectPings,
    selectCalls,
    removeFilter,
    removeMapView,
    removeHistoryItem,
    clearHistory,
    toggleFavorite,
    selectSavedStatus
} from "../../../store/slices/savedSlice";

export default function WishlistScreen({ navigate, onBack }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale, containerStyle } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const dispatch = useDispatch();

    const [activeTab, setActiveTab] = useState("SEARCHES");
    const [searchVisible, setSearchVisible] = useState(false);

    // Redux Data
    const savedProperties = useSelector(selectSavedProperties);
    const savedFilters = useSelector(selectSavedFilters);
    const mapViews = useSelector(selectMapViews);
    const searchHistory = useSelector(selectSearchHistory);
    const pings = useSelector(selectPings) || [];
    const calls = useSelector(selectCalls) || [];
    const status = useSelector(selectSavedStatus);

    const isSearchesEmpty = savedFilters.length === 0 && mapViews.length === 0 && searchHistory.length === 0;
    const isActivityEmpty = savedProperties.length === 0 && pings.length === 0 && calls.length === 0;

    const isLoading = status === "loading";

    const handleTabChange = (tab, wasActive) => {
        if (tab === "SEARCHES" && (wasActive || isSearchesEmpty)) {
            setSearchVisible(true);
        }
        setActiveTab(tab);
    };

    const renderSearchesContent = () => (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: Math.max(insets.bottom + verticalScale(16), verticalScale(100)) }}
        >
            {isLoading ? (
                <View style={tw`flex-1 justify-center items-center py-20`}>
                    <Text style={{ color: theme.subtext, fontFamily: FONTS.regular }}>Loading...</Text>
                </View>
            ) : isSearchesEmpty ? (
                <CollectionEmptyState theme={theme} />
            ) : (
                <>
                    <SavedFilters
                        filters={savedFilters}
                        onRemove={(id) => dispatch(removeFilter(id))}
                        theme={theme}
                    />

                    <MapViews
                        views={mapViews}
                        onRemove={(id) => dispatch(removeMapView(id))}
                        theme={theme}
                    />

                    <SearchHistory
                        history={searchHistory}
                        onRemove={(id) => dispatch(removeHistoryItem(id))}
                        onClearAll={() => dispatch(clearHistory())}
                        theme={theme}
                    />
                </>
            )}
        </ScrollView>
    );

    const renderActivityContent = () => (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: Math.max(insets.bottom + verticalScale(16), verticalScale(100)) }}
        >
            {isLoading ? (
                <View style={tw`flex-1 justify-center items-center py-20`}>
                    <Text style={{ color: theme.subtext, fontFamily: FONTS.regular }}>Loading...</Text>
                </View>
            ) : isActivityEmpty ? (
                <CollectionEmptyState theme={theme} />
            ) : (
                <ActivityLog
                    pings={pings}
                    calls={calls}
                    savedProperties={savedProperties}
                    theme={theme}
                />
            )}
        </ScrollView>
    );

    return (
        <SafeAreaView style={[tw`flex-1`, { backgroundColor: theme.background }]} edges={["top"]}>
            <StatusBar
                barStyle={isDarkMode ? "light-content" : "dark-content"}
                backgroundColor={theme.background}
                translucent={Platform.OS === "android"}
            />

            <View style={[{ flex: 1, paddingHorizontal: scale(24) }, containerStyle]}>
                {/* Header with Back Button if pushed from stack */}
                {onBack && (
                    <View style={{ paddingTop: verticalScale(10) }}>
                        <TouchableOpacity
                            onPress={onBack}
                            activeOpacity={0.7}
                            style={{ padding: scale(4), marginLeft: -scale(4) }}
                        >
                            <Ionicons name="arrow-back" size={scale(24)} color={theme.text} />
                        </TouchableOpacity>
                    </View>
                )}

                <View style={[tw`mb-10`, { marginTop: onBack ? verticalScale(16) : verticalScale(40) }]}>
                    <Text style={{
                        fontSize: scale(32),
                        fontFamily: FONTS.serif,
                        color: theme.text,
                        lineHeight: scale(36),
                        letterSpacing: -0.5,
                    }}>
                        Saved{"\n"}Collection
                    </Text>
                </View>

                {/* Tabs */}
                <SavedTabs
                    activeTab={activeTab}
                    onTabChange={handleTabChange}
                    theme={theme}
                />

                {/* Main Content */}
                <View style={tw`flex-1`}>
                    {activeTab === "SEARCHES" ? renderSearchesContent() : renderActivityContent()}
                </View>

                {/* Search Filter Overlay */}
                <SearchFilterScreen
                    visible={searchVisible}
                    onClose={() => setSearchVisible(false)}
                />
            </View>
        </SafeAreaView>
    );
}