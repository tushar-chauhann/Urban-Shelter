import { useState } from "react";

/**
 * Custom hook for managing custom alert popup state.
 * Returns alert state and helper functions to show/hide the alert.
 */
export default function useCustomAlert() {
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertTitle, setAlertTitle] = useState("");
    const [alertMessage, setAlertMessage] = useState("");
    const [alertType, setAlertType] = useState("error");

    const showAlert = (title, message, type = "error") => {
        setAlertTitle(title);
        setAlertMessage(message);
        setAlertType(type);
        setAlertVisible(true);
    };

    const hideAlert = () => {
        setAlertVisible(false);
    };

    return {
        alertVisible,
        alertTitle,
        alertMessage,
        alertType,
        showAlert,
        hideAlert,
    };
}
