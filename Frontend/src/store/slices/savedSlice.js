import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SAVED_ITEMS_KEY = "@urban_shelter_saved_items";

export const loadSavedItems = createAsyncThunk("saved/loadItems", async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(SAVED_ITEMS_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : { savedProperties: [] };
    } catch (e) {
        return { savedProperties: [] };
    }
});

const initialState = {
    savedProperties: [
        { id: "1", price: "12.5 Cr", location: "SOUTH MUMBAI, MUMBAI", time: "2D AGO", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1470&auto=format&fit=crop" },
        { id: "2", price: "6.8 Cr", location: "JUHU, MUMBAI", time: "4D AGO", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1471&auto=format&fit=crop" },
        { id: "3", price: "22.0 Cr", location: "MALABAR HILL, MUMBAI", time: "1W AGO", image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1596&auto=format&fit=crop" }
    ],
    savedFilters: [
        { id: "1", label: "SEA VIEW" },
        { id: "2", label: "PENTHOUSE" },
        { id: "3", label: "> 4000 SQ.FT" },
        { id: "4", label: "SOUTH MUMBAI" }
    ],
    mapViews: [
        { id: "1", title: "WORLI SEA FACE", image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1470&auto=format&fit=crop" },
        { id: "2", title: "BANDRA BANDSTAND", image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1596&auto=format&fit=crop" }
    ],
    searchHistory: [
        { id: "1", location: "South Mumbai", criteria: "3 BHK • ₹5CR - ₹8CR", time: "2d ago" },
        { id: "2", location: "Bandra West", criteria: "SEA VIEW • BUY", time: "1w ago" },
        { id: "3", location: "Worli", criteria: "PENTHOUSE • RENT", time: "2w ago" }
    ],
    pings: [
        { id: "1", price: "4.2 Cr", location: "WORLI, MUMBAI", time: "10:20 AM", lastMessage: "IS THIS STILL AVAILABLE?", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1470&auto=format&fit=crop" },
        { id: "2", price: "8.5 Cr", location: "BANDRA, MUMBAI", time: "Yesterday", lastMessage: "CAN I VISIT TOMORROW?", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1471&auto=format&fit=crop" }
    ],
    calls: [
        { id: "1", name: "Agent John", duration: "2M 30S", time: "TODAY, 2:00 PM", price: "8.5 Cr", location: "BANDRA WEST, MUMBAI", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1471&auto=format&fit=crop", callType: "OUTGOING CALL" },
        { id: "2", name: "Property Manager", duration: "1M 15S", time: "YESTERDAY, 4:30 PM", price: "2.5 Cr", location: "MAROL, MUMBAI", image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1596&auto=format&fit=crop", callType: "MISSED CALL" }
    ],
    status: "idle",
};

const savedSlice = createSlice({
    name: "saved",
    initialState,
    reducers: {
        toggleFavorite: (state, action) => {
            const property = action.payload;
            const exists = state.savedProperties.find(p => p.id === property.id);
            if (exists) {
                state.savedProperties = state.savedProperties.filter(p => p.id !== property.id);
            } else {
                state.savedProperties.push(property);
            }
            // Persist to storage
            AsyncStorage.setItem(SAVED_ITEMS_KEY, JSON.stringify({ savedProperties: state.savedProperties }));
        },
        removeFilter: (state, action) => {
            state.savedFilters = state.savedFilters.filter(f => f.id !== action.payload);
        },
        removeMapView: (state, action) => {
            state.mapViews = state.mapViews.filter(v => v.id !== action.payload);
        },
        removeHistoryItem: (state, action) => {
            state.searchHistory = state.searchHistory.filter(h => h.id !== action.payload);
        },
        clearHistory: (state) => {
            state.searchHistory = [];
        }
    },
    extraReducers: (builder) => {
        builder.addCase(loadSavedItems.fulfilled, (state, action) => {
            // Merge with mock data or preserve mock data if storage is empty
            if (action.payload.savedProperties && action.payload.savedProperties.length > 0) {
                state.savedProperties = action.payload.savedProperties;
            }
            state.status = "succeeded";
        });
    }
});

export const { toggleFavorite, removeFilter, removeMapView, removeHistoryItem, clearHistory } = savedSlice.actions;

export const selectSavedProperties = (state) => state.saved.savedProperties;
export const selectSavedFilters = (state) => state.saved.savedFilters;
export const selectMapViews = (state) => state.saved.mapViews;
export const selectSearchHistory = (state) => state.saved.searchHistory;
export const selectSavedStatus = (state) => state.saved.status;
export const selectPings = (state) => state.saved.pings;
export const selectCalls = (state) => state.saved.calls;

export default savedSlice.reducer;
