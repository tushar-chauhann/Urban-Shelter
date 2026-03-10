import React, { useContext } from "react";
import Essence from "./Essence";
import { ThemeContext } from "../../../context/ThemeContext";

export default function EssenceScreen({ onBack, onPreview, onNext }) {
    const { theme, isDarkMode } = useContext(ThemeContext);

    return (
        <Essence
            onBack={onBack}
            onPreview={onPreview}
            onNext={onNext}
            theme={theme}
            isDarkMode={isDarkMode}
        />
    );
}
