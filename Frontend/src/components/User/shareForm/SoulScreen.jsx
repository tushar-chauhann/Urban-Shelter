import React, { useContext } from "react";
import Soul from "./Soul";
import { ThemeContext } from "../../../context/ThemeContext";

export default function SoulScreen({ onBack, onPreview, onPublish }) {
    const { theme, isDarkMode } = useContext(ThemeContext);

    return (
        <Soul
            onBack={onBack}
            onPreview={onPreview}
            onPublish={onPublish}
            theme={theme}
            isDarkMode={isDarkMode}
        />
    );
}
