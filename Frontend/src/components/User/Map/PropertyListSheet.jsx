import React, { useRef, useEffect, useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Animated,
    PanResponder,
    Dimensions,
    FlatList,
    StyleSheet
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { useContext } from "react";
import MapPropertyCard from "./MapPropertyCard";
import SortByPopup from "../Sort/SortByPopup";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

const SHEET_STATE = {
    COLLAPSED: "collapsed",
    MID: "mid",
    EXPANDED: "expanded",
};

export default function PropertyListSheet({
    visible,
    properties = [],
    onPropertyPress,
    theme,
    tabBarHeight = 80,
    navbarBottom = 0,
    onFilterPress,
    onSavePress,
}) {
    const { scale, verticalScale } = useResponsiveScale();
    const { isDarkMode } = useContext(ThemeContext);

    const [sortVisible, setSortVisible] = useState(false);
    const [selectedSort, setSelectedSort] = useState("recommended");
    const [sortAnchor, setSortAnchor] = useState({ x: 0, y: 0 });
    const sortBtnRef = useRef(null);

    // ── Snap values kept in refs so panResponder always reads the latest ──
    const snapRef = useRef({ top: 0, mid: 0, collapsed: 0 });

    const availableHeight = SCREEN_HEIGHT - tabBarHeight;
    const peekHeight = scale(72);

    // Keep snap ref up-to-date on every render
    snapRef.current = {
        top: navbarBottom,                       // sheet aligns with navbar border
        mid: availableHeight * 0.4,              // half-screen
        collapsed: availableHeight - peekHeight, // peeking above tab bar
    };

    const translateY = useRef(new Animated.Value(availableHeight)).current;
    const [sheetState, setSheetState] = useState(SHEET_STATE.COLLAPSED);

    // Show / hide animation
    useEffect(() => {
        if (visible) {
            Animated.spring(translateY, {
                toValue: snapRef.current.collapsed,
                useNativeDriver: true,
                tension: 40,
                friction: 8,
            }).start(() => setSheetState(SHEET_STATE.COLLAPSED));
        } else {
            Animated.timing(translateY, {
                toValue: availableHeight,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    // Snap helper — always uses latest snapRef values
    const snapTo = (dest, state) => {
        Animated.spring(translateY, {
            toValue: dest,
            useNativeDriver: true,
            tension: 40,
            friction: 8,
        }).start(() => setSheetState(state));
    };

    // panResponder reads from snapRef.current so it's always up-to-date
    const panResponder = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (_, gs) =>
                Math.abs(gs.dy) > Math.abs(gs.dx) && Math.abs(gs.dy) > 5,
            onPanResponderGrant: () => {
                translateY.setOffset(translateY._value);
                translateY.setValue(0);
            },
            onPanResponderMove: (_, gs) => {
                // Clamp so sheet never goes above the navbar border
                const clampedMin = snapRef.current.top - translateY._offset;
                translateY.setValue(Math.max(clampedMin, gs.dy));
            },
            onPanResponderRelease: (_, gs) => {
                translateY.flattenOffset();
                const pos = translateY._value;
                const { top, mid, collapsed } = snapRef.current;

                if (gs.vy < -0.4) {
                    if (pos > mid) { snapTo(mid, SHEET_STATE.MID); }
                    else { snapTo(top, SHEET_STATE.EXPANDED); }
                } else if (gs.vy > 0.4) {
                    if (pos < mid) { snapTo(mid, SHEET_STATE.MID); }
                    else { snapTo(collapsed, SHEET_STATE.COLLAPSED); }
                } else {
                    const nearest = [
                        { d: Math.abs(pos - top), dest: top, state: SHEET_STATE.EXPANDED },
                        { d: Math.abs(pos - mid), dest: mid, state: SHEET_STATE.MID },
                        { d: Math.abs(pos - collapsed), dest: collapsed, state: SHEET_STATE.COLLAPSED },
                    ].reduce((a, b) => a.d < b.d ? a : b);
                    snapTo(nearest.dest, nearest.state);
                }
            },
        })
    ).current;

    const collapse = () => snapTo(snapRef.current.collapsed, SHEET_STATE.COLLAPSED);

    if (!visible) return null;

    const isExpanded = sheetState === SHEET_STATE.EXPANDED;
    const isMid = sheetState === SHEET_STATE.MID;
    const isCollapsed = sheetState === SHEET_STATE.COLLAPSED;

    return (
        <Animated.View
            style={[
                styles.sheet,
                {
                    bottom: tabBarHeight,
                    backgroundColor: theme.background,
                    transform: [{ translateY }],
                    // Smoothly transition corners to square as we hit SNAP_TOP
                    borderTopLeftRadius: translateY.interpolate({
                        inputRange: [navbarBottom, navbarBottom + scale(40)],
                        outputRange: [0, scale(32)],
                        extrapolate: "clamp",
                    }),
                    borderTopRightRadius: translateY.interpolate({
                        inputRange: [navbarBottom, navbarBottom + scale(40)],
                        outputRange: [0, scale(32)],
                        extrapolate: "clamp",
                    }),
                    // borderTopWidth cannot be native-animated — use state instead
                    borderTopWidth: isExpanded ? 1 : 0,
                    borderTopColor: theme.border,
                }
            ]}
        >
            {/* ── Drag Handle ── */}
            <View {...panResponder.panHandlers} style={styles.handleArea}>
                <View style={[styles.handle, { backgroundColor: isDarkMode ? "#333333" : "#d1d5db" }]} />
            </View>

            {/* ── Header (switches per state) ── */}
            <View style={[styles.header, { borderBottomColor: isExpanded ? theme.border : 'transparent' }]}>
                {isExpanded ? (
                    // EXPANDED → N PROPERTIES + Sort / Filter / Save
                    <View style={tw`flex-1 flex-row items-center justify-between`}>
                        <Text style={styles.countTextSmall}>{properties.length} PROPERTIES</Text>
                        <View style={tw`flex-row gap-2`}>
                            {/* SORT button */}
                            <TouchableOpacity
                                ref={sortBtnRef}
                                style={[styles.actionBtn, { backgroundColor: isDarkMode ? "#111111" : "#fff", borderColor: isDarkMode ? "#2A2A2A" : "#e5e7eb" }]}
                                onPress={() => {
                                    sortBtnRef.current?.measure((fx, fy, width, height, px, py) => {
                                        setSortAnchor({ x: px, y: py + height + 4 });
                                        setSortVisible(true);
                                    });
                                }}
                            >
                                <Text style={[styles.actionText, { color: theme.text }]}>SORT</Text>
                                <Ionicons name="chevron-down" size={scale(10)} color={isDarkMode ? "#8A8A8E" : "#9ca3af"} />
                            </TouchableOpacity>
                            {/* FILTER button */}
                            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: isDarkMode ? "#111111" : "#fff", borderColor: isDarkMode ? "#2A2A2A" : "#e5e7eb" }]} onPress={onFilterPress}>
                                <Text style={[styles.actionText, { color: theme.text }]}>FILTER</Text>
                                <Ionicons name="options-outline" size={scale(11)} color={isDarkMode ? "#8A8A8E" : "#9ca3af"} />
                            </TouchableOpacity>
                            {/* SAVE button */}
                            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: isDarkMode ? "#111111" : "#fff", borderColor: isDarkMode ? "#2A2A2A" : "#e5e7eb" }]} onPress={onSavePress}>
                                <Text style={[styles.actionText, { color: theme.text }]}>SAVE</Text>
                                <Ionicons name="heart-outline" size={scale(11)} color={isDarkMode ? "#8A8A8E" : "#9ca3af"} />
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : isMid ? (
                    // MID → N Listings + Collapse
                    <View style={tw`flex-1 flex-row items-center justify-between`}>
                        <View {...panResponder.panHandlers} style={tw`flex-1`}>
                            <Text style={[styles.listingsTitle, { color: theme.text }]}>{properties.length} Listings</Text>
                        </View>
                        <TouchableOpacity
                            onPress={collapse}
                            style={[tw`flex-row items-center px-4 py-2 rounded-full`, { backgroundColor: isDarkMode ? "#111111" : "#f9fafb" }]}
                        >
                            <Text style={styles.collapseText}>COLLAPSE</Text>
                            <Ionicons name="chevron-down" size={scale(12)} color={theme.subtext} style={{ marginLeft: 4 }} />
                        </TouchableOpacity>
                    </View>
                ) : (
                    // COLLAPSED → centered minimal label
                    <View {...panResponder.panHandlers} style={tw`flex-1 items-center justify-center`}>
                        <Text style={styles.countTextSmall}>{properties.length} PROPERTIES</Text>
                    </View>
                )}
            </View>

            {/* ── Property Grid ── */}
            <FlatList
                data={properties}
                numColumns={2}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: scale(15), paddingBottom: verticalScale(200) }}
                columnWrapperStyle={tw`justify-between mb-4`}
                showsVerticalScrollIndicator={false}
                scrollEnabled={isExpanded || isMid}
                renderItem={({ item }) => (
                    <MapPropertyCard
                        property={item}
                        onPressThumbnail={() => onPropertyPress?.(item)}
                        onPressDetails={() => onPropertyPress?.(item)}
                    />
                )}
            />
            {/* ── Sort By Popup ── */}
            <SortByPopup
                visible={sortVisible}
                anchorPosition={sortAnchor}
                selectedSort={selectedSort}
                onSelect={(id) => setSelectedSort(id)}
                onClose={() => setSortVisible(false)}
            />
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    sheet: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        // bottom is set inline = tabBarHeight so sheet cannot cover the nav bar
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -6 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 8,
    },
    handleArea: {
        width: "100%",
        paddingTop: 10,
        paddingBottom: 6,
        alignItems: "center",
    },
    handle: {
        width: 40,
        height: 5,
        borderRadius: 2.5,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingBottom: 14,
        paddingTop: 2,
        borderBottomWidth: 1,
    },
    countTextSmall: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#9ca3af',
        letterSpacing: 2,
        textTransform: 'uppercase',
        fontFamily: FONTS.bold,
    },
    listingsTitle: {
        fontSize: 22,
        fontFamily: FONTS.serif,
        color: "#111111", // Fallback for light, we'll apply theme.text inline in a moment
    },
    collapseText: {
        fontSize: 10,
        fontFamily: FONTS.bold,
        color: '#555555',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    actionBtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 2,
        paddingHorizontal: 10,
        paddingVertical: 7,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        backgroundColor: '#fff',
    },
    actionText: {
        fontSize: 8,
        fontWeight: 'bold',
        color: '#000',
        letterSpacing: 0.5,
    },
});
