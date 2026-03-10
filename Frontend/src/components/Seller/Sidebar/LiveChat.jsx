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
import { useSafeAreaInsets, SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";
import { FONTS } from "../../Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import SellerNavbar from "../Dashboard/SellerNavbar";
import { getBotResponse } from "../../../services/chatServices";

const { width } = Dimensions.get("window");

const MessageBubble = ({ text, time, isBot, theme, scale }) => (
    <View style={[
        tw`mb-4`,
        { maxWidth: "85%" },
        isBot ? tw`self-start items-start` : tw`self-end items-end`
    ]}>
        <View style={[
            tw`px-4 py-3 rounded-2xl`,
            {
                backgroundColor: isBot ? theme.card : "#22C55E",
                borderBottomLeftRadius: isBot ? 4 : 20,
                borderBottomRightRadius: isBot ? 20 : 4,
                borderWidth: isBot ? 1 : 0,
                borderColor: theme.border,
                // Ensure no clipping
                overflow: 'visible'
            }
        ]}>
            <Text
                style={{
                    fontFamily: FONTS.regular,
                    fontSize: scale(14),
                    color: isBot ? theme.text : "#FFFFFF",
                    flexShrink: 1
                }}
            >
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
    const [isTyping, setIsTyping] = useState(false);
    const [userMessageCount, setUserMessageCount] = useState(0);
    const scrollViewRef = useRef();

    const [quickActions, setQuickActions] = useState([
        "Listing Help",
        "Wallet Inquiry",
        "Report Bug",
        "Tier Question"
    ]);

    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const timer = setTimeout(async () => {
            setIsTyping(true);
            const initialBotData = {
                text: "Hi Jatin! 👋 How can I assist you with your listings today?",
                followUps: ["Listing Help", "Wallet Inquiry", "Report Bug", "Tier Question"]
            };

            setTimeout(() => {
                const botMsg = {
                    id: Date.now(),
                    text: initialBotData.text,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isBot: true
                };
                setMessages([botMsg]);
                setQuickActions(initialBotData.followUps);
                setIsTyping(false);
            }, 1000);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    const handleSend = async (customMessage = null) => {
        const textToSend = customMessage || message;
        if (!textToSend.trim()) return;

        const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        // Add user message
        const userMsg = {
            id: Date.now(),
            text: textToSend,
            time: currentTime,
            isBot: false
        };

        setMessages(prev => [...prev, userMsg]);
        if (!customMessage) setMessage("");

        // Show typing indicator
        setIsTyping(true);

        try {
            const botData = await getBotResponse(textToSend);

            // Increment message count and check for specific 2nd response requirement
            const newCount = userMessageCount + 1;
            setUserMessageCount(newCount);

            let botText = botData.text;
            if (newCount === 2) {
                botText = "Thank you for this consideration, our team will get back to you.";
            }

            const botMsg = {
                id: Date.now() + 1,
                text: botText,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isBot: true
            };
            setMessages(prev => [...prev, botMsg]);
            if (botData.followUps) {
                setQuickActions(botData.followUps);
            }
        } catch (error) {
            console.error("Bot Error:", error);
        } finally {
            setIsTyping(false);
        }
    };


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
                contentContainerStyle={{ padding: 20, paddingBottom: verticalScale(140) }}
                onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: true })}
            >
                {messages.map((msg) => (
                    <MessageBubble key={msg.id} {...msg} theme={theme} scale={scale} />
                ))}

                {isTyping && (
                    <View style={tw`mb-4 self-start items-start`}>
                        <View style={[tw`px-4 py-2 rounded-2xl`, { backgroundColor: theme.card, borderColor: theme.border, borderWidth: 1, borderBottomLeftRadius: 4 }]}>
                            <Text style={{ fontFamily: FONTS.medium, fontSize: scale(12), color: theme.subtext }}>
                                UrbanBot is typing...
                            </Text>
                        </View>
                    </View>
                )}

                {/* Quick Actions */}
                <View style={tw`mt-4 flex-row flex-wrap`}>
                    {quickActions.map((action, index) => (
                        <TouchableOpacity
                            key={index}
                            onPress={() => handleSend(action)}
                            style={[tw`px-4 py-2 rounded-full border mr-2 mb-2`, { borderColor: theme.border, backgroundColor: theme.card }]}
                        >
                            <Text style={{ fontFamily: FONTS.medium, fontSize: scale(12), color: theme.text }}>{action}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            {/* Input Bar */}
            <SafeAreaView edges={["bottom"]} style={[
                tw`absolute bottom-0 left-0 right-0 px-5 pt-3 border-t`,
                {
                    backgroundColor: theme.background,
                    borderTopColor: theme.border
                }
            ]}>
                <View style={[
                    tw`flex-row items-center px-4 rounded-full border`,
                    { height: scale(54), backgroundColor: theme.card, borderColor: theme.border, marginBottom: scale(10) }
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
                        onPress={() => handleSend()}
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
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}
