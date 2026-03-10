import React, { useState, useContext, useRef, useEffect } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    TextInput,
    KeyboardAvoidingView,
    Platform,
    Dimensions,
    StatusBar,
    Animated,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import SellerNavbar from "../Dashboard/SellerNavbar";

const { width } = Dimensions.get("window");

const MessageBubble = ({ text, time, isBot, theme, scale }) => (
    <View style={[
        tw`mb-4 max-w-[80%]`,
        isBot ? tw`self-start items-start` : tw`self-end items-end`
    ]}>
        <View style={[
            tw`px-4 py-3 rounded-2xl`,
            {
                backgroundColor: isBot ? theme.card : "#22C55E",
                borderBottomLeftRadius: isBot ? 4 : 20,
                borderBottomRightRadius: isBot ? 20 : 4,
                borderWidth: isBot ? 1 : 0,
                borderColor: theme.border
            }
        ]}>
            <Text style={{
                fontFamily: FONTS.regular,
                fontSize: scale(14),
                color: isBot ? theme.text : "#FFFFFF"
            }}>
                {text}
            </Text>
        </View>
        <Text style={{
            fontFamily: FONTS.medium,
            fontSize: scale(10),
            color: theme.subtext,
            marginTop: 4
        }}>
            {time}
        </Text>
    </View>
);

export default function LiveChat({ onMenuPress, onProfilePress }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const { theme, isDarkMode } = useContext(ThemeContext);
    const [message, setMessage] = useState("");
    const scrollViewRef = useRef();

    const initialMessages = [
        { id: 1, text: "Hi Jatin! 👋 How can I assist you with your listings today?", time: "12:45 PM", isBot: true },
        { id: 2, text: "I'm having trouble uploading 4K videos to my latest listing.", time: "12:46 PM", isBot: false },
        { id: 3, text: "I understand. Our 4K processing is currently under maintenance for the next hour. Would you like me to notify you when it's back up?", time: "12:46 PM", isBot: true },
    ];

    const quickActions = [
        "Listing Help",
        "Wallet Inquiry",
        "Report Bug",
        "Tier Question"
    ];

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={[tw`flex-1`, { backgroundColor: theme.background }]}
        >
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

            <View style={{ paddingTop: insets.top, backgroundColor: theme.background }}>
                <SellerNavbar
                    title="Live Support"
                    onMenuPress={onMenuPress}
                    onProfilePress={onProfilePress}
                    theme={theme}
                />
            </View>

            {/* Support Header Info */}
            <View style={[tw`px-5 py-3 border-b flex-row items-center justify-between`, { borderBottomColor: theme.border, backgroundColor: theme.card }]}>
                <View style={tw`flex-row items-center`}>
                    <View style={tw`w-2 h-2 rounded-full bg-green-500 mr-2`} />
                    <Text style={{ fontFamily: FONTS.medium, fontSize: scale(12), color: theme.text }}>Online</Text>
                </View>
                <Text style={{ fontFamily: FONTS.regular, fontSize: scale(11), color: theme.subtext }}>
                    Reply time: ~5 mins
                </Text>
            </View>

            <ScrollView
                ref={scrollViewRef}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
                onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: true })}
            >
                {initialMessages.map((msg) => (
                    <MessageBubble key={msg.id} {...msg} theme={theme} scale={scale} />
                ))}

                {/* Quick Actions */}
                <View style={tw`mt-4 flex-row flex-wrap`}>
                    {quickActions.map((action, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[tw`px-4 py-2 rounded-full border mr-2 mb-2`, { borderColor: theme.border, backgroundColor: theme.card }]}
                        >
                            <Text style={{ fontFamily: FONTS.medium, fontSize: scale(12), color: theme.text }}>{action}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            {/* Input Bar */}
            <View style={[
                tw`absolute bottom-0 left-0 right-0 px-5 pt-3 border-t`,
                {
                    paddingBottom: insets.bottom + scale(15),
                    backgroundColor: theme.background,
                    borderTopColor: theme.border
                }
            ]}>
                <View style={[
                    tw`flex-row items-center px-4 rounded-full border`,
                    { height: scale(54), backgroundColor: theme.card, borderColor: theme.border }
                ]}>
                    <TouchableOpacity style={tw`mr-3`}>
                        <Feather name="plus" size={scale(22)} color={theme.subtext} />
                    </TouchableOpacity>
                    <TextInput
                        placeholder="Type a message..."
                        placeholderTextColor={theme.subtext}
                        value={message}
                        onChangeText={setMessage}
                        style={{ flex: 1, fontFamily: FONTS.regular, fontSize: scale(14), color: theme.text, height: "100%" }}
                    />
                    <TouchableOpacity
                        disabled={!message.trim()}
                        style={[
                            tw`w-10 h-10 rounded-full items-center justify-center ml-2`,
                            { backgroundColor: message.trim() ? "#000000" : "rgba(34, 197, 94, 0.1)" }
                        ]}
                    >
                        <Ionicons
                            name="send"
                            size={scale(18)}
                            color={message.trim() ? "#FFFFFF" : theme.subtext}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}
