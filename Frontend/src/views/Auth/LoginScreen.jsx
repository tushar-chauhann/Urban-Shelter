import React, { useState, useRef, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StatusBar,
    Platform,
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    BackHandler,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path, Rect, Circle, G } from "react-native-svg";
import tw from "twrnc";
import { FONTS } from "../../components/Common/Fonts";
import useResponsiveScale from "../../hooks/useResponsiveScale";

// ── Icons ──

// Header Icon: White filled house on black box
const HouseHeaderIcon = ({ size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="white">
        <Path d="M12 3L3 9v12h6v-6h6v6h6V9l-9-6z" />
    </Svg>
);

// Google Icon: Colored paths
const GoogleIcon = ({ size = 20 }) => (
    <Svg width={size} height={size} viewBox="0 0 20 20">
        <Path
            d="M19.6 10.23c0-.82-.1-1.42-.25-2.05H10v3.72h5.5c-.15.96-.74 2.31-2.04 3.22v2.45h3.16c1.89-1.73 2.98-4.3 2.98-7.34z"
            fill="#4285F4"
        />
        <Path
            d="M13.46 15.13c-.83.59-1.96 1-3.46 1-2.64 0-4.88-1.74-5.68-4.15H1.07v2.52C2.72 17.75 6.09 20 10 20c2.7 0 4.96-.89 6.62-2.42l-3.16-2.45z"
            fill="#34A853"
        />
        <Path
            d="M3.99 10c0-.69.12-1.35.32-1.97V5.51H1.07A9.973 9.973 0 000 10c0 1.61.39 3.14 1.07 4.49l3.24-2.52c-.2-.62-.32-1.28-.32-1.97z"
            fill="#FBBC05"
        />
        <Path
            d="M10 3.88c1.88 0 3.13.81 3.85 1.48l2.84-2.76C14.96.99 12.7 0 10 0 6.09 0 2.72 2.25 1.07 5.51l3.24 2.52C5.12 5.62 7.36 3.88 10 3.88z"
            fill="#EA4335"
        />
    </Svg>
);

// Apple Icon: Solid filled shape
const AppleIcon = ({ size = 20, color = "#000000" }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
            d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.32-2.11 4.27-3.74 4.25z"
            fill={color}
        />
    </Svg>
);

export default function LoginScreen({ onLogin, onBack }) {
    const { scale, verticalScale, isTablet, MAX_CONTENT_WIDTH } = useResponsiveScale();

    useEffect(() => {
        const backAction = () => {
            if (onBack) {
                onBack();
                return true;
            }
            return false;
        };

        const backHandler = BackHandler.addEventListener(
            "hardwareBackPress",
            backAction
        );

        return () => backHandler.remove();
    }, [onBack]);

    const [mobileNumber, setMobileNumber] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState("");
    const mobileRef = useRef(null);
    const otpRef = useRef(null);
    const [mobileFocused, setMobileFocused] = useState(false);
    const [otpFocused, setOtpFocused] = useState(false);

    const handleSendOTP = () => {
        if (mobileNumber.length >= 10) {
            setOtpSent(true);
        }
    };

    const handleVerifyOTP = () => {
        if (onLogin) onLogin();
    };

    const handleResendOTP = () => {
        // TODO: Implement resend OTP logic
    };

    const handleChangeNumber = () => {
        setOtpSent(false);
        setOtp("");
    };

    const handleGoogleLogin = () => { };
    const handleAppleLogin = () => { };

    return (
        <SafeAreaView style={tw`flex-1 bg-white`} edges={["top", "bottom"]}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#ffffff"
                translucent={Platform.OS === "android"}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={tw`flex-1`}
            >
                <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
                    {/* Header — Logo + App Name (pinned at top) */}
                    <View
                        style={[
                            tw`items-center`,
                            {
                                paddingTop: verticalScale(36),
                                paddingBottom: verticalScale(16),
                            },
                        ]}
                    >
                        <View
                            style={[
                                tw`bg-[#000000] justify-center items-center`,
                                {
                                    width: scale(48), // Figma: w-12 = 48px
                                    height: scale(48),
                                    borderRadius: scale(12), // Figma: rounded-xl = 12px
                                    marginBottom: verticalScale(16), // Figma: mb-4 = 16px
                                },
                            ]}
                        >
                            <HouseHeaderIcon size={scale(24)} />
                        </View>

                        <Text
                            style={[
                                tw`text-[#000000] text-center`,
                                { fontSize: scale(24), fontFamily: FONTS.regular }, // Figma: text-2xl = 24px
                            ]}
                        >
                            URBAN SHELTER
                        </Text>
                    </View>

                    {/* Form Content */}
                    <View
                        style={[tw`flex-1`, isTablet && tw`items-center`]}
                    >
                        <View
                            style={{
                                paddingHorizontal: scale(32), // Figma: px-8 = 32px
                                paddingTop: verticalScale(30),
                                width: "100%",
                                maxWidth: isTablet ? MAX_CONTENT_WIDTH : undefined,
                                alignSelf: "center",
                            }}
                        >
                            {/* Log in Title */}
                            <Text
                                style={[
                                    tw`text-[#000000]`,
                                    { fontSize: scale(30), marginBottom: verticalScale(32), fontFamily: FONTS.regular }, // Figma: text-3xl = 30px, mb-8 = 32px
                                ]}
                            >
                                Log in
                            </Text>

                            {/* Mobile Number Label */}
                            <Text
                                style={[
                                    tw`text-gray-600`, // Figma: text-gray-600
                                    { fontSize: scale(14), marginBottom: verticalScale(8), fontFamily: FONTS.regular }, // Figma: text-sm = 14px, mb-2 = 8px
                                ]}
                            >
                                Mobile Number
                            </Text>

                            {/* Phone Input Row */}
                            <View
                                style={[
                                    tw`flex-row items-center`,
                                    { marginBottom: verticalScale(24) }, // Figma: spacing below container
                                ]}
                            >
                                <View
                                    style={[
                                        tw`border border-gray-300 items-center justify-center bg-gray-50`,
                                        {
                                            borderRadius: scale(12), // Figma: rounded-xl = 12px
                                            width: scale(64), // Figma: w-16 = 64px
                                            height: verticalScale(48), // Py-3 + line height
                                            marginRight: scale(8),
                                        },
                                    ]}
                                >
                                    <Text style={[tw`text-[#000000]`, { fontSize: scale(14), fontFamily: FONTS.regular }]}>
                                        +91
                                    </Text>
                                </View>

                                <Pressable
                                    onPress={() => mobileRef.current?.focus()}
                                    style={[
                                        tw`flex-1 border justify-center`,
                                        mobileFocused ? tw`border-[#000000]` : tw`border-gray-300`,
                                        {
                                            borderRadius: scale(12), // Figma: rounded-xl = 12px
                                            height: verticalScale(48),
                                            paddingHorizontal: scale(16), // Figma: px-4 = 16px
                                        },
                                    ]}
                                >
                                    <TextInput
                                        ref={mobileRef}
                                        style={[tw`text-[#000000]`, { fontSize: scale(14), padding: 0, fontFamily: FONTS.regular }]}
                                        placeholder="Enter mobile number"
                                        placeholderTextColor="#9ca3af"
                                        keyboardType="phone-pad"
                                        maxLength={10}
                                        value={mobileNumber}
                                        onChangeText={setMobileNumber}
                                        editable={!otpSent}
                                        onFocus={() => setMobileFocused(true)}
                                        onBlur={() => setMobileFocused(false)}
                                    />
                                </Pressable>
                            </View>

                            {/* OTP Section — shown after Send OTP */}
                            {otpSent && (
                                <>
                                    {/* Enter OTP Label */}
                                    <Text
                                        style={[
                                            tw`text-gray-600`,
                                            { fontSize: scale(14), marginBottom: verticalScale(8), fontFamily: FONTS.regular },
                                        ]}
                                    >
                                        Enter OTP
                                    </Text>

                                    {/* OTP Input */}
                                    <Pressable
                                        onPress={() => otpRef.current?.focus()}
                                        style={[
                                            tw`border justify-center items-center`,
                                            otpFocused ? tw`border-[#000000]` : tw`border-gray-300`,
                                            {
                                                borderRadius: scale(12), // Figma: rounded-xl = 12px
                                                height: verticalScale(48),
                                                paddingHorizontal: scale(16),
                                                marginBottom: verticalScale(8),
                                            },
                                        ]}
                                    >
                                        <TextInput
                                            ref={otpRef}
                                            style={[tw`text-[#000000] w-full`, { fontSize: scale(18), padding: 0, textAlign: "center", textAlignVertical: "center", fontFamily: FONTS.regular, letterSpacing: scale(4) }]} // tracking-widest
                                            placeholder="• • • • • •"
                                            placeholderTextColor="#9ca3af"
                                            keyboardType="number-pad"
                                            maxLength={6}
                                            value={otp}
                                            onChangeText={setOtp}
                                            selection={otp.length === 0 ? { start: 0, end: 0 } : undefined}
                                            caretHidden={otp.length === 0}
                                            onFocus={() => setOtpFocused(true)}
                                            onBlur={() => setOtpFocused(false)}
                                        />
                                    </Pressable>

                                    {/* OTP sent to + Resend */}
                                    <View
                                        style={[
                                            tw`flex-row items-center justify-between`,
                                            { marginBottom: verticalScale(4) },
                                        ]}
                                    >
                                        <Text style={[tw`text-gray-600`, { fontSize: scale(14), fontFamily: FONTS.regular }]}>
                                            OTP sent to +91 {mobileNumber}
                                        </Text>
                                        <TouchableOpacity onPress={handleResendOTP}>
                                            <Text
                                                style={[
                                                    tw`text-[#000000] underline`, // Figma: text-black underline
                                                    { fontSize: scale(14), fontFamily: FONTS.regular },
                                                ]}
                                            >
                                                Resend
                                            </Text>
                                        </TouchableOpacity>
                                    </View>

                                    {/* Change number? */}
                                    <TouchableOpacity
                                        onPress={handleChangeNumber}
                                        style={{ marginBottom: verticalScale(24) }} // Figma: mb-6 = 24px
                                    >
                                        <Text
                                            style={[
                                                tw`text-gray-600`,
                                                { fontSize: scale(14), fontFamily: FONTS.regular },
                                            ]}
                                        >
                                            Change number?
                                        </Text>
                                    </TouchableOpacity>
                                </>
                            )}

                            {/* Send OTP / Verify OTP Button */}
                            <TouchableOpacity
                                onPress={otpSent ? handleVerifyOTP : handleSendOTP}
                                style={[
                                    tw`bg-[#000000] items-center`, // Figma: bg-black
                                    {
                                        paddingVertical: verticalScale(16), // Figma: py-4 = 16px
                                        borderRadius: scale(12), // Figma: rounded-xl = 12px
                                        marginBottom: verticalScale(24), // Figma: mb-6 = 24px
                                    },
                                ]}
                                activeOpacity={0.8}
                            >
                                <Text style={[tw`text-white`, { fontSize: scale(16), fontFamily: FONTS.medium }]}>
                                    {otpSent ? "Verify OTP" : "Send OTP"}
                                </Text>
                            </TouchableOpacity>

                            {/* Or Divider */}
                            <View
                                style={[
                                    tw`flex-row items-center`,
                                    { marginBottom: verticalScale(24) }, // Figma: mb-6 = 24px
                                ]}
                            >
                                <View style={tw`flex-1 h-px bg-gray-300`} />
                                <Text
                                    style={[
                                        tw`text-gray-500`,
                                        { fontSize: scale(14), marginHorizontal: scale(16), fontFamily: FONTS.regular },
                                    ]}
                                >
                                    Or
                                </Text>
                                <View style={tw`flex-1 h-px bg-gray-300`} />
                            </View>

                            {/* Continue with Google */}
                            <TouchableOpacity
                                onPress={handleGoogleLogin}
                                style={[
                                    tw`flex-row items-center justify-center border border-gray-300`,
                                    {
                                        paddingVertical: verticalScale(16), // Figma: py-4 = 16px
                                        borderRadius: scale(12), // Figma: rounded-xl = 12px
                                        marginBottom: verticalScale(16), // Figma: mb-4 = 16px
                                    },
                                ]}
                                activeOpacity={0.7}
                            >
                                <View style={{ marginRight: scale(8) }}>
                                    <GoogleIcon size={scale(20)} />
                                </View>
                                <Text style={[tw`text-[#000000]`, { fontSize: scale(14), fontFamily: FONTS.medium }]}>
                                    Continue with Google
                                </Text>
                            </TouchableOpacity>

                            {/* Continue with Apple */}
                            <TouchableOpacity
                                onPress={handleAppleLogin}
                                style={[
                                    tw`flex-row items-center justify-center bg-[#000000]`,
                                    {
                                        paddingVertical: verticalScale(16), // Figma: py-4 = 16px
                                        borderRadius: scale(12), // Figma: rounded-xl = 12px
                                    },
                                ]}
                                activeOpacity={0.8}
                            >
                                <View style={{ marginRight: scale(8) }}>
                                    <AppleIcon size={scale(20)} color="#ffffff" />
                                </View>
                                <Text style={[tw`text-white`, { fontSize: scale(14), fontFamily: FONTS.medium, top: scale(1.5) }]}>
                                    Continue with Apple
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}