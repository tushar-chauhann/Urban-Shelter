import { configureStore } from "@reduxjs/toolkit";
import propertyReducer from "./slices/propertySlice";
import savedReducer from "./slices/savedSlice";
import userReducer from "./slices/userSlice";

/**
 * Redux Store Configuration
 * Central state management for the UrbanShelter app.
 */
const store = configureStore({
    reducer: {
        property: propertyReducer,
        saved: savedReducer,
        user: userReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false, // Allow non-serializable values (e.g., dates)
        }),
});

export default store;