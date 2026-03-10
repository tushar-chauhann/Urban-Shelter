import API from "./api";
import MOCK_PROPERTIES, { getSections } from "../components/Common/MockData/mockData";

/**
 * Auth & API Services — centralized API call layer.
 * All API fetching goes through this file.
 */

// ── Auth APIs ──

/**
 * Login with phone number + OTP.
 * TODO: Implement when backend auth is ready.
 */
export async function loginAPI(phone, otp) {
    try {
        const data = await API.post("/auth/login", { phone, otp });
        return data;
    } catch (error) {
        throw error;
    }
}

/**
 * Register new user.
 * TODO: Implement when backend auth is ready.
 */
export async function registerAPI(userData) {
    try {
        const data = await API.post("/auth/register", userData);
        return data;
    } catch (error) {
        throw error;
    }
}

/**
 * Send OTP to phone number.
 * TODO: Implement when backend auth is ready.
 */
export async function sendOtpAPI(phone) {
    try {
        const data = await API.post("/auth/send-otp", { phone });
        return data;
    } catch (error) {
        throw error;
    }
}

// ── Property APIs ──

/**
 * Fetch property sections grouped by category.
 * Falls back to mock data if API is unavailable.
 */
export async function fetchSectionsAPI(type = "buy") {
    try {
        const data = await API.get("/properties/sections", { params: { type } });
        return data.sections || data;
    } catch (error) {
        console.log("[authServices] API unavailable, using mock sections");
        return getSections(type);
    }
}

/**
 * Fetch all properties by listing type (buy/rent).
 * Falls back to mock data if API is unavailable.
 */
export async function fetchPropertiesAPI(type = "buy") {
    try {
        const data = await API.get("/properties", { params: { type } });
        return data.properties || data;
    } catch (error) {
        console.log("[authServices] API unavailable, using mock data");
        return MOCK_PROPERTIES.filter((p) => p.type === type);
    }
}

/**
 * Fetch a single property by ID.
 * Falls back to finding it in mock data.
 */
export async function fetchPropertyByIdAPI(id) {
    try {
        const data = await API.get(`/properties/${id}`);
        return data.property || data;
    } catch (error) {
        console.log("[authServices] API unavailable, using mock property");
        return MOCK_PROPERTIES.find((p) => p.id === id) || null;
    }
}

/**
 * Fetch available categories.
 * Falls back to extracting unique categories from mock data.
 */
export async function fetchCategoriesAPI(type = "buy") {
    try {
        const data = await API.get("/categories", { params: { type } });
        return data.categories || data;
    } catch (error) {
        console.log("[authServices] API unavailable, using mock categories");
        return [...new Set(filtered.map((p) => p.category))];
    }
}

/**
 * Toggle favorite status for a property.
 * TODO: Integrate with backend wishlist API.
 */
export async function toggleFavoriteAPI(propertyId) {
    try {
        const data = await API.post("/wishlist/toggle", { propertyId });
        return data;
    } catch (error) {
        throw error;
    }
}

/**
 * Fetch user's wishlist (saved properties).
 */
export async function fetchWishlistAPI() {
    try {
        const data = await API.get("/wishlist");
        return data.properties || data;
    } catch (error) {
        throw error;
    }
}
