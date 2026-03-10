import { useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
    fetchSections,
    selectSections,
    selectLoading,
    selectActiveType,
} from "../store/slices/propertySlice";

export const useHomeLogic = (navigate) => {
    const dispatch = useDispatch();
    const sections = useSelector(selectSections);
    const loading = useSelector(selectLoading);
    const activeType = useSelector(selectActiveType);

    const [refreshing, setRefreshing] = useState(false);

    // Fetch properties on mount
    useEffect(() => {
        dispatch(fetchSections(activeType));
    }, [dispatch, activeType]);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        dispatch(fetchSections(activeType)).finally(() => {
            setRefreshing(false);
        });
    }, [dispatch, activeType]);

    const handleLocationPress = () => {
        // TODO: Open location picker
    };

    const handleSearchPress = () => {
        // TODO: Navigate to search screen
    };

    const handleTabChange = (tab) => {
        dispatch(fetchSections(tab.toLowerCase()));
    };

    // Navigation Handlers
    const handleThumbnailPress = useCallback((property) => {
        if (property.videos && property.videos.length > 0) {
            navigate?.("propertyDetail", { property });
        } else {
            navigate?.("propertyFullDetails", { property });
        }
    }, [navigate]);

    const handleDetailsPress = useCallback((property) => {
        navigate?.("propertyFullDetails", { property });
    }, [navigate]);

    const handleEnquire = useCallback((property) => {
        console.log("Enquire property:", property.id);
        // TODO: Open modal or navigate to chat
    }, []);

    const handleViewAll = (section) => {
        navigate?.("viewAll", { section, category: activeType });
    };

    // Calculate price range helper
    const getPriceRange = (properties) => {
        const prices = properties.map((p) => {
            const match = p.price.match(/[\d.]+/);
            return match ? parseFloat(match[0]) : 0;
        });
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        if (min === Infinity || max === -Infinity) return "Price on Request";
        return `₹${min}Cr - ₹${max}Cr`;
    };

    return {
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
    };
};
