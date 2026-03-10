import React, { useContext } from "react";
import { View, ScrollView } from "react-native";
import tw from "twrnc";
import Skeleton from "./Skeleton";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";

export default function HomeScreenSkeleton() {
    const { scale, verticalScale } = useResponsiveScale();
    const { theme } = useContext(ThemeContext);

    const renderCardSkeleton = () => (
        <View
            style={{
                width: scale(160),
                marginRight: scale(16),
            }}
        >
            {/* Thumbnail Placeholder - 9:16 aspect ratio */}
            <View
                style={{
                    width: "100%",
                    aspectRatio: 9 / 16,
                    borderRadius: scale(12),
                    overflow: "hidden",
                    marginBottom: verticalScale(12),
                    backgroundColor: theme.card,
                    borderWidth: 1,
                    borderColor: theme.border,
                }}
            >
                <Skeleton width="100%" height="100%" borderRadius={0} />
            </View>

            <View style={{ paddingHorizontal: scale(4) }}>
                {/* Price */}
                <Skeleton width={scale(100)} height={verticalScale(14)} style={{ marginBottom: verticalScale(6) }} />

                {/* Specs Row */}
                <View style={[tw`flex-row items-center`, { marginBottom: verticalScale(6), gap: scale(10) }]}>
                    <View style={tw`flex-row items-center`}>
                        <Skeleton width={scale(10)} height={scale(10)} borderRadius={scale(2)} />
                        <Skeleton width={scale(20)} height={verticalScale(8)} style={{ marginLeft: scale(3) }} />
                    </View>
                    <View style={tw`flex-row items-center`}>
                        <Skeleton width={scale(10)} height={scale(10)} borderRadius={scale(2)} />
                        <Skeleton width={scale(20)} height={verticalScale(8)} style={{ marginLeft: scale(3) }} />
                    </View>
                    <View style={tw`flex-row items-center`}>
                        <Skeleton width={scale(10)} height={scale(10)} borderRadius={scale(2)} />
                        <Skeleton width={scale(30)} height={verticalScale(8)} style={{ marginLeft: scale(3) }} />
                    </View>
                </View>

                {/* Title */}
                <Skeleton width={scale(140)} height={verticalScale(10)} style={{ marginBottom: verticalScale(2) }} />
                <Skeleton width={scale(100)} height={verticalScale(10)} style={{ marginBottom: verticalScale(2) }} />

                {/* Location */}
                <Skeleton width={scale(120)} height={verticalScale(9)} style={{ marginTop: verticalScale(4) }} />
            </View>
        </View>
    );

    const renderSectionSkeleton = () => (
        <View style={{ marginBottom: verticalScale(40) }}>
            {/* Section Header */}
            <View style={{ paddingHorizontal: scale(24), marginBottom: verticalScale(16) }}>
                <View style={tw`flex-row justify-between items-end`}>
                    <View>
                        <Skeleton width={scale(150)} height={verticalScale(24)} style={{ marginBottom: verticalScale(6) }} />
                        <View style={tw`flex-row items-center`}>
                            <Skeleton width={scale(80)} height={verticalScale(12)} />
                            <Skeleton width={scale(60)} height={verticalScale(10)} style={{ marginLeft: scale(8) }} />
                        </View>
                    </View>
                    <Skeleton width={scale(50)} height={verticalScale(14)} />
                </View>
            </View>

            {/* Cards ScrollView */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingLeft: scale(24), paddingRight: scale(8) }}
            >
                {/* Render 2 dummy cards */}
                {[1, 2].map((key) => (
                    <View key={key}>{renderCardSkeleton()}</View>
                ))}
            </ScrollView>
        </View>
    );

    return (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            {/* Content Sections */}
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: verticalScale(24) }}>
                {/* Render 3 dummy sections */}
                {[1, 2, 3].map((key) => (
                    <View key={key}>{renderSectionSkeleton()}</View>
                ))}
            </ScrollView>
        </View>
    );
}
