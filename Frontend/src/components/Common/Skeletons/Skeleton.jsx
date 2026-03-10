import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet } from "react-native";

import { ThemeContext } from "../../../context/ThemeContext";
import { useContext } from "react";

export default function Skeleton({ width, height, style, borderRadius = 4 }) {
    const opacity = useRef(new Animated.Value(0.3)).current;
    const { isDarkMode } = useContext(ThemeContext);

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(opacity, {
                    toValue: 0.7,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0.3,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [opacity]);

    return (
        <Animated.View
            style={[
                styles.skeleton,
                {
                    width,
                    height,
                    borderRadius,
                    opacity,
                    backgroundColor: isDarkMode ? "#2A2A2A" : "#E1E9EE",
                },
                style,
            ]}
        />
    );
}

const styles = StyleSheet.create({
    skeleton: {
        // base style
    },
});
