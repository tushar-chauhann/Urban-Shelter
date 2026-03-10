import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: {
        name: "Jatin Bhatt",
        email: "jatin@example.com",
        phone: "+91 98765 43210",
        city: "Mumbai",
        about: "",
        profileImage: null,
        isSubscribed: false,
    },
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        updateUserProfile: (state, action) => {
            state.user = { ...state.user, ...action.payload };
        },
        setSubscriptionStatus: (state, action) => {
            state.user.isSubscribed = action.payload;
        },
    },
});

export const { updateUserProfile, setSubscriptionStatus } = userSlice.actions;

export const selectUser = (state) => state.user.user;

export default userSlice.reducer;