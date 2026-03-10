import { useState, useMemo } from "react";
import * as Haptics from "expo-haptics";

const CATEGORY_FILTERS = {
    buy: ["BEST MATCH", "VIDEO ONLY", "NEW", "PRICE ↓"],
    rent: ["LOWEST PRICE", "VIDEO ONLY", "NEW", "NEAR ME"],
    discover: ["TRENDING", "VIDEO ONLY", "NEW", "PREMIUM"],
};

export const useViewAllLogic = (section, category, navigate) => {
    const filters = CATEGORY_FILTERS[category] || CATEGORY_FILTERS.buy;
    const [activeFilter, setActiveFilter] = useState(filters[0]);
    const [wishlist, setWishlist] = useState({});

    const handleFilterPress = (filter) => {
        Haptics.selectionAsync();
        setActiveFilter(filter);
    };

    const toggleWishlist = (propertyId) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setWishlist((prev) => ({
            ...prev,
            [propertyId]: !prev[propertyId],
        }));
    };

    const handlePropertyPress = (property) => {
        navigate?.("propertyFullDetails", { property });
    };

    // Filtered and Sorted Data
    const filteredProperties = useMemo(() => {
        if (!section?.properties) return [];
        let items = [...section.properties];

        // Apply Filters
        if (activeFilter === "VIDEO ONLY") {
            items = items.filter(p => p.videos && p.videos.length > 0);
        } else if (activeFilter === "NEW") {
            items = items.filter(p => p.tag === "NEW");
        }

        // Apply Sorting
        const parsePrice = (priceStr) => {
            if (!priceStr) return 0;
            const match = priceStr.match(/[\d.]+/);
            return match ? parseFloat(match[0]) : 0;
        };

        if (activeFilter === "PRICE ↓") {
            items.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
        } else if (activeFilter === "PRICE ↑" || activeFilter === "LOWEST PRICE") {
            items.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
        }

        return items;
    }, [section.properties, activeFilter]);

    return {
        filters,
        activeFilter,
        wishlist,
        handleFilterPress,
        toggleWishlist,
        handlePropertyPress,
        filteredProperties
    };
};
