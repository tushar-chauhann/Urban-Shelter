import React from "react";
import { TouchableOpacity, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite, selectSavedProperties } from "../../../store/slices/savedSlice";
import * as Haptics from "expo-haptics";
import useResponsiveScale from "../../../hooks/useResponsiveScale";

export default function FavoriteToggle({ property, size = 20, containerStyle }) {
    const { scale } = useResponsiveScale();
    const dispatch = useDispatch();
    const savedProperties = useSelector(selectSavedProperties);
    const isSaved = savedProperties.some(p => p.id === property.id);

    const [scaleAnim] = React.useState(new Animated.Value(1));

    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

        // Simple pop animation
        Animated.sequence([
            Animated.timing(scaleAnim, { toValue: 1.2, duration: 100, useNativeDriver: true }),
            Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true })
        ]).start();

        dispatch(toggleFavorite(property));
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            activeOpacity={0.7}
            style={[
                {
                    backgroundColor: 'rgba(255,255,255,0.85)',
                    padding: scale(6),
                    borderRadius: scale(20),
                },
                containerStyle
            ]}
        >
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Ionicons
                    name={isSaved ? "heart" : "heart-outline"}
                    size={scale(size)}
                    color={isSaved ? "#ef4444" : "#000"}
                />
            </Animated.View>
        </TouchableOpacity>
    );
}
