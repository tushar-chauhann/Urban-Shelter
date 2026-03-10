import { useState, useRef, useCallback, useMemo } from "react";
import { Animated, Dimensions } from "react-native";
import { useSelector, shallowEqual } from "react-redux";
import { selectRelatedReels } from "../store/slices/propertySlice";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export const usePropertyReel = (property) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [detailsVisible, setDetailsVisible] = useState(false);
    const [detailProperty, setDetailProperty] = useState(null);
    const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

    // Build reel data from the current property + related
    const relatedReelsSelector = useMemo(
        () => selectRelatedReels(property?.id, property?.category),
        [property?.id, property?.category]
    );
    const relatedProperties = useSelector(relatedReelsSelector, shallowEqual);

    const reelData = useMemo(() => {
        if (!property) return [];
        const currentVideos = (property.videos || []).map((v, i) => ({
            id: `current-${property.id}-${i}`,
            videoUri: v,
            property,
        }));
        const relatedVideos = (relatedProperties || []).flatMap(rp =>
            (rp.videos || []).map((v, i) => ({
                id: `related-${rp.id}-${i}`,
                videoUri: v,
                property: rp,
            }))
        );
        return [...currentVideos, ...relatedVideos];
    }, [property, relatedProperties]);

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 80,
    }).current;

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems?.length > 0) {
            setActiveIndex(viewableItems[0].index);
        }
    }).current;

    const openDetails = useCallback((prop) => {
        setDetailProperty(prop);
        setDetailsVisible(true);
        Animated.spring(slideAnim, {
            toValue: 0,
            useNativeDriver: true,
            damping: 20,
            mass: 1,
            stiffness: 100,
        }).start();
    }, [slideAnim]);

    const closeDetails = useCallback(() => {
        Animated.timing(slideAnim, {
            toValue: SCREEN_HEIGHT,
            duration: 250,
            useNativeDriver: true,
        }).start(() => setDetailsVisible(false));
    }, [slideAnim]);

    return {
        activeIndex,
        setActiveIndex,
        detailsVisible,
        detailProperty,
        slideAnim,
        reelData,
        viewabilityConfig,
        onViewableItemsChanged,
        openDetails,
        closeDetails
    };
};
