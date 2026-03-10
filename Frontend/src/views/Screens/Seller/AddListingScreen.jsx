import React, { useState, useContext, useEffect, useCallback } from "react";
import { View, KeyboardAvoidingView, Platform, BackHandler } from "react-native";
import tw from "twrnc";
import { ThemeContext } from "../../../context/ThemeContext";
import Foundation from "../../../components/User/shareForm/Foundation";
import Essence from "../../../components/User/shareForm/Essence";
import Soul from "../../../components/User/shareForm/Soul";

export default function AddListingScreen({ onBack }) {
    const { theme, isDarkMode } = useContext(ThemeContext);
    const [step, setStep] = useState("foundation"); // 'foundation' | 'essence' | 'soul'

    const handleBack = useCallback(() => {
        if (step === "soul") {
            setStep("essence");
            return true;
        } else if (step === "essence") {
            setStep("foundation");
            return true;
        } else if (onBack) {
            onBack();
            return true;
        }
        return false;
    }, [step, onBack]);

    useEffect(() => {
        const backHandler = BackHandler.addEventListener(
            "hardwareBackPress",
            handleBack
        );
        return () => backHandler.remove();
    }, [handleBack]);

    const renderStep = () => {
        switch (step) {
            case "foundation":
                return (
                    <Foundation
                        onBack={onBack}
                        onNext={() => setStep("essence")}
                        onPreview={() => console.log("Preview Foundation")}
                        theme={theme}
                        isDarkMode={isDarkMode}
                    />
                );
            case "essence":
                return (
                    <Essence
                        onBack={() => setStep("foundation")}
                        onNext={() => setStep("soul")}
                        onPreview={() => console.log("Preview Essence")}
                        theme={theme}
                        isDarkMode={isDarkMode}
                    />
                );
            case "soul":
                return (
                    <Soul
                        onBack={() => setStep("essence")}
                        onPublish={() => alert("Residency Published!")}
                        onPreview={() => console.log("Preview Soul")}
                        theme={theme}
                        isDarkMode={isDarkMode}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <View style={[tw`flex-1`, { backgroundColor: theme.background }]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={tw`flex-1`}
            >
                {renderStep()}
            </KeyboardAvoidingView>
        </View>
    );
}
