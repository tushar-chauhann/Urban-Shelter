import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    useWindowDimensions,
} from "react-native";
import tw from "twrnc";
import { FONTS } from "../Fonts";

export default function CustomAlert({
    visible = false,
    title = "Alert",
    message = "",
    buttonText = "OK",
    onClose,
    type = "error", // "error" | "success" | "warning"
}) {
    const { width } = useWindowDimensions();
    const scale = (size) => (width / 375) * size;

    const iconMap = {
        error: "!",
        success: "✓",
        warning: "!",
    };

    const colorMap = {
        error: "#EF4444",
        success: "#22C55E",
        warning: "#F59E0B",
    };

    const bgColorMap = {
        error: "#FEE2E2",
        success: "#DCFCE7",
        warning: "#FEF3C7",
    };

    return (
        <Modal
            transparent
            visible={visible}
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={[tw`flex-1 justify-center items-center`, { backgroundColor: "rgba(0,0,0,0.5)" }]}>
                <View
                    style={[
                        tw`bg-white items-center`,
                        {
                            width: scale(300),
                            borderRadius: scale(20),
                            paddingVertical: scale(28),
                            paddingHorizontal: scale(24),
                        },
                    ]}
                >
                    {/* Title */}
                    <Text
                        style={[
                            tw`text-[#1a1a1a] text-center`,
                            {
                                fontSize: scale(18),
                                fontFamily: FONTS.bold,
                                marginBottom: scale(8),
                            },
                        ]}
                    >
                        {title}
                    </Text>

                    {/* Message */}
                    <Text
                        style={[
                            tw`text-gray-500 text-center`,
                            {
                                fontSize: scale(13),
                                fontFamily: FONTS.regular,
                                lineHeight: scale(20),
                                marginBottom: scale(24),
                            },
                        ]}
                    >
                        {message}
                    </Text>

                    {/* Button */}
                    <TouchableOpacity
                        onPress={onClose}
                        activeOpacity={0.8}
                        style={[
                            tw`items-center justify-center`,
                            {
                                backgroundColor: "#1a1a1a",
                                borderRadius: scale(15),
                                paddingVertical: scale(13),
                                width: "100%",
                            },
                        ]}
                    >
                        <Text
                            style={{
                                fontSize: scale(14),
                                fontFamily: FONTS.semiBold,
                                color: "#ffffff",
                            }}
                        >
                            {buttonText}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}
