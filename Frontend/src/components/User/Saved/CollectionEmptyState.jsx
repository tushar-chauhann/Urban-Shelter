import React from "react";
import { View, Text } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";

const DiamondHeart = ({ size, color, scale }) => (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        {/* Diamond Shape */}
        <Svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            style={{ transform: [{ rotate: '45deg' }], position: 'absolute' }}
        >
            <Rect
                x="20"
                y="20"
                width="60"
                height="60"
                stroke={color}
                strokeWidth="0.8"
                fill="none"
            />
        </Svg>
        {/* Heart Icon */}
        <Svg width={scale(18)} height={scale(18)} viewBox="0 0 24 24" fill="none">
            <Path
                d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                stroke={color}
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    </View>
);

export default function CollectionEmptyState({ theme }) {
    const { scale, verticalScale } = useResponsiveScale();

    return (
        <View style={tw`flex-1 justify-center items-center py-10`}>
            <DiamondHeart
                size={scale(120)}
                color={theme.border}
                scale={scale}
            />

            <View style={tw`items-center mt-8`}>
                <Text
                    style={{
                        fontSize: scale(22),
                        fontFamily: FONTS.serif,
                        color: theme.text,
                        marginBottom: verticalScale(12),
                        textAlign: 'center',
                    }}
                >
                    Collection Empty
                </Text>
                <Text
                    style={{
                        fontSize: scale(9),
                        fontFamily: FONTS.bold,
                        color: theme.subtext,
                        textAlign: 'center',
                        textTransform: 'uppercase',
                        letterSpacing: scale(1.5),
                        lineHeight: scale(14),
                        paddingHorizontal: scale(40),
                    }}
                >
                    Start curating your personal portfolio of exceptional properties.
                </Text>
            </View>
        </View>
    );
}
