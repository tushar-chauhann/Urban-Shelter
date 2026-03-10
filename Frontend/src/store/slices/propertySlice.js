import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchSectionsAPI, fetchCategoriesAPI } from "../../services/authServices";

// ── Async Thunks ──

/**
 * Fetch property sections grouped by category.
 * Calls API with mock data fallback.
 */
export const fetchSections = createAsyncThunk(
    "property/fetchSections",
    async (type = "buy", { rejectWithValue }) => {
        try {
            const sections = await fetchSectionsAPI(type);
            return { sections, type };
        } catch (error) {
            return rejectWithValue(error.message || "Failed to fetch properties");
        }
    }
);

/**
 * Fetch available categories for a listing type.
 */
export const fetchCategories = createAsyncThunk(
    "property/fetchCategories",
    async (type = "buy", { rejectWithValue }) => {
        try {
            const categories = await fetchCategoriesAPI(type);
            return categories;
        } catch (error) {
            return rejectWithValue(error.message || "Failed to fetch categories");
        }
    }
);

// ── Slice ──

const initialState = {
    sections: [],
    categories: [],
    activeType: "buy", // "buy" | "rent"
    activeCategory: "All",
    loading: false,
    error: null,
};

const propertySlice = createSlice({
    name: "property",
    initialState,
    reducers: {
        setActiveType: (state, action) => {
            state.activeType = action.payload;
        },
        setActiveCategory: (state, action) => {
            state.activeCategory = action.payload;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // fetchSections
            .addCase(fetchSections.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSections.fulfilled, (state, action) => {
                state.loading = false;
                state.sections = action.payload.sections;
                state.activeType = action.payload.type;
            })
            .addCase(fetchSections.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // fetchCategories
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
            });
    },
});

export const { setActiveType, setActiveCategory, clearError } = propertySlice.actions;

// ── Selectors ──

export const selectSections = (state) => state.property.sections;
export const selectLoading = (state) => state.property.loading;
export const selectError = (state) => state.property.error;
export const selectActiveType = (state) => state.property.activeType;
export const selectActiveCategory = (state) => state.property.activeCategory;
export const selectCategories = (state) => state.property.categories;

// Selector to get related property reels
export const selectRelatedReels = (currentPropertyId, category) => (state) => {
    return state.property.sections
        .flatMap(section => section.properties)
        .filter(p =>
            p.id !== currentPropertyId &&
            p.category === category &&
            p.videos &&
            p.videos.length > 0
        );
};

export default propertySlice.reducer;