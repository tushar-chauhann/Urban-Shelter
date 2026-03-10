import React, { useContext } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import tw from "twrnc";
import Svg, { Path, Circle, Rect } from "react-native-svg";
import { FONTS } from "../../../components/Common/Fonts/FontConfig";
import useResponsiveScale from "../../../hooks/useResponsiveScale";
import { ThemeContext } from "../../../context/ThemeContext";
import { useSelector } from "react-redux";
import { selectUser } from "../../../store/slices/userSlice";

// ── Icons (Lucide-style thin lines) ──
const UserIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <Circle cx="12" cy="7" r="4" />
    </Svg>
);

const EditIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </Svg>
);

const SettingsIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <Circle cx="12" cy="12" r="3" />
    </Svg>
);

const HomeIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <Path d="M9 22V12h6v10" />
    </Svg>
);

const HeartIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </Svg>
);

const CreditCardIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <Path d="M1 10h22" />
    </Svg>
);

const LayoutIcon = ({ size, color }) => ( // Dashboard icon
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <Path d="M3 9h18" />
        <Path d="M9 21V9" />
    </Svg>
);

const UsersIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <Circle cx="9" cy="7" r="4" />
        <Path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <Path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Svg>
);

const HelpIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="12" cy="12" r="10" />
        <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <Path d="M12 17h.01" />
    </Svg>
);

const LogoutIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <Path d="M16 17l5-5-5-5" />
        <Path d="M21 12H9" />
    </Svg>
);

const ArrowRightIcon = ({ size, color }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M9 18l6-6-6-6" />
    </Svg>
);

const MenuItem = ({ icon: Icon, label, onPress, isLast, iconSize, theme }) => {
    const { scale, verticalScale } = useResponsiveScale();
    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: verticalScale(18),
            }}
        >
            <View style={tw`flex-row items-center`}>
                <Icon size={iconSize} color={theme.icon ?? "#6b7280"} />
                <Text
                    style={{
                        marginLeft: scale(14),
                        fontSize: scale(14),
                        fontFamily: FONTS.regular,
                        color: theme.text,
                    }}
                >
                    {label}
                </Text>
            </View>
            <ArrowRightIcon size={scale(16)} color="#d1d5db" />
        </TouchableOpacity>
    );
};

const PROFILE_MENU_ITEMS = [
    { icon: UserIcon, label: "Edit profile", id: "editProfile" },
    { icon: SettingsIcon, label: "Account settings", id: "accountSettings" },
    { icon: HeartIcon, label: "Saved homes", id: "wishlist" },
    { icon: LayoutIcon, label: "Seller Dashboard", id: "coWorkerProgram" },
    { icon: HelpIcon, label: "Help & Support", id: "helpSupport" },
];

export default function ProfileScreen({ navigate, onLogout }) {
    const insets = useSafeAreaInsets();
    const { scale, verticalScale } = useResponsiveScale();
    const iconSize = scale(18);
    const { theme, isDarkMode } = useContext(ThemeContext);
    const user = useSelector(selectUser);

    const handleMenuPress = (item) => {
        if (item.id === "accountSettings") {
            navigate?.("accountSettings");
        } else if (item.id === "coWorkerProgram") {
            navigate?.("coWorkerProgram");
        } else if (item.id === "editProfile") {
            navigate?.("editProfile");
        } else if (item.id === "wishlist") {
            navigate?.("wishlist");
        } else if (item.id === "shareYourHome") {
            navigate?.("shareYourHome");
        } else if (item.id === "coWorker1") {
            navigate?.("coWorker");
        } else if (item.id === "coWorkerProgram") {
            navigate?.("coWorkerProgram");
        } else if (item.id === "helpSupport") {
            navigate?.("helpSupport");
        } else {
            console.log(`Pressed ${item.label}`);
        }
    };

    return (
        <View style={[tw`flex-1`, { paddingTop: insets.top, backgroundColor: theme.background }]}>
            <StatusBar
                barStyle={isDarkMode ? "light-content" : "dark-content"}
                backgroundColor={theme.background}
                translucent={false}
            />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: scale(24), paddingBottom: Math.max(insets.bottom + verticalScale(16), verticalScale(100)) }}
            >
                {/* Header Section */}
                <View style={{ marginTop: verticalScale(12), marginBottom: verticalScale(24) }}>
                    <Text style={{
                        fontSize: scale(24),
                        fontFamily: FONTS.medium,
                        color: theme.text,
                        marginBottom: verticalScale(20)
                    }}>
                        Profile
                    </Text>

                    <View style={tw`flex-row items-center`}>
                        {/* Avatar Placeholder */}
                        {/* Profile Image / Initials */}
                        <View style={{
                            width: scale(56),
                            height: scale(56),
                            borderRadius: scale(28),
                            backgroundColor: isDarkMode ? "#1A1A1A" : "#F3F4F6",
                            alignItems: "center",
                            justifyContent: "center",
                            marginRight: scale(16),
                            overflow: "hidden",
                            borderWidth: 1,
                            borderColor: isDarkMode ? "#333" : "#E5E7EB",
                        }}>
                            {user.profileImage ? (
                                <Image
                                    source={{ uri: user.profileImage }}
                                    style={{ width: "100%", height: "100%" }}
                                />
                            ) : (
                                <UserIcon size={scale(24)} color={theme.text} />
                            )}
                        </View>

                        {/* User Info */}
                        <View>
                            <Text style={{
                                fontSize: scale(16),
                                fontFamily: FONTS.medium,
                                color: theme.text,
                                marginBottom: verticalScale(2)
                            }}>
                                {user.name}
                            </Text>
                            <Text style={{
                                fontSize: scale(12),
                                fontFamily: FONTS.regular,
                                color: theme.subtext,
                            }}>
                                Buyer & renter
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Divider */}
                <View style={{
                    height: 1,
                    backgroundColor: isDarkMode ? "#1A1A1A" : "#f3f4f6",
                    marginHorizontal: -scale(24),
                    marginBottom: verticalScale(6),
                }} />

                {/* Menu List */}
                <View>
                    {PROFILE_MENU_ITEMS.map((item, index) => (
                        <MenuItem
                            key={index}
                            icon={item.icon}
                            label={item.label}
                            iconSize={iconSize}
                            onPress={() => handleMenuPress(item)}
                            theme={theme}
                        />
                    ))}

                    {/* Logout Button */}
                    <TouchableOpacity
                        activeOpacity={0.7}
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            paddingVertical: verticalScale(18),
                        }}
                        onPress={onLogout}
                    >
                        <LogoutIcon size={iconSize} color="#ef4444" />
                        <Text style={{
                            marginLeft: scale(14),
                            fontSize: scale(14),
                            fontFamily: FONTS.regular,
                            color: "#ef4444"
                        }}>
                            Log out
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}