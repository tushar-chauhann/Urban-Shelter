import { useRef, useState, useEffect } from "react";
import { Animated, PanResponder } from "react-native";

export const usePropertyDetails = ({ property, onBack, SNAP_TOP, SNAP_PEEK, SCREEN_HEIGHT }) => {
    // SNAP_CLOSE: sheet is dragged down to where only the price tag is visible.
    // At this point (82% of screen), the sheet bottom edge is near the top of
    // the visible portion, so dismissing feels natural — like Instagram's share sheet.
    const SNAP_CLOSE = SCREEN_HEIGHT * 0.82;

    const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

    // Track the sheet's current resting position so drags always start from the
    // actual position rather than assuming SNAP_PEEK.
    const currentSnap = useRef(SNAP_PEEK);

    useEffect(() => {
        // Entrance animation — slides up to peek state
        Animated.spring(translateY, {
            toValue: SNAP_PEEK,
            useNativeDriver: true,
            damping: 20,
            stiffness: 90
        }).start();
    }, []);

    const panResponder = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (_, gestureState) => {
                // Only intercept clear vertical drags on the handle
                return Math.abs(gestureState.dy) > 8 && Math.abs(gestureState.dy) > Math.abs(gestureState.dx);
            },
            onPanResponderGrant: () => {
                // Lock the current animated value into the offset so gestureState.dy
                // always reflects movement relative to where the drag started.
                translateY.setOffset(currentSnap.current);
                translateY.setValue(0);
            },
            onPanResponderMove: (_, gestureState) => {
                // Allow free movement; clamp at SNAP_TOP ceiling
                const next = gestureState.dy;
                if (currentSnap.current + next < SNAP_TOP) {
                    translateY.setValue(SNAP_TOP - currentSnap.current);
                } else {
                    translateY.setValue(next);
                }
            },
            onPanResponderRelease: (_, gestureState) => {
                // Merge offset back into the value so we have one clean number
                translateY.flattenOffset();

                const projectedPosition = currentSnap.current + gestureState.dy;
                const velocity = gestureState.vy;

                if (gestureState.dy < -40 || velocity < -0.4) {
                    // ─── Swipe UP → Expand to full screen ───
                    currentSnap.current = SNAP_TOP;
                    Animated.spring(translateY, {
                        toValue: SNAP_TOP,
                        useNativeDriver: true,
                        damping: 18,
                        stiffness: 100,
                    }).start();
                } else if (projectedPosition > SNAP_CLOSE || velocity > 1.2) {
                    // ─── Dragged PAST close threshold → Dismiss ───
                    // Only fires when the user has dragged the sheet low enough
                    // that only the price would be peaking — matches Instagram UX.
                    Animated.timing(translateY, {
                        toValue: SCREEN_HEIGHT,
                        duration: 280,
                        useNativeDriver: true,
                    }).start(() => onBack());
                } else {
                    // ─── Drag was partial → Snap back to previous resting position ───
                    Animated.spring(translateY, {
                        toValue: currentSnap.current,
                        useNativeDriver: true,
                        damping: 20,
                        stiffness: 120,
                    }).start();
                }
            },
            onPanResponderTerminate: () => {
                // If touch is stolen, snap back cleanly
                translateY.flattenOffset();
                Animated.spring(translateY, {
                    toValue: currentSnap.current,
                    useNativeDriver: true,
                }).start();
            },
        })
    ).current;

    const [activeTab, setActiveTab] = useState("OVERVIEW");
    const [selectedBHK, setSelectedBHK] = useState(1);
    const [isRoomSizeExpanded, setIsRoomSizeExpanded] = useState(true);
    const [isPriceSummaryExpanded, setIsPriceSummaryExpanded] = useState(true);

    const propertyDetails = {
        title: "3BHK SEA VIEW APARTMENT",
        price: "₹ 4.2 Cr",
        location: "WORLI, MUMBAI",
        beds: 3,
        baths: 3,
        area: 2100,
        propertyType: "Apartment",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        description: "Experience luxury living in this stunning 3-bedroom apartment. Located in the heart of Worli, Mumbai, this property offers modern amenities, spacious interiors, and breathtaking views.",
        vastuCompliance: "85%",
        locationScore: "9.4",
        walkability: "8.7",
        amenities: ["Swimming Pool", "Gym", "Concierge", "Parking", "Sea View"],
        videos: [],
        ...property
    };

    return {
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
        currentSnap,
        expandToTop: () => {
            currentSnap.current = SNAP_TOP;
            Animated.spring(translateY, {
                toValue: SNAP_TOP,
                useNativeDriver: true,
                damping: 18,
                stiffness: 100,
            }).start();
        },
    };
};
