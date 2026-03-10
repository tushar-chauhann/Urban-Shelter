import React, { useContext } from "react";
import Foundation from "./Foundation";
import { ThemeContext } from "../../../context/ThemeContext";

export default function FoundationScreen({ onBack, onPreview, onNext }) {
    const { theme, isDarkMode } = useContext(ThemeContext);

    return (
        <Foundation
            onBack={onBack}
            onPreview={onPreview}
            onNext={onNext}
            theme={theme}
            isDarkMode={isDarkMode}
        />
    );
}
